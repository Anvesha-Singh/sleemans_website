import React from 'react';
import heroImage from '../assets/hero.png';

export default function ProductDetailsPage({
  product,
  backToShop,
  addToCart,
  linkedProducts = [],
  openProduct,
  goToGasGuides,
  goToPoolGuides,
}) {
  const hasContent = (value) => {
    if (value === null || value === undefined) {
      return false;
    }

    const normalised = String(value).trim();
    return normalised.length > 0 && normalised.toLowerCase() !== 'null';
  };

  if (!product) {
    return (
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
        Product not found.
      </section>
    );
  }

  const descriptionText = hasContent(product.description)
    ? product.description
    : 'Details are available in store. Call us for product-specific advice.';
  const specificationText = hasContent(product.specification) ? product.specification : '';
  const instructionsText = hasContent(product.instructions)
    ? product.instructions
    : hasContent(product.uses)
      ? product.uses
      : '';

  return (
    <section className="space-y-5">
      <button
        onClick={backToShop}
        className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50"
      >
        Back to Products
      </button>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:items-start lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative h-[360px] overflow-hidden bg-slate-100 sm:h-[440px] lg:h-[620px]">
            <img
              src={product.imageUrl || heroImage}
              alt={product.name}
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = heroImage;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 text-xs font-semibold text-white">
              <span className="rounded-full bg-black/35 px-3 py-1 backdrop-blur-sm">{product.categoryLabel || product.category}</span>
              <span className="rounded-full bg-black/35 px-3 py-1 backdrop-blur-sm">Code {product.productCode || product.id}</span>
            </div>
          </div>
          <div className="space-y-5 p-5 md:p-7">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{product.categoryLabel || product.category}</div>
              <h2 className="mt-2 font-display text-3xl leading-tight text-ink md:text-4xl">{product.name}</h2>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Price</div>
                  <div className="text-3xl font-black text-ink">£{Number(product.price || 0).toFixed(2)}</div>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.name} to expense calculator`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand text-xl font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  +
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Description</div>
              <p className="mt-2 text-base leading-7 text-slate-700">{descriptionText}</p>
            </div>

            <div className="space-y-3">
              {specificationText && (
                <details className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <summary className="cursor-pointer text-base font-bold text-slate-700">Specification</summary>
                  <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">{specificationText}</p>
                </details>
              )}

              {instructionsText && (
                <details className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <summary className="cursor-pointer text-base font-bold text-slate-700">Instructions</summary>
                  <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">{instructionsText}</p>
                </details>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Linked Products</div>
              <h3 className="mt-1 font-display text-2xl text-ink">Often bought together</h3>
            </div>
            <button
              onClick={() => addToCart(product)}
              aria-label={`Add ${product.name} to expense calculator`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-bold text-white transition-colors hover:bg-brand-dark"
            >
              +
            </button>
          </div>

          {linkedProducts.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {linkedProducts.map((linkedProduct) => (
                <article key={linkedProduct.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                  <div className="h-32 bg-slate-200">
                    <img
                      src={linkedProduct.imageUrl || heroImage}
                      alt={linkedProduct.name}
                      className="h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.src = heroImage;
                      }}
                    />
                  </div>
                  <div className="space-y-2 p-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                      Code {linkedProduct.productCode || linkedProduct.id}
                    </div>
                    <h4 className="text-base font-semibold text-ink">{linkedProduct.name}</h4>
                    <p className="text-sm text-slate-600 line-clamp-3">
                      {linkedProduct.description || linkedProduct.specification || 'Related product details available in the catalogue.'}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="text-sm font-bold text-ink">£{Number(linkedProduct.price || 0).toFixed(2)}</div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openProduct?.(linkedProduct)}
                          className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(linkedProduct)}
                          aria-label={`Add ${linkedProduct.name} to expense calculator`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-lg font-bold text-white transition-colors hover:bg-brand-dark"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
              No linked products are set for this item yet. Add matching product codes in the CSV to populate this section.
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-900 p-5 text-white shadow-sm md:p-6">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">FAQ</div>
            <h3 className="mt-2 font-display text-2xl">Need a guide before you buy?</h3>
            <p className="mt-2 text-sm leading-6 text-white/80">
              Use the guide pages for product matching, bottle sizing, and practical buying advice.
            </p>

            <div className="mt-4 space-y-3">
              <button
                type="button"
                onClick={goToGasGuides}
                className="w-full rounded-2xl bg-white px-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:bg-slate-100"
              >
                Gas bottle guide
              </button>
              <button
                type="button"
                onClick={goToPoolGuides}
                className="w-full rounded-2xl bg-white px-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:bg-slate-100"
              >
                Pool guide
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Need help fast?</div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              If you are not sure about the bottle or treatment you need, the guides are the best starting point before calling the store.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
