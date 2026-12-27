import React, { useEffect, useState } from 'react';
import { Plus, Copy, Check, MessageCircle, FileSpreadsheet, Table, FileText, LogOut, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { buildWhatsAppUrl, getInviteLink, exportinviteesExcel, exportinviteesCSV, exportinviteesPDF } from '../utils/exportUtils';

export default function AdminDashboard({ onLogout }) {
  const [invitees, setinvitees] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [maxinvitees, setMaxinvitees] = useState(2);
  const [copiedId, setCopiedId] = useState(null);

  const loadinvitees = async () => {
    const { data } = await supabase.from('invitees').select('*').order('created_at', { ascending: false });
    if (data) setinvitees(data);
  };

  useEffect(() => { loadinvitees(); }, []);

  const handleCreateGuest = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await supabase.from('invitees').insert([{ name: name.trim(), phone: phone.trim() || null, max_invitees: Number(maxinvitees) || 2 }]);
    setName('');
    setPhone('');
    setMaxinvitees(2);
    loadinvitees();
  };

  const handleDelete = async (id) => {
    await supabase.from('invitees').delete().eq('id', id);
    loadinvitees();
  };

  const handleCopy = async (guest) => {
    await navigator.clipboard.writeText(getInviteLink(guest.token));
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-3xl p-6 shadow border border-amber-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#4A0E17]">{WEDDING_CONFIG.coupleShort} — Admin Panel</h1>
          <p className="text-xs text-stone-500">{WEDDING_CONFIG.displayDate}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => exportinviteesExcel(invitees)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold"><FileSpreadsheet className="w-4 h-4" /> Excel</button>
          <button onClick={() => exportinviteesCSV(invitees)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold"><Table className="w-4 h-4" /> CSV</button>
          <button onClick={() => exportinviteesPDF(invitees)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5A101E] text-amber-100 text-xs font-semibold"><FileText className="w-4 h-4" /> PDF</button>
          <button onClick={onLogout} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 text-stone-700 text-xs font-semibold"><LogOut className="w-3.5 h-3.5" /> Logout</button>
        </div>
      </div>

      <form onSubmit={handleCreateGuest} className="bg-white rounded-3xl p-6 shadow border border-amber-200 grid sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold mb-1">Guest Name *</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Friend's Name" required className="w-full rounded-xl border px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold mb-1">Phone (Optional for WhatsApp)</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0771234567" className="w-full rounded-xl border px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold mb-1">Max Seats</label>
          <input type="number" min={1} max={10} value={maxinvitees} onChange={(e) => setMaxinvitees(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="w-full py-2.5 rounded-xl bg-[#5A101E] text-amber-100 font-bold text-sm flex items-center justify-center gap-1"><Plus className="w-4 h-4" /> Generate</button>
        </div>
      </form>

      <div className="bg-white rounded-3xl p-6 shadow border border-amber-200 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-xs uppercase text-stone-500">
              <th className="py-3 px-2">Guest</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2">Seats / Meal</th>
              <th className="py-3 px-2">Share Link</th>
              <th className="py-3 px-2 text-right">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {invitees.map((g) => {
              const waUrl = buildWhatsAppUrl(g);
              return (
                <tr key={g.id}>
                  <td className="py-3 px-2">
                    <div className="font-semibold">{g.name}</div>
                    <div className="text-xs text-stone-500">{g.phone || 'No phone'}</div>
                  </td>
                  <td className="py-3 px-2 uppercase text-xs font-bold">{g.rsvp_status}</td>
                  <td className="py-3 px-2 text-xs">{g.rsvp_status === 'attending' ? `${g.attending_count}/${g.max_invitees} (${g.meal_preference})` : `Max ${g.max_invitees}`}</td>
                  <td className="py-3 px-2">
                    {waUrl ? (
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold mr-2">
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                    ) : (
                      <button onClick={() => handleCopy(g)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#5A101E] text-amber-100 text-xs font-semibold">
                        {copiedId === g.id ? <><Check className="w-3.5 h-3.5" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy Link</>}
                      </button>
                    )}
                  </td>
                  <td className="py-3 px-2 text-right">
                    <button onClick={() => handleDelete(g.id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-700"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
