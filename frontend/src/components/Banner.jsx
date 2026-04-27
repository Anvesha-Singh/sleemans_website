// src/components/Banner.jsx
import React, { useState, useEffect } from 'react';
import { OFFER_BANNERS } from '../constants';

export default function Banner({ setActiveView, setActiveFilter }) {
  const bannerImageModules = import.meta.glob('../assets/banners/*.{png,jpg,jpeg,webp,avif,gif}', {
    eager: true,
    import: 'default',
  });

  const imageSlides = Object.entries(bannerImageModules)
    .sort(([leftPath], [rightPath]) => leftPath.localeCompare(rightPath))
    .map(([, src], index) => ({
      id: `image-${index + 1}`,
      src,
      alt: `Banner ${index + 1}`,
    }));

  const hasImageSlides = imageSlides.length > 0;
  const slideCount = hasImageSlides ? imageSlides.length : OFFER_BANNERS.length;
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (slideCount === 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideCount);
    }, 4000);
    return () => clearInterval(timer);
  }, [slideCount]);

  useEffect(() => {
    if (slideIndex >= slideCount) {
      setSlideIndex(0);
    }
  }, [slideIndex, slideCount]);

  const goToPrevious = () => {
    setSlideIndex((prev) => (prev === 0 ? slideCount - 1 : prev - 1));
  };

  const goToNext = () => {
    setSlideIndex((prev) => (prev + 1) % slideCount);
  };

  return (
    <div className="group relative mt-4 aspect-[1920/320] w-full overflow-hidden rounded-3xl border border-white/20 bg-ink text-white shadow-[0_14px_42px_rgba(14,116,144,0.25)]">
      {hasImageSlides ? (
        <>
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          >
            {imageSlides.map((slide) => (
              <div key={slide.id} className="relative min-w-full">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="h-full w-full object-cover saturate-[1.35] contrast-[1.12] brightness-[1.12]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/22 via-transparent to-orange-400/22" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-white/10" />
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous banner"
            onClick={goToPrevious}
            className="absolute left-0 top-0 h-full w-20 bg-slate-900/0 text-3xl text-white/0 transition-all duration-200 hover:bg-slate-900/12 group-hover:text-white/90"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={goToNext}
            className="absolute right-0 top-0 h-full w-20 bg-slate-900/0 text-3xl text-white/0 transition-all duration-200 hover:bg-slate-900/12 group-hover:text-white/90"
          >
            ›
          </button>
        </>
      ) : (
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
      )}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 rounded-full bg-black/20 px-2 py-1 backdrop-blur-sm">
        {Array.from({ length: slideCount }).map((_, i) => (
          <button
            aria-label={`Open slide ${i + 1}`}
            key={i} 
            onClick={() => setSlideIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${i === slideIndex ? 'bg-orange-300 shadow-[0_0_12px_rgba(253,186,116,0.9)]' : 'bg-white/65 hover:bg-white/90'}`}
          />
        ))}
      </div>
    </div>
  );
}