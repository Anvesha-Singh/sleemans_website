import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import GuidePage from './components/GuidePage';
import ProductDetailsPage from './components/ProductDetailsPage';
import LandingPage from './components/LandingPage';
import PoolGuidePage from './components/PoolGuidePage';
import SiteFooter from './components/SiteFooter';
import { PRODUCTS } from './constants';

function App() {
  const [activeView, setActiveView] = useState('landing');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const isProductsView = activeView === 'catalogue' || activeView === 'product';
  const showOffersBanner = activeView === 'landing' || isProductsView;

  const products = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const categoryMatch = activeFilter === 'all' || product.category === activeFilter;
      const search = searchTerm.trim().toLowerCase();
      const searchMatch =
        !search ||
        product.name.toLowerCase().includes(search) ||
        (product.description || '').toLowerCase().includes(search);
      return categoryMatch && searchMatch;
    });
  }, [activeFilter, searchTerm]);

  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const showToast = (message) => {
    setToastMsg(message);
    setTimeout(() => setToastMsg(''), 2200);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => {
          if (item.id !== product.id) {
            return item;
          }
          const qty = item.qty + 1;
          return { ...item, qty, lineTotal: qty * item.price };
        });
      }

      const price = Number(product.price) || 0;
      return [...prev, { ...product, qty: 1, price, lineTotal: price }];
    });

    showToast(`${product.name} added to expense calculator`);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) {
            return item;
          }
          const qty = Math.max(1, item.qty + delta);
          return { ...item, qty, lineTotal: qty * item.price };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setActiveView('product');
  };

  const jumpToProduct = (hint) => {
    setActiveView('catalogue');
    setActiveFilter('gas');
    setSearchTerm(hint || '');
  };

  return (
    <div className="min-h-screen bg-brand-shell text-ink font-body">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        itemCount={itemCount}
        toggleDrawer={() => setIsCartDrawerOpen((v) => !v)}
        showCalculator={isProductsView}
      />

      <div className="px-3 pb-6 pt-[74px] md:px-5 lg:px-8">
        {showOffersBanner && <Banner setActiveView={setActiveView} setActiveFilter={setActiveFilter} />}

        <div className={`grid min-h-[calc(100vh-90px)] grid-cols-1 items-start gap-5 pt-5 ${isProductsView ? 'xl:grid-cols-[minmax(0,1fr)_370px]' : ''}`}>
          <main className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-4 md:p-6">
              {activeView === 'landing' ? (
                <LandingPage
                  goToCatalogue={() => {
                    setActiveView('catalogue');
                    setActiveFilter('all');
                  }}
                  goToGasGuides={() => setActiveView('gas-guide')}
                  goToPoolGuides={() => setActiveView('pool-guide')}
                />
              ) : activeView === 'gas-guide' ? (
                <GuidePage jumpToProduct={jumpToProduct} />
              ) : activeView === 'pool-guide' ? (
                <PoolGuidePage />
              ) : activeView === 'product' ? (
                <ProductDetailsPage
                  product={selectedProduct}
                  backToShop={() => setActiveView('catalogue')}
                  addToCart={addToCart}
                />
              ) : (
                <ProductGrid
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  products={products}
                  addToCart={addToCart}
                  openProduct={openProduct}
                />
              )}
            </div>
          </main>

          {isProductsView && (
            <CartSidebar
              cart={cart}
              updateQty={updateQty}
              removeFromCart={removeFromCart}
              isOpen={isCartDrawerOpen}
              toggleDrawer={() => setIsCartDrawerOpen(false)}
            />
          )}
        </div>

        <SiteFooter />
      </div>

      <div
        className={`fixed bottom-4 left-1/2 z-[400] -translate-x-1/2 rounded-full bg-ink px-5 py-2 text-sm text-white shadow-lg transition-transform duration-300 ${toastMsg ? 'translate-y-0' : 'translate-y-20'}`}
      >
        {toastMsg}
      </div>
    </div>
  );
}

export default App;
