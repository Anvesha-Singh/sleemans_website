import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import ComingSoonPage from './components/ComingSoonPage';
import ProductDetailsPage from './components/ProductDetailsPage';
import LandingPage from './components/LandingPage';
import SiteFooter from './components/SiteFooter';
import { PRODUCT_CATEGORIES } from './constants';
import { CYLINDER_C1_CODE, CYLINDER_C2_CODE } from './lib/gasExchange';
import { loadProductsFromCsv } from './lib/productCsv';

function buildSearchText(product) {
  return [
    product.searchText,
    product.productCode,
    product.name,
    product.categoryLabel,
    product.description,
    product.specification,
    product.instructions,
    product.uses,
    ...(product.linkedProductCodes || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function App() {
  const [activeView, setActiveView] = useState('landing');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [catalogueProducts, setCatalogueProducts] = useState([]);
  const [isCatalogueLoading, setIsCatalogueLoading] = useState(true);
  const [catalogueError, setCatalogueError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadCatalogue() {
      setIsCatalogueLoading(true);
      setCatalogueError('');

      try {
        const csvProducts = await loadProductsFromCsv('/products.csv');
        if (!isMounted) {
          return;
        }
        setCatalogueProducts(csvProducts);
      } catch (_error) {
        if (!isMounted) {
          return;
        }
        setCatalogueProducts([]);
        setCatalogueError('Could not load products from CSV. Please check public/products.csv.');
      } finally {
        if (isMounted) {
          setIsCatalogueLoading(false);
        }
      }
    }

    loadCatalogue();

    return () => {
      isMounted = false;
    };
  }, []);

  const isProductsView = activeView === 'catalogue' || activeView === 'product';
  const showOffersBanner = isProductsView;
  const sourceProducts = catalogueProducts;
  const sourceProductsByCode = useMemo(() => {
    const map = new Map();

    sourceProducts.forEach((product) => {
      if (product.productCode) {
        map.set(product.productCode, product);
      }
      map.set(product.id, product);
    });

    return map;
  }, [sourceProducts]);

  const catalogueProductsVisible = useMemo(
    () => sourceProducts.filter((product) => product.isCatalogueVisible !== false),
    [sourceProducts]
  );
  const { primaryCategoryOptions, secondaryCategoryOptions } = useMemo(() => {
    const categoryMap = new Map();

    catalogueProductsVisible.forEach((product) => {
      if (!product.categoryId || !product.categoryLabel) {
        return;
      }

      if (!categoryMap.has(product.categoryId)) {
        categoryMap.set(product.categoryId, {
          id: product.categoryId,
          label: product.categoryLabel,
          colorHex: product.colorHex || '#475569',
        });
      }
    });

    const primary = [
      { id: 'all', label: 'All Products', colorHex: '#1f2937' },
      { id: 'gas', label: PRODUCT_CATEGORIES.find((category) => category.id === 'gas')?.label || 'Gas Bottles', colorHex: '#dc2626' },
      { id: 'pool', label: PRODUCT_CATEGORIES.find((category) => category.id === 'pool')?.label || 'Pool', colorHex: '#0f766e' },
    ];

    const secondary = Array.from(categoryMap.values()).filter(
      (category) => category.id !== 'gas-bottles-flogas'
    );

    return {
      primaryCategoryOptions: primary,
      secondaryCategoryOptions: secondary,
    };
  }, [catalogueProductsVisible]);

  const products = useMemo(() => {
    return catalogueProductsVisible.filter((product) => {
      const categoryMatch =
        activeFilter === 'all' ||
        product.categoryId === activeFilter ||
        product.category === activeFilter ||
        (activeFilter === 'gas' && product.segment === 'gas') ||
        (activeFilter === 'pool' && product.segment === 'pool');
      const search = searchTerm.trim().toLowerCase();
      const searchMatch = !search || buildSearchText(product).includes(search);
      return categoryMatch && searchMatch;
    });
  }, [activeFilter, searchTerm, catalogueProductsVisible]);

  const cartDisplayItems = useMemo(() => {
    const cylinderItemsByCode = new Map([
      [CYLINDER_C1_CODE, sourceProductsByCode.get(CYLINDER_C1_CODE)],
      [CYLINDER_C2_CODE, sourceProductsByCode.get(CYLINDER_C2_CODE)],
    ]);

    function getGasCylinderCode(item) {
      const itemName = String(item.name || '').toLowerCase();
      if (itemName.includes('gas light')) {
        return CYLINDER_C2_CODE;
      }

      return CYLINDER_C1_CODE;
    }

    return cart.flatMap((item) => {
      const isGasBottle = (item.segment || item.category) === 'gas' && ![CYLINDER_C1_CODE, CYLINDER_C2_CODE].includes(item.productCode);
      if (!isGasBottle) {
        return [item];
      }

      const exchangeChoice = item.exchangeChoice || 'no';
      if (exchangeChoice === 'yes' && item.exchangeBrand) {
        return [item];
      }

      const cylinderCode = getGasCylinderCode(item);
      const cylinderItem = cylinderItemsByCode.get(cylinderCode);
      const cylinderPrice = Number(cylinderItem?.price || 0);
      const cylinderName = cylinderItem?.name || (cylinderCode === CYLINDER_C2_CODE ? 'Cylinder C2' : 'Cylinder C1');

      return [
        item,
        {
          id: `${item.id}::${cylinderCode}`,
          parentId: item.id,
          isLinkedDeposit: true,
          segment: 'gas',
          category: 'gas',
          categoryLabel: cylinderItem?.categoryLabel || item.categoryLabel,
          colorHex: cylinderItem?.colorHex || item.colorHex,
          productCode: cylinderCode,
          name: cylinderName,
          price: cylinderPrice,
          qty: item.qty,
          lineTotal: cylinderPrice * item.qty,
          isCatalogueVisible: false,
          exchangeNote: 'Metal Bottle is added because no exchange bottle has been selected. You can get 50% of the deposit refunded when returning the bottle with a receipt.',
        },
      ];
    });
  }, [cart, sourceProductsByCode]);

  const itemCount = useMemo(() => cartDisplayItems.reduce((sum, item) => sum + item.qty, 0), [cartDisplayItems]);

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

  const updateExchangeChoice = (itemId, updates) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) {
          return item;
        }

        return {
          ...item,
          exchangeChoice: updates.exchangeChoice,
          exchangeBrand: updates.exchangeBrand || '',
        };
      })
    );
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
    setActiveFilter('all');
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
          <main className={activeView === 'landing' ? '' : 'overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'}>
            <div className={activeView === 'landing' ? '' : 'p-4 md:p-6'}>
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
                <ComingSoonPage backToCatalogue={() => setActiveView('catalogue')} />
              ) : activeView === 'pool-guide' ? (
                <ComingSoonPage backToCatalogue={() => setActiveView('catalogue')} />
              ) : activeView === 'product' ? (
                <ProductDetailsPage
                  product={selectedProduct}
                  backToShop={() => setActiveView('catalogue')}
                  addToCart={addToCart}
                  linkedProducts={(selectedProduct?.linkedProductCodes || [])
                    .map((code) => sourceProductsByCode.get(code))
                    .filter(Boolean)}
                  openProduct={openProduct}
                  goToGasGuides={() => setActiveView('gas-guide')}
                  goToPoolGuides={() => setActiveView('pool-guide')}
                />
              ) : (
                <ProductGrid
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  primaryCategoryOptions={primaryCategoryOptions}
                  secondaryCategoryOptions={secondaryCategoryOptions}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  products={products}
                  isLoading={isCatalogueLoading}
                  loadError={catalogueError}
                  addToCart={addToCart}
                  openProduct={openProduct}
                />
              )}
            </div>
          </main>

          {isProductsView && (
            <CartSidebar
              cart={cartDisplayItems}
              updateQty={updateQty}
              removeFromCart={removeFromCart}
              updateExchangeChoice={updateExchangeChoice}
              isOpen={isCartDrawerOpen}
              toggleDrawer={() => setIsCartDrawerOpen(false)}
            />
          )}
        </div>

        {activeView !== 'landing' && <SiteFooter />}
      </div>

      {isProductsView && itemCount > 0 && !isCartDrawerOpen && (
        <button
          type="button"
          onClick={() => setIsCartDrawerOpen(true)}
          className="fixed bottom-5 right-4 z-[350] rounded-full bg-brand px-4 py-3 text-sm font-bold text-white shadow-lg md:hidden"
        >
          Cart ({itemCount})
        </button>
      )}

      <div
        className={`fixed bottom-4 left-1/2 z-[400] hidden -translate-x-1/2 rounded-full bg-ink px-5 py-2 text-sm text-white shadow-lg transition-transform duration-300 md:block ${toastMsg ? 'translate-y-0' : 'translate-y-20'}`}
      >
        {toastMsg}
      </div>
    </div>
  );
}

export default App;
