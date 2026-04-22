// src/components/Banner.jsx
import React, { useState, useEffect } from 'react';
import { OFFER_BANNERS } from '../constants';

export default function Banner({ setActiveView, setActiveFilter }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % OFFER_BANNERS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[200px] overflow-hidden rounded-3xl bg-ink text-white md:h-[240px]">
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${slideIndex * 100}%)` }}
      >
        {OFFER_BANNERS.map((banner) => (
          <div key={banner.id} className={`flex min-w-full items-center gap-4 bg-gradient-to-r p-5 md:gap-6 md:p-8 ${banner.theme}`}>
            <div className="max-w-2xl">
              <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">{banner.eyebrow}</div>
              <div className="font-display text-3xl leading-none md:text-5xl">{banner.title}</div>
              <div className="mt-2 text-sm text-white/80">{banner.subtitle}</div>
              <button
                onClick={() => {
                  setActiveView(banner.targetView);
                  setActiveFilter(banner.targetFilter);
                }}
                className="mt-3 rounded-md bg-white px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-slate-100"
              >
                {banner.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {OFFER_BANNERS.map((banner, i) => (
          <button
            aria-label={`Open offer ${banner.id}`}
            key={i} 
            onClick={() => setSlideIndex(i)}
            className={`w-2 h-2 rounded-full transition-colors ${i === slideIndex ? 'bg-brand' : 'bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  );
}