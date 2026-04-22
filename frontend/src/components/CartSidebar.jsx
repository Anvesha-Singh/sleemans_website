import React from 'react';
import { DELIVERY_COVERAGE, STORE_INFO } from '../constants';

export default function CartSidebar({ cart, updateQty, removeFromCart, isOpen, toggleDrawer }) {
  const [postcodeInput, setPostcodeInput] = React.useState('');
  const [showNextSteps, setShowNextSteps] = React.useState(false);
  const [showEligibility, setShowEligibility] = React.useState(false);

  const total = cart.reduce((s, i) => s + i.lineTotal, 0);
  const hasGas = cart.some((item) => item.category === 'gas');
  const hasPool = cart.some((item) => item.category === 'pool');
  const isMixed = hasGas && hasPool;

  React.useEffect(() => {
    if (!showNextSteps) {
      setShowEligibility(false);
    }
  }, [showNextSteps]);

  const postcodeStatus = React.useMemo(() => {
    const value = postcodeInput.trim().toUpperCase();
    if (!value) {
      return null;
    }

    const prefix = value.split(' ')[0];
    const isSupported = DELIVERY_COVERAGE.supportedPrefixes.includes(prefix);
    return {
      prefix,
      isSupported,
      note: DELIVERY_COVERAGE.notesByPrefix[prefix],
    };
  }, [postcodeInput]);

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
              <ul className="text-sm text-left space-y-2 text-slate-600 bg-slate-50 p-4 rounded-xl">
                <li>1. Compare gas and pool product costs</li>
                <li>2. Check delivery availability by postcode</li>
                <li>3. Call to place your delivery or collection order</li>
              </ul>
            </div>
            <p className="text-xs text-sky-dark font-medium bg-sky-50 px-4 py-2 rounded-full">Your item list appears here after selecting products.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-3 py-2 border-b border-slate-100 items-start">
                <div className="text-[11px] shrink-0 rounded-md bg-slate-100 px-2 py-1 font-semibold uppercase">{item.category}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium leading-tight">{item.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">£{item.price.toFixed(2)} each</div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded border border-slate-200 flex items-center justify-center">−</button>
                    <span className="text-[13px] font-medium w-5 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded border border-slate-200 flex items-center justify-center">+</button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[13px] font-medium">£{item.lineTotal.toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500">✕</button>
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Cart type</div>
              <div className="mt-1 text-sm font-semibold text-slate-700">
                {hasGas && !hasPool && 'Gas bottle products'}
                {!hasGas && hasPool && 'Pool products'}
                {isMixed && 'Mixed cart (gas + pool products)'}
              </div>
            </div>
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
              {(hasGas || isMixed) && (
                <button
                  onClick={() => setShowEligibility((prev) => !prev)}
                  className="w-full rounded-lg bg-ink py-2 text-sm font-bold text-white hover:bg-slate-900"
                >
                  {showEligibility ? 'Hide eligibility checker' : 'Check eligibility for delivery'}
                </button>
              )}

              {showEligibility && (hasGas || isMixed) && (
                <div className="mt-2 rounded-lg border border-slate-200 bg-white p-2">
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                    Postcode prefix
                  </label>
                  <input
                    value={postcodeInput}
                    onChange={(event) => setPostcodeInput(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase outline-none focus:border-sky-dark"
                    placeholder="e.g. SN3"
                  />
                  {postcodeStatus && (
                    <div className={`mt-2 rounded-lg p-2 text-xs ${postcodeStatus.isSupported ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                      {postcodeStatus.isSupported
                        ? `Delivery is available for ${postcodeStatus.prefix}.`
                        : `Delivery is not currently listed for ${postcodeStatus.prefix}.`}
                      {postcodeStatus.note ? ` ${postcodeStatus.note}` : ''}
                    </div>
                  )}
                </div>
              )}

              {isMixed && (
                <div className="mt-2 rounded-lg bg-amber-50 p-2 text-xs font-semibold text-amber-800">
                  We only deliver gas bottles. Pool products must be collected in store.
                </div>
              )}

              {!hasGas && hasPool && (
                <div className="mt-2 rounded-lg bg-sky-50 p-2 text-xs font-semibold text-sky-800">
                  Pool products are collection only.
                </div>
              )}

              <div className="mt-2 font-semibold text-ink">Store details</div>
              {(hasGas || isMixed) && (
                <a href={`tel:${STORE_INFO.phoneLink}`} className="mt-1 block font-bold text-sky-dark underline">
                  {STORE_INFO.phoneDisplay}
                </a>
              )}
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