// src/components/Navbar.jsx
import React from 'react';

export default function Navbar({
  activeView,
  setActiveView,
  activeFilter,
  setActiveFilter,
  itemCount,
  toggleDrawer,
  showCalculator,
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-[74px] bg-ink z-[150] border-b border-slate-700 px-3 md:px-5 lg:px-8">
      <div className="h-full flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setActiveView('landing')}
          aria-label="Open home"
          className="w-11 h-11 rounded-xl overflow-hidden shadow-md"
        >
          <img
            src="/logo.jpeg"   
            alt="Logo"
            className="w-full h-full object-cover"
          />
        </button>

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
              setActiveFilter('gas');
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeFilter === 'gas' ? 'bg-brand text-white' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
          >
            Gas
          </button>
          <button
            onClick={() => {
              setActiveView('catalogue');
              setActiveFilter('pool');
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeFilter === 'pool' ? 'bg-sky-dark text-white' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
          >
            Pool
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

        {showCalculator && (
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDrawer}
              className="rounded-lg bg-brand hover:bg-brand-dark px-3 py-2 text-xs md:text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              Expense Calculator ({itemCount})
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}