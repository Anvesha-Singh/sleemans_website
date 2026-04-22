import React from 'react';
import heroImage from '../assets/hero.png';

export default function ProductDetailsPage({ product, backToShop, addToCart }) {
  if (!product) {
    return (
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
        Product not found.
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <button
        onClick={backToShop}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-50"
      >
        Back to Products
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="bg-slate-100 min-h-[280px]">
            <img
              src={product.imageUrl || heroImage}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(event) => {
                event.currentTarget.src = heroImage;
              }}
            />
          </div>
          <div className="p-5 md:p-6">
            <div className="text-xs uppercase tracking-[0.18em] text-slate-500">{product.category}</div>
            <h2 className="font-display text-3xl mt-2">{product.name}</h2>
            <div className="text-2xl font-bold mt-2">£{Number(product.price || 0).toFixed(2)}</div>
            <p className="mt-3 text-sm text-slate-700">{product.description || 'No description available yet.'}</p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-semibold text-sm">Uses</h3>
              <p className="text-sm text-slate-600 mt-1">{product.uses || 'Suitable for household and outdoor use.'}</p>
            </div>

            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-semibold text-sm">How To Guide</h3>
              <p className="text-sm text-slate-600 mt-1">{product.how_to || 'Add to expense calculator, check your delivery postcode, then call us to place your order.'}</p>
            </div>

            <button
              onClick={() => addToCart(product)}
              className="mt-5 rounded-lg bg-brand hover:bg-brand-dark px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Add to Expense Calculator
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
