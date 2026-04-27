// src/components/ProductGrid.jsx
import React from 'react';
import heroImage from '../assets/hero.png';

export default function ProductGrid({
  activeFilter,
  setActiveFilter,
  primaryCategoryOptions,
  secondaryCategoryOptions,
  searchTerm,
  setSearchTerm,
  products,
  isLoading,
  loadError,
  addToCart,
  openProduct,
}) {
  const [showSecondaryFilters, setShowSecondaryFilters] = React.useState(false);

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-5">
        <div className="flex items-center gap-4">
          <img
            src="/logo.jpeg"
            alt="Sleemans logo"
            className="h-16 w-16 rounded-full border border-slate-200 object-cover shadow-sm md:h-20 md:w-20"
          />
          <div>
            <h2 className="font-display text-4xl font-bold text-ink">Product Catalogue</h2>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Sleemans Gas, Pool & Spa Care</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by product, specs, usecase..."
            className="h-12 w-full sm:w-80 rounded-2xl border border-slate-300 px-4 text-sm outline-none focus:border-sky-dark"
          />
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-3">
        {primaryCategoryOptions.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveFilter(category.id)}
            style={
              activeFilter === category.id
                ? {
                    borderColor: category.colorHex,
                    backgroundColor: category.colorHex,
                    color: '#ffffff',
                  }
                : {
                    borderColor: category.colorHex,
                    color: category.colorHex,
                  }
            }
              className="rounded-2xl border px-5 py-3 text-sm md:text-base font-bold transition-colors shadow-sm"
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <button
          type="button"
          onClick={() => setShowSecondaryFilters((prev) => !prev)}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
        >
          {showSecondaryFilters ? 'Hide categories' : 'Show more categories'}
        </button>

        {showSecondaryFilters && (
          <div className="mt-3 flex flex-wrap gap-3">
            {secondaryCategoryOptions.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                style={
                  activeFilter === category.id
                    ? {
                        borderColor: category.colorHex,
                        backgroundColor: category.colorHex,
                        color: '#ffffff',
                      }
                    : {
                        borderColor: category.colorHex,
                        color: category.colorHex,
                      }
                }
                className="rounded-2xl border px-4 py-2 text-sm font-bold transition-colors shadow-sm"
              >
                {category.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {isLoading && (
        <div className="mb-5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-900">
          Loading products from CSV...
        </div>
      )}

      {loadError && (
        <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          {loadError}
        </div>
      )}

      {products.length === 0 ? (
        <div className="py-14 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-600">
          No products found for this search/filter.
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {products.map((product) => {
            const finalPrice = Number(product.price || 0);

            return (
              <article
                id={`product-${product.id}`}
                key={product.id}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white hover:shadow-md transition-shadow"
              >
                <div className="h-1.5" style={{ backgroundColor: product.colorHex || '#475569' }} />
                <button
                  type="button"
                  onClick={() => openProduct(product)}
                  className="w-full bg-slate-100 aspect-[4/5]"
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
                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <button
                        type="button"
                        onClick={() => openProduct(product)}
                        className="text-left text-xs sm:text-sm font-semibold leading-snug hover:underline"
                        style={{ color: product.colorHex || '#0f172a' }}
                      >
                        {product.name}
                      </button>
                    </div>
                  </div>

                  {product.description && (
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{product.description}</p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="text-base sm:text-lg font-bold text-ink">£{finalPrice.toFixed(2)}</div>
                    <button
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to expense calculator`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-lg font-bold leading-none text-white transition-colors hover:bg-brand-dark"
                    >
                      +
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