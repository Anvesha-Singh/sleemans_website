import React from 'react';
import { STORE_INFO } from '../constants';

export default function SiteFooter() {
  return (
    <footer className="mt-6 rounded-2xl border border-slate-200 bg-white px-4 py-5 text-sm text-slate-700 md:px-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Store</div>
          <div className="mt-1 font-display text-2xl text-ink">{STORE_INFO.name}</div>
          <div className="mt-1">{STORE_INFO.tagline}</div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Contact</div>
          <a href={`tel:${STORE_INFO.phoneLink}`} className="mt-1 block font-bold text-sky-dark underline">
            {STORE_INFO.phoneDisplay}
          </a>
          <a href={`mailto:${STORE_INFO.email}`} className="block text-slate-700 underline">
            {STORE_INFO.email}
          </a>
          <div className="mt-1">{STORE_INFO.address}</div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Opening Times</div>
          {STORE_INFO.openingHours.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>
    </footer>
  );
}
