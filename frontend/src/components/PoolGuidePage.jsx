import React, { useMemo, useState } from 'react';
import { POOL_GUIDES, POOL_SIZE_RECOMMENDATIONS } from '../constants';

export default function PoolGuidePage() {
  const [poolLength, setPoolLength] = useState('');
  const [poolWidth, setPoolWidth] = useState('');
  const [users, setUsers] = useState('4');

  const recommendation = useMemo(() => {
    const length = Number(poolLength);
    const width = Number(poolWidth);
    const people = Number(users);

    const area = Number.isFinite(length) && Number.isFinite(width) && length > 0 && width > 0
      ? length * width
      : null;

    if (!Number.isFinite(people) || people <= 0) {
      return { area, bucket: null };
    }

    const bucket = POOL_SIZE_RECOMMENDATIONS.find((item) => {
      const userFit = people <= item.maxUsers;
      const areaFit = area === null || (area >= item.minArea && area < item.maxArea);
      return userFit && areaFit;
    }) || POOL_SIZE_RECOMMENDATIONS[POOL_SIZE_RECOMMENDATIONS.length - 1];

    return { area, bucket };
  }, [poolLength, poolWidth, users]);

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-sky-950 via-cyan-800 to-sky-700 p-6 text-white">
        <div className="text-xs uppercase tracking-[0.2em] text-cyan-200">Pool Guides</div>
        <h2 className="mt-2 font-display text-4xl leading-none">Plan the right pool size</h2>
        <p className="mt-3 max-w-2xl text-sm text-cyan-50/90">
          Use the estimator below for a practical size range before speaking to us about products and treatment plans.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {POOL_GUIDES.map((guide) => (
          <article key={guide.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="font-display text-2xl text-ink">{guide.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{guide.details}</p>
          </article>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
        <h3 className="font-display text-3xl text-ink">Pool Size Calculator</h3>
        <p className="mt-1 text-sm font-semibold text-slate-600">
          Enter your expected dimensions and how many people will usually use the pool.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">Length (m)</label>
            <input
              value={poolLength}
              onChange={(event) => setPoolLength(event.target.value)}
              type="number"
              min="0"
              step="0.1"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-dark"
              placeholder="e.g. 6"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">Width (m)</label>
            <input
              value={poolWidth}
              onChange={(event) => setPoolWidth(event.target.value)}
              type="number"
              min="0"
              step="0.1"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-dark"
              placeholder="e.g. 4"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">Regular users</label>
            <input
              value={users}
              onChange={(event) => setUsers(event.target.value)}
              type="number"
              min="1"
              step="1"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-dark"
            />
          </div>
        </div>

        {recommendation.bucket && (
          <div className="mt-4 rounded-xl bg-sky-50 p-4 text-sky-900">
            <div className="text-xs font-bold uppercase tracking-[0.18em]">Recommended range</div>
            <div className="mt-1 text-xl font-extrabold">{recommendation.bucket.label}</div>
            {recommendation.area !== null && (
              <div className="mt-1 text-sm">Calculated surface area: {recommendation.area.toFixed(1)} m2</div>
            )}
            <div className="mt-1 text-sm">{recommendation.bucket.suggestion}</div>
          </div>
        )}
      </div>
    </section>
  );
}
