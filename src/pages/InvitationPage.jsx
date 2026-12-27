import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, Heart, Sparkles, CheckCircle2, XCircle, ShieldAlert } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { WEDDING_CONFIG, PHOTOS } from '../config/weddingConfig';
import OpeningCurtain from '../components/OpeningCurtain';
import FloatingPetals from '../components/FloatingPetals';
import GallerySection from '../components/GallerySection';

export default function InvitationPage() {
  const { token } = useParams();
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showOpening, setShowOpening] = useState(true);

  const [rsvpStatus, setRsvpStatus] = useState('attending');
  const [attendingCount, setAttendingCount] = useState(1);
  const [mealPreference, setMealPreference] = useState('Traditional Sri Lankan');
  const [wishes, setWishes] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    async function loadInvite() {
      if (!token) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase.rpc('get_invitation_by_token', { p_token: token });
      if (!error && data && data.length > 0) {
        const g = data[0];
        setGuest(g);
        setRsvpStatus(g.rsvp_status === 'declined' ? 'declined' : 'attending');
        setAttendingCount(g.attending_count || Math.min(2, g.max_invitees));
        setMealPreference(g.meal_preference || 'Traditional Sri Lankan');
        setWishes(g.wishes || '');
      }
      setLoading(false);
    }
    loadInvite();
  }, [token]);

  const handleSubmitRsvp = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    const { data, error } = await supabase.rpc('submit_rsvp_by_token', {
      p_token: token,
      p_status: rsvpStatus,
      p_count: Number(attendingCount),
      p_meal: mealPreference,
      p_wishes: wishes.trim()
    });
    setSaving(false);
    if (!error && data) {
      setSavedMsg('Thank you! Your RSVP has been recorded.');
      setGuest((prev) => ({ ...prev, rsvp_status: rsvpStatus, responded_at: new Date().toISOString() }));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#3D0812] text-amber-200 font-serif text-xl">
        Loading your private invitation...
      </div>
    );
  }

  if (!guest) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#FBF7F0]">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl border border-amber-200">
          <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 text-[#6B1222] flex items-center justify-center mb-4">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-[#4A0E17]">Private Invitation Required</h1>
          <p className="mt-3 text-sm text-stone-600">
            This invitation link is invalid or expired. Please open the exact personal link sent to you.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF7F0]">
      <FloatingPetals />
      {showOpening && <OpeningCurtain guestName={guest.name} onComplete={() => setShowOpening(false)} />}

      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
        <img src={PHOTOS.hero} alt={WEDDING_CONFIG.coupleShort} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B050C]/75 via-[#3D0812]/55 to-[#2B050C]/90" />
        <div className="relative z-20 max-w-4xl mx-auto px-4 py-16 text-center text-amber-50">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{WEDDING_CONFIG.seasonTag} • {WEDDING_CONFIG.displayDateShort}</span>
          </div>
          <p className="text-amber-200/90 text-sm">{WEDDING_CONFIG.sinhalaSubtitle}</p>
          <h1 className="mt-3 text-5xl sm:text-7xl font-serif font-bold text-amber-200">{WEDDING_CONFIG.coupleShort}</h1>
          <div className="mt-6 inline-block px-6 py-2.5 rounded-2xl bg-[#2B050C]/70 border border-amber-400/40">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-300">Cordially Inviting</p>
            <p className="text-2xl font-serif font-semibold text-white mt-0.5">{guest.name}</p>
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <a href="#rsvp-section" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber-400 text-[#3D0812] font-bold">
              <Heart className="w-4 h-4 fill-current" />
              <span>Confirm RSVP</span>
            </a>
          </div>
        </div>
      </section>

      <section className="relative z-20 max-w-5xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-amber-200 grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-2 flex justify-center">
            <img src={PHOTOS.closeup} alt="Couple" className="w-64 h-64 object-cover rounded-3xl border-4 border-amber-300 shadow-lg" />
          </div>
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-3xl font-serif font-bold text-[#4A0E17]">A New Year, A New Forever</h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              Join us as <strong>{WEDDING_CONFIG.groomName}</strong> &amp; <strong>{WEDDING_CONFIG.brideName}</strong> celebrate their union in traditional Sinhala splendor on {WEDDING_CONFIG.displayDate}.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-2xl bg-[#FBF7F0] border border-amber-200 flex items-center gap-2"><Calendar className="w-4 h-4 text-[#6B1222]" /><span>{WEDDING_CONFIG.displayDate}</span></div>
              <div className="p-3 rounded-2xl bg-[#FBF7F0] border border-amber-200 flex items-center gap-2"><Clock className="w-4 h-4 text-[#6B1222]" /><span>{WEDDING_CONFIG.poruwaTime}</span></div>
              <div className="sm:col-span-2 p-3 rounded-2xl bg-[#FBF7F0] border border-amber-200 flex items-center gap-2"><MapPin className="w-4 h-4 text-[#6B1222]" /><span>{WEDDING_CONFIG.venueName}, {WEDDING_CONFIG.venueAddress}</span></div>
            </div>
          </div>
        </div>
      </section>

      <GallerySection />

      <section id="rsvp-section" className="relative z-20 max-w-5xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-br from-[#4A0E17] to-[#340710] rounded-3xl overflow-hidden shadow-2xl border border-amber-400/40 grid md:grid-cols-5">
          <div className="md:col-span-2">
            <img src={PHOTOS.oilLamp} alt="Oil Lamp Ceremony" className="w-full h-full object-cover min-h-[260px]" />
          </div>
          <form onSubmit={handleSubmitRsvp} className="md:col-span-3 p-8 text-amber-50 space-y-4">
            <h2 className="text-3xl font-serif font-bold">RSVP for {guest.name}</h2>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setRsvpStatus('attending')} className={`py-3 rounded-2xl border text-sm font-semibold flex items-center justify-center gap-2 ${rsvpStatus === 'attending' ? 'bg-amber-400 text-[#3D0812]' : 'bg-white/10'}`}>
                <CheckCircle2 className="w-4 h-4" /> Attending
              </button>
              <button type="button" onClick={() => setRsvpStatus('declined')} className={`py-3 rounded-2xl border text-sm font-semibold flex items-center justify-center gap-2 ${rsvpStatus === 'declined' ? 'bg-rose-200 text-[#3D0812]' : 'bg-white/10'}`}>
                <XCircle className="w-4 h-4" /> Unable to Attend
              </button>
            </div>
            {rsvpStatus === 'attending' && (
              <div className="grid sm:grid-cols-2 gap-4">
                <select value={attendingCount} onChange={(e) => setAttendingCount(Number(e.target.value))} className="rounded-xl bg-[#2B050C] border border-amber-400/40 px-3 py-2.5 text-sm">
                  {Array.from({ length: guest.max_invitees }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} Guest(s)</option>
                  ))}
                </select>
                <select value={mealPreference} onChange={(e) => setMealPreference(e.target.value)} className="rounded-xl bg-[#2B050C] border border-amber-400/40 px-3 py-2.5 text-sm">
                  <option value="Traditional Sri Lankan">Traditional Sri Lankan</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Seafood Special">Seafood Special</option>
                </select>
              </div>
            )}
            <textarea rows={3} value={wishes} onChange={(e) => setWishes(e.target.value)} placeholder="Write your blessings..." className="w-full rounded-xl bg-[#2B050C] border border-amber-400/40 px-3.5 py-2.5 text-sm" />
            <button type="submit" disabled={saving} className="w-full py-3.5 rounded-full bg-amber-400 text-[#3D0812] font-bold">
              {saving ? 'Saving...' : 'Confirm RSVP'}
            </button>
            {savedMsg && <p className="text-emerald-300 text-sm font-medium">{savedMsg}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
