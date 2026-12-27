import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { WEDDING_CONFIG, PHOTOS } from '../config/weddingConfig';

export default function OpeningCurtain({ guestName, onComplete }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    setTimeout(onComplete, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      <div className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#3D0812] via-[#5A101E] to-[#2B050C] border-r-2 border-amber-400/60 transition-transform duration-1000 ease-in-out ${opening ? '-translate-x-full' : 'translate-x-0'}`} />
      <div className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#3D0812] via-[#5A101E] to-[#2B050C] border-l-2 border-amber-400/60 transition-transform duration-1000 ease-in-out ${opening ? 'translate-x-full' : 'translate-x-0'}`} />
      <div className={`relative z-10 mx-4 max-w-md w-full text-center transition-all duration-700 ${opening ? 'opacity-0 scale-125 pointer-events-none' : 'opacity-100 scale-100'}`}>
        <div className="bg-[#2F060E]/90 backdrop-blur-md border border-amber-400/50 rounded-3xl p-8 shadow-2xl">
          <div className="mx-auto w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-amber-500 via-yellow-200 to-amber-600 mb-4 animate-float-slow">
            <img src={PHOTOS.closeup} alt={WEDDING_CONFIG.coupleShort} className="w-full h-full object-cover rounded-full border-2 border-[#3D0812]" />
          </div>
          <p className="text-amber-300/90 text-xs uppercase tracking-[0.25em]">{WEDDING_CONFIG.sinhalaSubtitle}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-amber-50">{WEDDING_CONFIG.coupleShort}</h1>
          <p className="mt-1 text-amber-200/80 text-sm tracking-widest">{WEDDING_CONFIG.displayDateShort}</p>
          <div className="my-5 py-3 px-4 rounded-2xl bg-amber-500/10 border border-amber-400/30">
            <p className="text-xs text-amber-200/80 uppercase tracking-widest">Specially Invited</p>
            <p className="text-xl font-serif text-amber-100 font-semibold mt-0.5">Ayubowan, {guestName}</p>
          </div>
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-[#3B0812] font-bold shadow-lg hover:scale-[1.02] transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Invitation</span>
          </button>
        </div>
      </div>
    </div>
  );
}
