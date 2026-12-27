# Sinhala Digital Wedding Invitation (2027.01.18)
**Stack:** React (Vite) + Tailwind CSS + Supabase (Postgres + Auth + RLS) + Vercel

## Quick Setup & Deployment
1. **Supabase Database Setup**:
   - Create a project at https://supabase.com
   - Open **SQL Editor** and run `supabase/schema.sql`.
   - Go to **Authentication -> Users** and create an Admin email + password.
2. **Customize Wedding Details & Photos**:
   - Edit `src/config/weddingConfig.js` with the real couple names, Nekath times, and venue.
   - Replace the 4 sample photos inside `public/images/` (`hero.jpg`, `oil-lamp.jpg`, `garden.jpg`, `closeup.jpg`) with your brother's real couple shoot photos.
3. **Run Locally**:
   ```bash
   cp .env.example .env
   npm install
   npm run dev
   ```
4. **Deploy to Vercel**:
   - Push this folder to GitHub and import into Vercel.
   - Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_SITE_URL` in Vercel Environment Variables.
   - Visit `/admin` to log in, generate private guest links, share via WhatsApp/Copy, and export Excel/CSV/PDF!
