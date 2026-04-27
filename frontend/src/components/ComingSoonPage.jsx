import React from 'react';

export default function ComingSoonPage({ backToCatalogue }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold text-ink md:text-6xl">Coming Very Soon</h1>
        <p className="text-lg text-slate-600">
          We're preparing comprehensive guides for you. Check back soon!
        </p>
        <button
          type="button"
          onClick={backToCatalogue}
          className="mt-8 rounded-lg bg-brand px-6 py-3 font-bold text-white transition-colors hover:bg-brand/90"
        >
          Back to Catalogue
        </button>
      </div>
    </div>
  );
}
