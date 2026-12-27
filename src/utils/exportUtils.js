import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export function getInviteLink(token) {
  const origin = import.meta.env.VITE_SITE_URL || window.location.origin;
  return `${origin.replace(/\/$/, '')}/invite/${token}`;
}

export function formatWhatsAppPhone(rawPhone) {
  const digits = (rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0') && digits.length === 10) return '94' + digits.slice(1);
  if (digits.startsWith('94')) return digits;
  if (digits.length === 9 && digits.startsWith('7')) return '94' + digits;
  return digits;
}

export function buildWhatsAppUrl(guest) {
  const formatted = formatWhatsAppPhone(guest.phone);
  if (!formatted) return null;
  const link = getInviteLink(guest.token);
  const message =
    `Ayubowan ${guest.name}!\n\n` +
    `With the blessings of the New Year 2027, we joyfully invite you to the wedding of *${WEDDING_CONFIG.coupleShort}* on *${WEDDING_CONFIG.displayDate}*.\n\n` +
    `Please open your private digital invitation & confirm your RSVP here:\n${link}\n\n` +
    `We look forward to celebrating with you!`;
  return `https://wa.me/${formatted}?text=${encodeURIComponent(message)}`;
}

export function exportinviteesExcel(invitees) {
  const rows = invitees.map((g) => ({
    'Guest Name': g.name,
    'Phone': g.phone || '-',
    'RSVP Status': (g.rsvp_status || 'pending').toUpperCase(),
    'Attending Count': g.rsvp_status === 'attending' ? g.attending_count : 0,
    'Max Seats': g.max_invitees,
    'Meal Preference': g.meal_preference || '-',
    'Wishes': g.wishes || '-',
    'Responded At': g.responded_at ? new Date(g.responded_at).toLocaleString() : 'Pending',
    'Private Link': getInviteLink(g.token)
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'RSVP List 2027');
  XLSX.writeFile(wb, 'wedding-rsvp-2027.xlsx');
}

export function exportinviteesCSV(invitees) {
  const headers = ['Guest Name', 'Phone', 'RSVP Status', 'Attending Count', 'Max Seats', 'Meal Preference', 'Wishes', 'Responded At', 'Private Link'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = invitees.map((g) => [
    g.name,
    g.phone || '-',
    (g.rsvp_status || 'pending').toUpperCase(),
    g.rsvp_status === 'attending' ? g.attending_count : 0,
    g.max_invitees,
    g.meal_preference || '-',
    g.wishes || '-',
    g.responded_at ? new Date(g.responded_at).toLocaleString() : 'Pending',
    getInviteLink(g.token)
  ]);
  const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-rsvp-2027.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function exportinviteesPDF(invitees) {
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(18);
  doc.setTextColor(74, 14, 23);
  doc.text(`${WEDDING_CONFIG.coupleShort} — Wedding RSVP Report`, 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(120, 90, 40);
  doc.text(`${WEDDING_CONFIG.displayDate} | ${WEDDING_CONFIG.venueName}`, 14, 25);

  const totalSeats = invitees
    .filter((g) => g.rsvp_status === 'attending')
    .reduce((sum, g) => sum + (g.attending_count || 0), 0);

  doc.setTextColor(40, 40, 40);
  doc.text(`Total Invited: ${invitees.length}   |   Confirmed Seats: ${totalSeats}`, 14, 32);

  autoTable(doc, {
    startY: 38,
    head: [['Guest Name', 'Phone', 'Status', 'Seats', 'Meal', 'Wishes']],
    body: invitees.map((g) => [
      g.name,
      g.phone || '-',
      (g.rsvp_status || 'pending').toUpperCase(),
      g.rsvp_status === 'attending' ? `${g.attending_count}/${g.max_invitees}` : `0/${g.max_invitees}`,
      g.meal_preference || '-',
      g.wishes || '-'
    ]),
    headStyles: { fillColor: [90, 16, 30], textColor: [255, 244, 214] },
    styles: { fontSize: 9 }
  });

  doc.save('wedding-rsvp-2027.pdf');
}
