import React from 'react';
import { HOMEPAGE_BENEFITS, STORE_INFO } from '../constants';

export default function LandingPage({ goToCatalogue, goToGasGuides, goToPoolGuides }) {
  return (
    <section className="space-y-5">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
          About {STORE_INFO.shortName}
        </div>
        <h1 className="mt-3 font-display text-4xl leading-[0.95] text-ink sm:text-6xl">{STORE_INFO.name}</h1>
        <p className="mt-3 max-w-2xl text-base font-semibold text-slate-700 sm:text-lg">
          We are your local supplier for gas bottles and pool care products with practical advice before you buy.
        </p>
      </article>

      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="font-display text-3xl text-ink">Why customers choose us</h2>
        <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-3">
          {HOMEPAGE_BENEFITS.map((benefit) => (
            <div key={benefit} className="rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700">
              {benefit}
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="font-display text-3xl text-ink">Start here</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={goToCatalogue}
            className="rounded-2xl bg-brand px-4 py-4 text-left text-white transition-colors hover:bg-brand-dark"
          >
            <div className="text-xs uppercase tracking-[0.18em] text-orange-100">Catalogue</div>
            <div className="mt-1 text-base font-extrabold sm:text-lg">Explore our products</div>
          </button>
          <button
            type="button"
            onClick={goToGasGuides}
            className="rounded-2xl bg-ink px-4 py-4 text-left text-white transition-colors hover:bg-slate-900"
          >
            <div className="text-xs uppercase tracking-[0.18em] text-slate-300">Gas Guidance</div>
            <div className="mt-1 text-base font-extrabold sm:text-lg">Need help deciding which gas bottle you need?</div>
          </button>
          <button
            type="button"
            onClick={goToPoolGuides}
            className="rounded-2xl bg-sky-dark px-4 py-4 text-left text-white transition-colors hover:bg-cyan-700"
          >
            <div className="text-xs uppercase tracking-[0.18em] text-cyan-100">Pool Guidance</div>
            <div className="mt-1 text-base font-extrabold sm:text-lg">Need guidance on building your pool?</div>
          </button>
        </div>
      </article>
    </section>
  );
}
