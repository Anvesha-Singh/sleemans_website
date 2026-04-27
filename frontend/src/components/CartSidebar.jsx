import React from 'react';
import { STORE_INFO } from '../constants';
import { CYLINDER_C1_CODE, GAS_EXCHANGE_BRANDS } from '../lib/gasExchange';

export default function CartSidebar({ cart, updateQty, removeFromCart, updateExchangeChoice, isOpen, toggleDrawer }) {
  const [showNextSteps, setShowNextSteps] = React.useState(false);

  const total = cart.reduce((s, i) => s + i.lineTotal, 0);

  const cartContent = (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <span className="font-display text-2xl font-bold">Expense Calculator</span>
        <button className="lg:hidden text-slate-500 text-xl" onClick={toggleDrawer}>✕</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-fade-in">
            <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center text-4xl">🧮</div>
            <div>
              <h3 className="font-display text-2xl font-bold text-ink mb-2">Build your estimate</h3>
              <p className="text-sm text-slate-500 mb-4">Add products to instantly see your estimated spend.</p>
            </div>
            <p className="text-xs text-sky-dark font-medium bg-sky-50 px-4 py-2 rounded-full">Your item list appears here after selecting products.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {cart.map((item) => (
              item.isLinkedDeposit ? (
                <div key={item.id} className="ml-5 rounded-xl border border-dashed border-amber-200 bg-amber-50/70 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Cylinder added automatically</div>
                      <div className="mt-1 text-sm font-semibold text-ink">{item.name}</div>
                      <div className="mt-1 text-xs text-slate-600">{item.exchangeNote}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Qty</div>
                      <div className="text-sm font-bold text-ink">{item.qty}</div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-slate-700">
                    <span>{Number(item.price || 0) > 0 ? `£${item.price.toFixed(2)} each` : 'Price on request'}</span>
                    <span>{Number(item.lineTotal || 0) > 0 ? `£${item.lineTotal.toFixed(2)}` : ''}</span>
                  </div>
                </div>
              ) : (
                <div key={item.id} className="rounded-2xl border border-slate-100 p-3">
                  <div className="flex gap-3 items-start">
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium leading-tight">{item.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{Number(item.price || 0) > 0 ? `£${item.price.toFixed(2)} each` : 'Price on request'}</div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center">−</button>
                        <span className="text-[13px] font-medium w-5 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center">+</button>
                      </div>

                      {(item.segment || item.category) === 'gas' && item.productCode !== CYLINDER_C1_CODE && (
                        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Bottle exchange</div>
                          <p className="mt-1 text-xs text-slate-600">Do you have a bottle to exchange?</p>

                          <div className="mt-2 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => updateExchangeChoice(item.id, { exchangeChoice: 'yes', exchangeBrand: item.exchangeBrand || '' })}
                              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${item.exchangeChoice === 'yes' ? 'bg-ink text-white' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'}`}
                            >
                              Yes, I have a bottle
                            </button>
                            <button
                              type="button"
                              onClick={() => updateExchangeChoice(item.id, { exchangeChoice: 'no', exchangeBrand: '' })}
                              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${item.exchangeChoice !== 'yes' ? 'bg-ink text-white' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'}`}
                            >
                              No exchange bottle
                            </button>
                          </div>

                          {item.exchangeChoice === 'yes' && (
                            <div className="mt-2">
                              <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                Bottle brand
                              </label>
                              <select
                                value={item.exchangeBrand || ''}
                                onChange={(event) => updateExchangeChoice(item.id, { exchangeChoice: 'yes', exchangeBrand: event.target.value })}
                                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-dark"
                              >
                                <option value="">Please select a brand</option>
                                {GAS_EXCHANGE_BRANDS.map((brand) => (
                                  <option key={brand} value={brand}>
                                    {brand}
                                  </option>
                                ))}
                              </select>
                              {item.exchangeBrand ? (
                                <div className="mt-2 rounded-xl bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
                                  Exchange confirmed for {item.exchangeBrand}.
                                </div>
                              ) : (
                                <div className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                                  Select a brand to confirm the exchange.
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[13px] font-medium">{Number(item.lineTotal || 0) > 0 ? `£${item.lineTotal.toFixed(2)}` : 'Price on request'}</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500">✕</button>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-4 border-t border-slate-200">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-slate-600">Estimated total</span>
            <span className="text-lg font-bold">£{total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => setShowNextSteps((prev) => !prev)}
            className="w-full bg-brand hover:bg-brand-dark text-white rounded-lg py-3 font-display text-lg font-bold"
          >
            {showNextSteps ? 'Hide Next Steps' : 'Next Steps'}
          </button>

          {showNextSteps && (
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              <div className="mt-2 font-semibold text-ink">Store details</div>
              <a href={`tel:${STORE_INFO.phoneLink}`} className="mt-1 block font-bold text-sky-dark underline">
                {STORE_INFO.phoneDisplay}
              </a>
              <div className="mt-1">{STORE_INFO.address}</div>
              <div className="mt-2 text-xs uppercase tracking-wide text-slate-500">Store opening times</div>
              {STORE_INFO.openingHours.map((line) => (
                <div key={line} className="text-xs">{line}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside className="hidden xl:block w-full max-w-[370px] shrink-0 rounded-2xl border border-slate-200 bg-white h-[calc(100vh-98px)] overflow-hidden sticky top-[82px]">
        {cartContent}
      </aside>

      <div className={`xl:hidden fixed inset-0 z-[260] ${isOpen ? '' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-ink/45 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={toggleDrawer}
        />
        <aside className={`absolute right-0 top-0 h-full w-[92vw] max-w-[380px] bg-white shadow-2xl transition-transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {cartContent}
        </aside>
      </div>
    </>
  );
}