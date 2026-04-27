import React from 'react';
import { HOMEPAGE_BENEFITS, STORE_INFO } from '../constants';

export default function LandingPage({ goToCatalogue, goToGasGuides, goToPoolGuides }) {
  const heroImage = '/storefront.jpg';

  const mapLink =
    STORE_INFO.mapsDirectionsLink ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(STORE_INFO.address)}`;

  return (
    <section className="space-y-7 pb-2">
      <article className="relative min-h-[74vh] overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
        <img
          src={heroImage}
          alt="Sleemans store front"
          className="absolute inset-0 h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.src = '/logo.jpeg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/45" />

        <div className="relative z-10 flex min-h-[74vh] flex-col justify-between p-6 text-white md:p-10">
          <div>
            <div className="flex items-start gap-4 md:gap-6">
              <img
                src="/logo.jpeg"
                alt="Sleemans logo"
                className="h-24 w-24 shrink-0 rounded-full border-4 border-white/80 object-cover shadow-2xl sm:h-32 sm:w-32 md:h-40 md:w-40"
              />

              <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[0.95] sm:text-6xl md:text-7xl">
                For all your Gas, Pool & Spa Needs.
              </h1>
            </div>

            
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-xl">
              From gas bottle exchange to weekly pool maintenance products, we keep your home and garden running with practical advice and reliable local support.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <div className="text-base font-bold uppercase tracking-[0.18em] text-orange-200">Address</div>
              <div className="mt-2 text-2xl font-bold leading-snug whitespace-pre-line">{STORE_INFO.address}</div>
              <div className="mt-2 text-lg font-semibold text-slate-100">Click to open directions in Google Maps</div>
            </a>

            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
              <div className="text-base font-bold uppercase tracking-[0.18em] text-orange-200">Opening Times</div>
              <div className="mt-6 space-y-1 text-2xl font-semibold leading-6 text-slate-50">
                {STORE_INFO.openingHours.map((entry) => (
                  <div key={entry}>{entry}</div>
                ))}
              </div>
            </div>

            <a href={`tel:${STORE_INFO.phoneLink}`} className="rounded-2xl bg-orange-500/90 p-4 text-white transition-colors hover:bg-orange-500">
              <div className="text-base font-bold uppercase tracking-[0.18em] text-orange-100">Call Us</div>
              <div className="mt-4 text-3xl font-black leading-none sm:text-4xl">{STORE_INFO.phoneDisplay}</div>
              <div className="mt-2 text-lg font-semibold text-orange-50">Instant phone ordering and support</div>
            </a>
          </div>
        </div>
      </article>
      <div className="grid gap-6 lg:grid-cols-2">
      {/* LEFT BOX */}
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink md:text-5xl">
          Why Choose Us?
        </h2>

        <div className="mt-5 space-y-3">
          {HOMEPAGE_BENEFITS.map((benefit, index) => (
            <div
              key={benefit}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xl font-semibold leading-7 text-slate-700"
            >
              <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-black text-white">
                {index + 1}
              </span>
              {benefit}
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm font-semibold text-slate-500">
          *Free same day delivery depends on stock, order time, and distance from store.
        </p>
      </article>

      {/* RIGHT BOX */}
      <div className="space-y-3 flex flex-col items-end mt-6">
        <button
          type="button"
          onClick={goToCatalogue}
          className="w-[85%] mx-auto rounded-2xl bg-brand px-6 py-8 text-left text-white transition-colors hover:bg-brand-dark"
        >
          <div className="text-sm uppercase tracking-[0.18em] text-orange-100">Catalogue</div>
          <div className="mt-1 text-3xl font-extrabold">Explore Product Catalogue ➔</div>
        </button>

        <button
          type="button"
          onClick={goToGasGuides}
          className="w-[85%] mx-auto rounded-2xl bg-ink px-6 py-8 text-left text-white transition-colors hover:bg-slate-900"
        >
          <div className="text-sm uppercase tracking-[0.18em] text-slate-300">Gas Guide</div>
          <div className="mt-1 text-3xl font-extrabold">Find the right gas bottle ➔</div>
        </button>

        <button
          type="button"
          onClick={goToPoolGuides}
          className="w-[85%] mx-auto rounded-2xl bg-sky-dark px-6 py-8 text-left text-white transition-colors hover:bg-cyan-700"
        >
          <div className="text-sm uppercase tracking-[0.18em] text-cyan-100">Pool Guide</div>
          <div className="mt-1 text-3xl font-extrabold">Get pool and spa care help ➔</div>
        </button>
      </div>

      </div>
    </section>
  );
}
