// src/components/ProductGrid.jsx
import React from 'react';
import heroImage from '../assets/hero.png';
import { PRODUCT_CATEGORIES } from '../constants';

export default function ProductGrid({
  activeFilter,
  setActiveFilter,
  searchTerm,
  setSearchTerm,
  products,
  addToCart,
  openProduct,
}) {
  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-5">
        <div>
          <h2 className="font-display text-4xl font-bold text-ink">Product Catalogue</h2>
          <p className="text-sm font-semibold text-slate-600">Static catalogue content managed in code constants</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search gas and pool products..."
            className="h-10 w-full sm:w-64 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-sky-dark"
          />
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {PRODUCT_CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveFilter(category.id)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${activeFilter === category.id ? 'border-ink bg-ink text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'}`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="py-14 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-600">
          No products found for this search/filter.
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => {
            const finalPrice = Number(product.price || 0);

            return (
              <article
                id={`product-${product.id}`}
                key={product.id}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white hover:shadow-md transition-shadow"
              >
                <div className={`h-2 ${product.category === 'gas' ? 'bg-brand' : 'bg-sky-dark'}`} />
                <button
                  type="button"
                  onClick={() => openProduct(product)}
                  className="w-full bg-slate-100 h-32 sm:h-40"
                >
                  <img
                    src={product.imageUrl || heroImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(event) => {
                      event.currentTarget.src = heroImage;
                    }}
                  />
                </button>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold leading-snug">{product.name}</h3>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${product.category === 'gas' ? 'bg-orange-100 text-orange-700' : 'bg-sky-100 text-sky-700'}`}>
                      {product.category}
                    </span>
                  </div>

                  {product.description && (
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{product.description}</p>
                  )}

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <div className="text-lg font-bold text-ink">£{finalPrice.toFixed(2)}</div>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto sm:whitespace-nowrap"
                    >
                      Add to expense calculator
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}