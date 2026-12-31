import { ArrowRight, ExternalLink, MapPin, MessageCircle, Phone, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CatalogSection from './components/CatalogSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import Hero from './components/Hero';
import Navbar, { type PageView } from './components/Navbar';
import OrderCartDrawer from './components/OrderCartDrawer';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  GALLERY_ITEMS,
  LUBRICANT_PRODUCTS,
  VISCOSITY_SPOTLIGHTS,
  type LubricantProduct,
  type OrderItem,
  type PlacedOrder,
  type ProductCategory,
} from './data/lubricants';
import {
  clampQuantity,
  getSafeExternalUrl,
  MAX_CART_ITEMS,
  MAX_RECENT_ORDERS,
  sanitizeCartItems,
  sanitizePlacedOrders,
} from './utils/security';

const VALID_PAGES: PageView[] = ['home', 'products', 'gallery', 'about', 'contact'];
const CART_STORAGE_KEY = 'bukhari_tractors_order_cart_v1';
const ORDERS_STORAGE_KEY = 'bukhari_tractors_recent_orders_v1';

function getInitialPage(): PageView {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageView;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function loadValidated<T>(key: string, validator: (raw: unknown) => T, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw || raw.length > 200_000) return fallback;
    return validator(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(getInitialPage);
  const [catalogCategory, setCatalogCategory] = useState<'All' | ProductCategory>('All');
  const [catalogGrade, setCatalogGrade] = useState<string>('All Grades');
  const [catalogResetKey, setCatalogResetKey] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<LubricantProduct | null>(null);

  const [cart, setCart] = useState<OrderItem[]>(() =>
    loadValidated(CART_STORAGE_KEY, sanitizeCartItems, [])
  );
  const [recentOrders, setRecentOrders] = useState<PlacedOrder[]>(() =>
    loadValidated(ORDERS_STORAGE_KEY, sanitizePlacedOrders, [])
  );
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch {
      // ignore storage errors
    }
  }, [recentOrders]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const navigate = (page: PageView) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalogWithGrade = (grade: string) => {
    setCatalogCategory('All');
    setCatalogGrade(grade);
    setCatalogResetKey((k) => k + 1);
    navigate('products');
  };

  const addToOrder = (
    product: LubricantProduct,
    grade: string,
    packSize: string,
    qty: number
  ) => {
    const safeQty = clampQuantity(qty);
    const key = `${product.id}__${grade}__${packSize}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: clampQuantity(item.quantity + safeQty) } : item
        );
      }
      if (prev.length >= MAX_CART_ITEMS) {
        return prev;
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          grade,
          packSize,
          quantity: safeQty,
        },
      ];
    });
    setToast(`Added ${product.name} (${grade} · ${packSize}) to your order.`);
  };

  const updateOrderQty = (key: string, delta: number) => {
    if (!Number.isFinite(delta)) return;
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + Math.trunc(delta) } : item
        )
        .filter((item) => item.quantity > 0)
        .map((item) => ({ ...item, quantity: clampQuantity(item.quantity) }))
    );
  };

  const removeOrderItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const handlePlaceOrder = (order: PlacedOrder) => {
    setRecentOrders((prev) => [order, ...prev].slice(0, MAX_RECENT_ORDERS));
    setCart([]);
  };

  const removeRecentOrder = (orderId: string) => {
    setRecentOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  const clearRecentOrders = () => {
    setRecentOrders([]);
  };

  const orderCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const featuredProducts = LUBRICANT_PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const galleryPreview = [
    GALLERY_ITEMS.find((i) => i.id === 'gal-splendour'),
    GALLERY_ITEMS.find((i) => i.id === 'gal-traction'),
    GALLERY_ITEMS.find((i) => i.id === 'gal-shift-ultra'),
    GALLERY_ITEMS.find((i) => i.id === 'gal-automechanika-1'),
  ].filter(Boolean) as typeof GALLERY_ITEMS;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071636] overflow-x-clip">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        orderCount={orderCount}
        onOpenOrder={() => setOrderDrawerOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            {/* 1. Full-Screen Automotive Hero */}
            <Hero onNavigate={navigate} onSelectGrade={openCatalogWithGrade} />

            {/* 2. Viscosity Grades & Application Categories (20W-50, 10W-40, etc.) */}
            <section id="viscosity-guide" className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
                      Specific Viscosity Grades &amp; Services
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight">
                      Engineered for Every Engine &amp; Season
                    </h2>
                    <p className="mt-3 text-base text-[#334155] leading-relaxed">
                      Select a verified viscosity grade below to filter matching Goodyear Lubricants
                      for cars, motorcycles, tractors, heavy-duty diesel trucks, and hydraulics.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCatalogWithGrade('All Grades')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0E3A8A] hover:text-[#071636] whitespace-nowrap cursor-pointer"
                  >
                    View all {LUBRICANT_PRODUCTS.length} products
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {VISCOSITY_SPOTLIGHTS.map((item) => (
                    <button
                      key={item.grade}
                      type="button"
                      onClick={() => openCatalogWithGrade(item.filterKey)}
                      className="group text-left p-5 sm:p-6 rounded-xl bg-[#F2F6FF] border border-[#E5EDFC] hover:bg-[#071636] hover:border-[#071636] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0E3A8A]"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-3xl font-semibold text-[#0E3A8A] group-hover:text-[#FFDD00] tabular-nums transition-colors">
                          {item.grade}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-[#0E3A8A] group-hover:text-[#FFDD00] group-hover:translate-x-1 transition-all"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-[#071636] group-hover:text-white transition-colors">
                        {item.label}
                      </h3>
                      <p className="mt-2 text-sm text-[#334155] group-hover:text-white/80 leading-relaxed transition-colors">
                        {item.summary}
                      </p>
                      <p className="mt-4 pt-4 border-t border-[#D7E3FC] group-hover:border-white/15 text-xs font-medium text-[#0E3A8A] group-hover:text-[#FFDD00] transition-colors">
                        {item.featuredProduct}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. Featured Product Catalogue Showcase */}
            <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
                      Verified Regional Packaging
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight">
                      Featured Lubricants
                    </h2>
                    <p className="mt-3 text-base text-[#334155] leading-relaxed">
                      Add products directly to your online order list or click Product Details to
                      choose exact viscosity grades and pack sizes.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCatalogWithGrade('All Grades')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#071636] text-[#FFDD00] text-xs font-bold uppercase tracking-wider whitespace-nowrap hover:bg-[#0E3A8A] transition-colors cursor-pointer"
                  >
                    Explore Full Catalogue
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {featuredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetails={setSelectedProduct}
                      onAddToOrder={addToOrder}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Global Brand Heritage & Local Business Identity */}
            <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
                      Heritage &amp; Local Trust
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight [text-wrap:balance]">
                      Global Innovation. Local Supply in Basirpur.
                    </h2>
                    <p className="mt-4 text-base text-[#334155] leading-relaxed">
                      Founded in 1898, The Goodyear Tire &amp; Rubber Company brings over a century
                      of engineering heritage to automotive performance. In this region, Goodyear
                      Lubricants are marketed under license by Alonsa Electric Gulf FZCO (Est. 2005,
                      Dubai, UAE).
                    </p>
                    <p className="mt-3 text-base text-[#334155] leading-relaxed">
                      Locally, <strong>Bukhari Tractors Official</strong> serves drivers, farmers,
                      and workshops in <strong>Basirpur, District Okara, Pakistan</strong> with
                      honest oil-grade guidance across passenger, agricultural, motorcycle, diesel,
                      and hydraulic needs.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#0E3A8A] font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Distributor: {BUSINESS_INFO.distributorName}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {BUSINESS_INFO.location}
                      </span>
                      <a
                        href={BUSINESS_INFO.telHref}
                        className="inline-flex items-center gap-1.5 font-mono hover:underline tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {BUSINESS_INFO.displayPhone}
                      </a>
                      <a
                        href={getSafeExternalUrl(BUSINESS_INFO.verifiedSourceUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        goodyearlubricants.me
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => navigate('about')}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#071636] bg-white text-[#071636] text-xs font-bold uppercase tracking-wider hover:bg-[#071636] hover:text-white transition-colors cursor-pointer"
                      >
                        Read Verified History
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#071636]">
                    <img
                      src="/images/gallery/automechanika-1.jpg"
                      alt="Goodyear Lubricants official exhibition pavilion at Automechanika 2022 Dubai"
                      referrerPolicy="no-referrer"
                      className="w-full h-full min-h-[300px] object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Gallery Preview Strip */}
            <section className="py-16 sm:py-20 bg-[#F2F6FF]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
                      Visual Archive
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071636] uppercase tracking-tight">
                      Product &amp; Brand Gallery
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('gallery')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0E3A8A] hover:text-[#071636] whitespace-nowrap cursor-pointer"
                  >
                    Open full gallery ({GALLERY_ITEMS.length} photos)
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                  {galleryPreview.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate('gallery')}
                      className="group relative aspect-square rounded-xl overflow-hidden bg-white border border-[#E2E8F0] text-left cursor-pointer hover:border-[#0E3A8A]/50 transition-all"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3.5 bg-gradient-to-t from-[#05112B]/90 via-[#05112B]/55 to-transparent text-white">
                        <p className="font-mono text-[10px] sm:text-[11px] text-[#FFDD00] tabular-nums truncate">
                          {item.gradeNote}
                        </p>
                        <p className="font-display text-sm sm:text-lg font-bold leading-tight truncate">
                          {item.title}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Final Call to Action */}
            <section className="py-16 sm:py-20 bg-gradient-to-r from-[#05112B] via-[#071636] to-[#0E3A8A] text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold tracking-widest uppercase text-[#FFDD00]">
                    Basirpur, District Okara · {BUSINESS_INFO.displayPhone}
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight [text-wrap:balance]">
                    Ready to Order Online or Confirm Your Grade?
                  </h2>
                  <p className="mt-3 text-base text-white/80 leading-relaxed">
                    Order online with instant WhatsApp confirmation to{' '}
                    <span className="font-mono text-[#FFDD00] font-semibold">
                      {BUSINESS_INFO.displayPhone}
                    </span>{' '}
                    across 20W-50, 10W-40, 15W-40, 5W-30, UTTO/STOU tractor oils, gear oils, and
                    hydraulic fluids.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setOrderDrawerOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wider whitespace-nowrap hover:bg-[#F5C800] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    Online Order {orderCount > 0 ? `(${orderCount})` : ''}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like pricing and availability for Goodyear Lubricants.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md border border-white/60 text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap hover:bg-white hover:text-[#071636] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp {BUSINESS_INFO.displayPhone}
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'products' && (
          <CatalogSection
            key={`${catalogCategory}-${catalogGrade}-${catalogResetKey}`}
            initialCategory={catalogCategory}
            initialGrade={catalogGrade}
            onOpenDetails={setSelectedProduct}
            onAddToOrder={addToOrder}
          />
        )}

        {activePage === 'gallery' && <GallerySection />}

        {activePage === 'about' && <AboutSection onNavigate={navigate} />}

        {activePage === 'contact' && <ContactSection />}
      </main>

      <Footer onNavigate={navigate} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToOrder={addToOrder}
      />

      <OrderCartDrawer
        open={orderDrawerOpen}
        onClose={() => setOrderDrawerOpen(false)}
        items={cart}
        recentOrders={recentOrders}
        onUpdateQty={updateOrderQty}
        onRemoveItem={removeOrderItem}
        onClearCart={clearCart}
        onPlaceOrder={handlePlaceOrder}
        onRemoveRecentOrder={removeRecentOrder}
        onClearRecentOrders={clearRecentOrders}
        onBrowseProducts={() => openCatalogWithGrade('All Grades')}
      />

      {/* Subtle Add-to-Order Confirmation Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 sm:left-auto sm:right-5 z-[90] sm:max-w-sm bg-[#071636] text-white border border-[#FFDD00]/60 rounded-lg shadow-2xl px-4 py-3 flex items-center justify-between gap-2.5"
        >
          <p className="text-xs font-medium leading-snug min-w-0">{toast}</p>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setOrderDrawerOpen(true);
              }}
              className="px-3 py-1.5 rounded bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase whitespace-nowrap hover:bg-[#F5C800] cursor-pointer"
            >
              View
            </button>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
