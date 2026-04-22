import React from 'react';
import { GAS_GUIDES } from '../constants';

export default function GuidePage({ jumpToProduct }) {
  return (
    <section>
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-sky-900 p-5 md:p-7 text-white mb-5">
        <div className="text-xs uppercase tracking-[0.2em] text-sky-200">Gas Bottle Guide</div>
        <h2 className="font-display text-3xl md:text-5xl leading-none mt-2">Which bottle should I buy?</h2>
        <p className="text-sm text-white/75 mt-2 max-w-2xl">
          Select your usage style, then jump into the matching product list in the catalogue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {GAS_GUIDES.map((item) => (
          <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Recommendation</div>
            <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{item.details}</p>
            <div className="mt-3 text-sm font-semibold text-ink">Try: {item.recommendation}</div>

            <button
              onClick={() => jumpToProduct(item.productHint)}
              className="mt-4 rounded-lg bg-brand hover:bg-brand-dark px-3 py-2 text-xs font-semibold text-white transition-colors"
            >
              View matching products
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
