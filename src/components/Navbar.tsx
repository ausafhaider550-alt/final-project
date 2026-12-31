import { Menu, MessageCircle, Phone, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/lubricants';

export type PageView = 'home' | 'products' | 'gallery' | 'about' | 'contact';

interface NavbarProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  orderCount: number;
  onOpenOrder: () => void;
}

const NAV_LINKS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activePage,
  onNavigate,
  orderCount,
  onOpenOrder,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNav = (page: PageView) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const whatsappHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like to inquire about Goodyear Lubricants pricing and stock availability.`
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#071636]/98 backdrop-blur-md border-b border-white/15 pt-[env(safe-area-inset-top)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Responsive single-line text wordmark (never pushes menu off-screen) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display font-extrabold text-[17px] min-[380px]:text-[19px] sm:text-2xl tracking-wide text-white uppercase whitespace-nowrap min-w-0 truncate text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFDD00] rounded-sm"
        >
          BUKHARI TRACTORS <span className="text-[#FFDD00]">OFFICIAL</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links (desktop) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 shrink-0">
          {NAV_LINKS.map((link) => {
            const active = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav(link.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFDD00] rounded-sm ${
                  active ? 'text-[#FFDD00]' : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#FFDD00] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Order button + Always-visible mobile menu trigger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            aria-label={orderCount > 0 ? `Open online order (${orderCount} items)` : 'Open online order'}
            className="relative inline-flex items-center justify-center gap-2 h-10 sm:h-auto px-2.5 sm:px-4 sm:py-2 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold tracking-wide uppercase whitespace-nowrap shrink-0 hover:bg-[#F5C800] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDD00]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline tabular-nums">
              {orderCount > 0 ? `Order (${orderCount})` : 'Online Order'}
            </span>
            {orderCount > 0 && (
              <span className="sm:hidden font-mono text-[11px] font-bold tabular-nums leading-none">
                {orderCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/25 bg-white/10 text-white hover:bg-white/20 active:scale-[0.97] transition-all cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tap-outside backdrop & Mobile navigation panel */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#05112B]/60 backdrop-blur-[2px] z-40"
          />
          <div
            id="mobile-nav-panel"
            className="lg:hidden absolute left-0 right-0 top-full z-50 bg-[#071636] border-t border-white/15 border-b border-white/15 shadow-2xl max-h-[calc(100svh-64px)] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {NAV_LINKS.map((link) => {
                const active = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => handleNav(link.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'bg-[#0E3A8A] text-[#FFDD00]' : 'text-white/95 hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOrder();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wider hover:bg-[#F5C800] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {orderCount > 0 ? `Online Order (${orderCount})` : 'Online Order'}
                </span>
              </button>

              <div className="mt-2 pt-3 border-t border-white/10 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-white/40 text-white text-xs font-bold tracking-wide hover:bg-white/10 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {BUSINESS_INFO.displayPhone}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-white/15 border border-white/25 text-[#FFDD00] text-xs font-bold uppercase tracking-wide hover:bg-white/25 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
