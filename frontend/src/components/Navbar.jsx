// src/components/Navbar.jsx
import React from 'react';
import { STORE_INFO } from '../constants';

export default function Navbar({
  activeView,
  setActiveView,
  activeFilter,
  setActiveFilter,
  itemCount,
  toggleDrawer,
  showCalculator,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const goTo = (view, filter = 'all') => {
    setActiveView(view);
    setActiveFilter(filter);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-[74px] bg-ink z-[150] border-b border-slate-700 px-3 md:px-5 lg:px-8">
      <div className="h-full flex items-center gap-2">
        <div className="flex min-w-0 items-center gap-3 lg:w-[320px] lg:flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveView('landing')}
            aria-label="Open home"
            className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-full shadow-md"
          >
            <img
              src="/logo.jpeg"
              alt="Sleemans logo"
              className="h-full w-full object-cover"
            />
          </button>

          <button
            type="button"
            onClick={() => setActiveView('landing')}
            className="hidden text-left sm:block"
          >
           <div className="font-display text-3xl leading-tight text-white md:text-base lg:text-lg whitespace-nowrap">
              {STORE_INFO.name}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">Gas, Pool & Spa</div>
          </button>
        </div>

        <div className="hidden flex-1 justify-center xl:flex">
          <div className="flex items-center gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveView('landing')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'landing' ? 'bg-white text-ink' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setActiveView('catalogue');
                setActiveFilter('all');
              }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'catalogue' ? 'bg-brand text-white' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
            >
              Catalogue
            </button>
            <button
              onClick={() => setActiveView('gas-guide')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'gas-guide' ? 'bg-white text-ink' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
            >
              Gas Guides
            </button>
            <button
              onClick={() => setActiveView('pool-guide')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'pool-guide' ? 'bg-white text-ink' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
            >
              Pool Guides
            </button>
          </div>
        </div>

        <div className="ml-auto flex items-center justify-end gap-2 xl:w-[250px] xl:flex-shrink-0">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-600 text-white xl:hidden"
          >
            ☰
          </button>

          {showCalculator && (
            <button
              onClick={toggleDrawer}
              className="hidden rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark md:inline-flex xl:hidden"
            >
              Calculator ({itemCount})
            </button>
          )}

          <div className="hidden xl:block">
            {showCalculator ? (
              <button
                onClick={toggleDrawer}
                className="rounded-lg bg-brand hover:bg-brand-dark px-3 py-2 text-xs md:text-sm font-semibold text-white transition-colors whitespace-nowrap"
              >
                Expense Calculator ({itemCount})
              </button>
            ) : (
              <div className="h-10 w-[185px]" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute left-3 right-3 top-[74px] rounded-xl border border-slate-700 bg-ink p-2 shadow-xl">
          <button
            onClick={() => goTo('landing')}
            className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-white/10"
          >
            Home
          </button>
          <button
            onClick={() => goTo('catalogue')}
            className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-white/10"
          >
            Catalogue
          </button>
          <button
            onClick={() => goTo('gas-guide')}
            className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-white/10"
          >
            Gas Guides
          </button>
          <button
            onClick={() => goTo('pool-guide')}
            className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-white/10"
          >
            Pool Guides
          </button>
          {showCalculator && (
            <button
              onClick={() => {
                toggleDrawer();
                setMobileMenuOpen(false);
              }}
              className="mt-1 block w-full rounded-md bg-brand px-3 py-2 text-left text-sm font-semibold text-white"
            >
              Expense Calculator ({itemCount})
            </button>
          )}
        </div>
      )}
    </nav>
  );
}