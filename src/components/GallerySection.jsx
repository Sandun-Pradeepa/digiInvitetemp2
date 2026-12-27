import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/weddingConfig';

export default function GallerySection() {
  const [category, setCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = category === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === category);

  return (
    <section id="gallery-section" className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700">Captured Moments</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-[#4A0E17]">Couple Photo Gallery</h2>
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {['All', 'Ceremonial', 'Tradition', 'Garden', 'Portraits'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                category === c ? 'bg-[#5A101E] text-amber-200' : 'bg-white text-stone-600 border border-amber-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group rounded-3xl overflow-hidden bg-white shadow-lg border border-amber-200/80 text-left hover:-translate-y-1.5 transition duration-300"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
            </div>
            <div className="p-4">
              <span className="text-[11px] uppercase tracking-wider font-bold text-amber-700">{item.category}</span>
              <h3 className="font-serif font-bold text-[#4A0E17] text-base mt-0.5">{item.title}</h3>
              <p className="text-xs text-stone-500 mt-1">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && items[lightboxIndex] && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4">
          <button type="button" onClick={() => setLightboxIndex(null)} className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 text-white"><X className="w-5 h-5" /></button>
          <button type="button" onClick={() => setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)} className="absolute left-4 p-2.5 rounded-full bg-white/15 text-white"><ChevronLeft className="w-6 h-6" /></button>
          <div className="max-w-3xl text-center">
            <img src={items[lightboxIndex].src} alt={items[lightboxIndex].title} className="max-h-[75vh] mx-auto rounded-2xl border border-amber-400/40" />
            <h3 className="mt-4 text-xl font-serif font-bold text-amber-200">{items[lightboxIndex].title}</h3>
            <p className="text-sm text-amber-100/80 mt-1">{items[lightboxIndex].caption}</p>
          </div>
          <button type="button" onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)} className="absolute right-4 p-2.5 rounded-full bg-white/15 text-white"><ChevronRight className="w-6 h-6" /></button>
        </div>
      )}
    </section>
  );
}
