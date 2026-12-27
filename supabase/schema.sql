-- ============================================================================
-- SINHALA DIGITAL WEDDING INVITATION (2027.01.18) — SUPABASE SCHEMA + RLS
-- Run this entire script inside Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.invitees (
  id uuid primary key default gen_random_uuid(),
  token text not null unique default encode(gen_random_bytes(16), 'hex'),
  name text not null,
  phone text,
  max_invitees integer not null default 2 check (max_invitees between 1 and 10),
  rsvp_status text not null default 'pending' check (rsvp_status in ('pending', 'attending', 'declined')),
  attending_count integer not null default 0 check (attending_count >= 0),
  meal_preference text default '',
  wishes text default '',
  responded_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_invitees_token on public.invitees (token);

-- Enable Row Level Security (blocks anonymous SELECT * or snooping!)
alter table public.invitees enable row level security;

-- Admin (authenticated via Supabase Auth) has full access
create policy "Admin full access to invitees"
  on public.invitees
  for all
  to authenticated
  using (true)
  with check (true);

-- Secure RPC 1: Fetch ONLY the single guest matching an exact cryptographic token
create or replace function public.get_invitation_by_token(p_token text)
returns table (
  name text,
  max_invitees integer,
  rsvp_status text,
  attending_count integer,
  meal_preference text,
  wishes text,
  responded_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select
    g.name,
    g.max_invitees,
    g.rsvp_status,
    g.attending_count,
    g.meal_preference,
    g.wishes,
    g.responded_at
  from public.invitees g
  where g.token = p_token
  limit 1;
$$;

-- Secure RPC 2: Submit or update RSVP ONLY for the guest matching the exact token
create or replace function public.submit_rsvp_by_token(
  p_token text,
  p_status text,
  p_count integer,
  p_meal text,
  p_wishes text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_max integer;
begin
  if p_status not in ('attending', 'declined') then
    raise exception 'Invalid RSVP status';
  end if;

  select max_invitees into v_max from public.invitees where token = p_token;
  if not found then
    return false;
  end if;

  update public.invitees
  set
    rsvp_status = p_status,
    attending_count = case when p_status = 'attending' then greatest(1, least(p_count, v_max)) else 0 end,
    meal_preference = case when p_status = 'attending' then coalesce(p_meal, '') else '' end,
    wishes = coalesce(p_wishes, ''),
    responded_at = now()
  where token = p_token;

  return true;
end;
$$;

grant execute on function public.get_invitation_by_token(text) to anon, authenticated;
grant execute on function public.submit_rsvp_by_token(text, text, integer, text, text) to anon, authenticated;
