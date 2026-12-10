import { ArrowUpDown, Check, Sparkles, Tag, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CategoryStrip } from './components/CategoryStrip';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationModal } from './components/LocationModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ProductSkeletonGrid } from './components/ProductSkeleton';
import { CustomerBenefits, PromoBanners } from './components/PromoAndBenefits';
import { ProfileModal } from './components/ProfileModal';
import { PRODUCTS } from './data/products';
import {
  CartItem,
  CollectionFilter,
  DeliveryLocation,
  GroceryCategory,
  OrderConfirmation,
  Product,
  SortOption,
  UserProfile,
} from './types/shop';
import {
  getDiscountPercent,
  loadCartFromStorage,
  loadLocationFromStorage,
  loadOrdersFromStorage,
  loadProfileFromStorage,
  saveCartToStorage,
  saveLocationToStorage,
  saveOrderToStorage,
  saveProfileToStorage,
} from './utils/storage';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<GroceryCategory>('All');
  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [isCatalogLoading, setIsCatalogLoading] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => loadCartFromStorage());
  const [location, setLocation] = useState<DeliveryLocation>(() => loadLocationFromStorage());
  const [profile, setProfile] = useState<UserProfile>(() => loadProfileFromStorage());
  const [orders, setOrders] = useState<OrderConfirmation[]>(() => loadOrdersFromStorage());

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  useEffect(() => {
    saveLocationToStorage(location);
  }, [location]);

  useEffect(() => {
    saveProfileToStorage(profile);
  }, [profile]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const triggerBriefSkeleton = () => {
    setIsCatalogLoading(true);
    window.setTimeout(() => {
      setIsCatalogLoading(false);
    }, 180);
  };

  const handleSelectCategory = (cat: GroceryCategory) => {
    setSelectedCategory(cat);
    triggerBriefSkeleton();
  };

  const handleSelectCollection = (col: CollectionFilter) => {
    setCollectionFilter(col);
    triggerBriefSkeleton();
  };

  const cartQtyMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of cart) {
      map.set(item.productId, item.quantity);
    }
    return map;
  }, [cart]);

  const { cartCount, cartSubtotal } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const item of cart) {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      if (prod) {
        count += item.quantity;
        subtotal += prod.price * item.quantity;
      }
    }
    return { cartCount: count, cartSubtotal: subtotal };
  }, [cart]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesCollection =
        collectionFilter === 'all' ||
        (collectionFilter === 'bestsellers' && product.isBestseller) ||
        (collectionFilter === 'trending' && product.isTrending) ||
        (collectionFilter === 'recommended' && product.isRecommended);
      const matchesQuery =
        q === '' ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesCollection && matchesQuery;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount-desc') {
      sorted.sort(
        (a, b) =>
          getDiscountPercent(b.originalPrice, b.price) -
          getDiscountPercent(a.originalPrice, a.price)
      );
    }
    return sorted;
  }, [selectedCategory, collectionFilter, searchQuery, sortBy]);

  const bestDeals = useMemo(
    () => PRODUCTS.filter((p) => p.isBestDeal).slice(0, 4),
    []
  );

  const popularProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isBestseller || p.isTrending).slice(0, 4),
    []
  );

  const dailyEssentials = useMemo(
    () => PRODUCTS.filter((p) => p.isDailyEssential).slice(0, 4),
    []
  );

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.productId === product.id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: Math.min(product.maxStock, updated[idx].quantity + qty),
        };
        return updated;
      }
      return [...prev, { productId: product.id, quantity: Math.min(product.maxStock, qty) }];
    });
    setToastMessage(`Added ${product.name} to cart`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: Math.min(prod.maxStock, nextQty) };
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOrderConfirmed = (order: OrderConfirmation) => {
    setOrders(saveOrderToStorage(order));
    setCart([]);
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setCollectionFilter('all');
    setSearchQuery('');
    setSortBy('relevance');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F3] text-[#242424]">
      <Navbar
        location={location}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenLocationModal={() => setIsLocationOpen(true)}
        onOpenProfileModal={() => setIsProfileOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        profile={profile}
      />

      <main className="flex-1">
        <Hero
          etaMinutes={location.etaMinutes}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onShopNow={() => scrollToElement('catalog')}
          onViewBestDeals={() => scrollToElement('best-deals')}
        />

        <CategoryStrip
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Best Deals Strip */}
        <section id="best-deals" className="py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#F9D949] text-[#174C32] flex items-center justify-center">
                  <Tag className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#242424]">
                    Best Deals Today
                  </h2>
                  <p className="text-xs sm:text-sm text-[#525252]">
                    Instant price drops on everyday favorites
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSortBy('discount-desc');
                  setSelectedCategory('All');
                  setCollectionFilter('all');
                  scrollToElement('catalog');
                }}
                className="text-xs sm:text-sm font-bold text-[#174C32] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                See All Deals
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {bestDeals.map((product) => (
                <ProductCard
                  key={`deal-${product.id}`}
                  product={product}
                  quantityInCart={cartQtyMap.get(product.id) ?? 0}
                  onAdd={(p) => handleAddToCart(p, 1)}
                  onUpdateQuantity={handleUpdateQuantity}
                  onInspect={setPreviewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Main Interactive Grocery Catalog */}
        <section id="catalog" className="py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Catalog Toolbar */}
            <div className="bg-white border border-[#E4E6DD] rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#242424]">
                    {selectedCategory === 'All' ? 'Fresh Grocery Catalog' : selectedCategory}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#525252] tabular-nums">
                    Showing {filteredProducts.length} of {PRODUCTS.length} items · Express{' '}
                    {location.etaMinutes}-min dispatch
                  </p>
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <ArrowUpDown
                      className="w-4 h-4 text-[#525252] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sort grocery products"
                      className="pl-9 pr-8 py-2.5 text-sm font-semibold bg-[#F7F8F3] border border-[#E4E6DD] rounded-xl text-[#242424] focus:outline-none focus:ring-2 focus:ring-[#174C32] cursor-pointer appearance-none"
                    >
                      <option value="relevance">Sort: Relevance</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="discount-desc">Highest Discount</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Collection Filter Tabs (All, Bestsellers, Trending, Recommended) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F0F1EB]">
                <div
                  role="tablist"
                  aria-label="Filter by product collection"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      { id: 'all', label: 'All Products' },
                      { id: 'bestsellers', label: 'Bestsellers' },
                      { id: 'trending', label: 'Trending' },
                      { id: 'recommended', label: 'Recommended' },
                    ] as Array<{ id: CollectionFilter; label: string }>
                  ).map((tab) => {
                    const active = collectionFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectCollection(tab.id)}
                        className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#174C32] text-white'
                            : 'bg-[#F7F8F3] text-[#525252] hover:text-[#242424]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {(selectedCategory !== 'All' ||
                  collectionFilter !== 'all' ||
                  searchQuery.trim() !== '') && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-xs font-bold text-[#174C32] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>

            {/* Product Grid or Skeletons or Empty State */}
            {isCatalogLoading ? (
              <ProductSkeletonGrid count={8} />
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantityInCart={cartQtyMap.get(product.id) ?? 0}
                    onAdd={(p) => handleAddToCart(p, 1)}
                    onUpdateQuantity={handleUpdateQuantity}
                    onInspect={setPreviewProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#E4E6DD] rounded-2xl py-14 px-6 text-center space-y-3">
                <p className="font-display text-lg font-bold text-[#242424]">
                  No groceries match your search or filter
                </p>
                <p className="text-sm text-[#525252] max-w-md mx-auto">
                  Try another search keyword or reset the aisle and collection filters to browse
                  everything in stock.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="qk-btn-primary px-5 py-2.5 text-sm"
                >
                  Show All Groceries
                </button>
              </div>
            )}
          </div>
        </section>

        <PromoBanners onSelectCategory={handleSelectCategory} />

        {/* Popular Products */}
        <section className="py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-[#EEF5EF] text-[#174C32] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#242424]">
                  Popular Products
                </h2>
                <p className="text-xs sm:text-sm text-[#525252]">
                  Most reordered items in {location.label}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {popularProducts.map((product) => (
                <ProductCard
                  key={`popular-${product.id}`}
                  product={product}
                  quantityInCart={cartQtyMap.get(product.id) ?? 0}
                  onAdd={(p) => handleAddToCart(p, 1)}
                  onUpdateQuantity={handleUpdateQuantity}
                  onInspect={setPreviewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Daily Essentials */}
        <section className="py-6 sm:py-8 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-[#F9D949] text-[#174C32] flex items-center justify-center">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#242424]">
                  Daily Essentials
                </h2>
                <p className="text-xs sm:text-sm text-[#525252]">
                  Fresh kitchen &amp; home staples stocked round the clock
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {dailyEssentials.map((product) => (
                <ProductCard
                  key={`essential-${product.id}`}
                  product={product}
                  quantityInCart={cartQtyMap.get(product.id) ?? 0}
                  onAdd={(p) => handleAddToCart(p, 1)}
                  onUpdateQuantity={handleUpdateQuantity}
                  onInspect={setPreviewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        <CustomerBenefits />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      <MobileBottomNav
        cartCount={cartCount}
        onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onGoCategories={() => scrollToElement('categories')}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductModal
        product={previewProduct}
        quantityInCart={previewProduct ? cartQtyMap.get(previewProduct.id) ?? 0 : 0}
        onClose={() => setPreviewProduct(null)}
        onAdd={(prod, qty) => handleAddToCart(prod, qty)}
        onUpdateQuantity={handleUpdateQuantity}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        location={location}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        location={location}
        profile={profile}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <LocationModal
        isOpen={isLocationOpen}
        currentLocation={location}
        onClose={() => setIsLocationOpen(false)}
        onSelectLocation={setLocation}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        profile={profile}
        orders={orders}
        onClose={() => setIsProfileOpen(false)}
        onSaveProfile={setProfile}
      />

      {/* Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 md:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3 px-4 py-3 bg-[#174C32] text-white text-xs sm:text-sm rounded-xl shadow-lg border border-white/15"
        >
          <Check className="w-4 h-4 text-[#F9D949] shrink-0" aria-hidden="true" />
          <span className="font-semibold truncate max-w-[200px] sm:max-w-xs">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="font-extrabold text-[#F9D949] hover:underline whitespace-nowrap cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
