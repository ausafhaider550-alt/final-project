import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/lubricants';
import { getSafeExternalUrl } from '../utils/security';

export default function GallerySection() {
  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const items = useMemo(
    () =>
      category === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, goPrev, goNext]);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
            Authentic Visual Archive
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight">
            Product & Brand Gallery
          </h1>
          <p className="mt-3 text-base text-[#334155] leading-relaxed">
            Original Goodyear Lubricants regional packaging photography and official exhibition
            visuals saved locally from verified Alonsa Electric Gulf FZCO sources — organized by
            product category with click-to-zoom lightbox viewing.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-8 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-4 sm:pb-6 border-b border-[#E2E8F0]">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#071636] text-[#FFDD00]'
                    : 'bg-[#F2F6FF] text-[#071636] hover:bg-[#E5EDFC]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid Gallery */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative flex flex-col bg-[#F2F6FF] border border-[#E2E8F0] rounded-xl overflow-hidden text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E3A8A]/50 hover:shadow-[0_18px_40px_-20px_rgba(7,22,54,0.35)] focus-visible:outline-2 focus-visible:outline-[#0E3A8A]"
            >
              <div className="relative w-full aspect-square overflow-hidden bg-[#071636]/5">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#071636]/0 group-hover:bg-[#071636]/35 transition-colors duration-200 flex items-center justify-center"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wide">
                    <ZoomIn className="w-4 h-4" />
                    Zoom
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white flex-1">
                <div className="flex items-center gap-2 text-xs text-[#0E3A8A] font-medium">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                  <span className="font-mono text-[#334155] tabular-nums">{item.gradeNote}</span>
                </div>
                <h2 className="mt-1.5 font-display text-xl font-bold text-[#071636] leading-tight">
                  {item.title}
                </h2>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-[80] bg-[#05112B]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (delta > 50) goPrev();
              else if (delta < -50) goNext();
            }}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-20 inline-flex items-center justify-center w-11 h-11 rounded-md bg-white/10 text-white hover:bg-[#FFDD00] hover:text-[#071636] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous image"
              className="hidden sm:inline-flex fixed left-6 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-11 h-11 rounded-md bg-white/10 text-white hover:bg-[#FFDD00] hover:text-[#071636] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next image"
              className="hidden sm:inline-flex fixed right-6 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-11 h-11 rounded-md bg-white/10 text-white hover:bg-[#FFDD00] hover:text-[#071636] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-4xl w-full flex flex-col items-center max-h-[92svh] overflow-y-auto pt-12 sm:pt-0 pb-[env(safe-area-inset-bottom)]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[54svh] sm:max-h-[70svh] w-auto max-w-full rounded-lg object-contain bg-[#071636] border border-white/15 shadow-2xl"
              />
              <div className="mt-4 w-full max-w-2xl text-center text-white px-2">
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#FFDD00] font-medium">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeItem.gradeNote}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-white/75">
                    {activeIndex + 1} / {items.length}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/80">{activeItem.caption}</p>
                <a
                  href={getSafeExternalUrl(activeItem.sourceUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFDD00] hover:underline"
                >
                  View official source
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {/* Mobile Prev/Next bar so controls never overlap the photo */}
                <div className="mt-5 flex sm:hidden items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-white/10 text-white text-xs font-bold uppercase tracking-wide active:bg-[#FFDD00] active:text-[#071636] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-white/10 text-white text-xs font-bold uppercase tracking-wide active:bg-[#FFDD00] active:text-[#071636] cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
