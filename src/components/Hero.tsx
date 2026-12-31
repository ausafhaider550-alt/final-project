import { ArrowRight, ChevronDown, PhoneCall } from 'lucide-react';
import { VISCOSITY_SPOTLIGHTS } from '../data/lubricants';
import type { PageView } from './Navbar';

interface HeroProps {
  onNavigate: (page: PageView) => void;
  onSelectGrade: (grade: string) => void;
}

export default function Hero({ onNavigate, onSelectGrade }: HeroProps) {
  return (
    <section className="relative min-h-[calc(100svh-64px)] lg:min-h-[calc(100vh-72px)] w-full flex flex-col justify-between overflow-hidden bg-[#071636]">
      {/* High-resolution authentic engine & tractor background photograph */}
      <img
        src="/src/assets/images/hero_engine_tractor_backdrop_1798564046236.jpg"
        alt="Modern diesel automotive engine and agricultural tractor under deep royal blue and yellow lighting"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        referrerPolicy="no-referrer"
      />

      {/* Deep royal-blue overlay with subtle Goodyear yellow gradient accents */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#05112B]/95 via-[#071636]/82 to-[#0B2559]/58"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_18%,rgba(255,221,0,0.22),transparent_48%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 sm:h-44 bg-gradient-to-t from-[#05112B] via-[#05112B]/70 to-transparent"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 flex-1 flex items-center">
        <div className="max-w-3xl w-full">
          {/* Official Business Identity & International Product Brand Lockup */}
          <div className="animate-gy-fade-up flex flex-wrap items-center gap-x-4 gap-y-2.5 mb-5 sm:mb-6">
            <img
              src="/images/products/goodyear-lubricants-logo.png"
              alt="Goodyear Lubricants official Winged Foot logo"
              className="h-8 sm:h-11 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span aria-hidden="true" className="hidden sm:inline-block h-7 w-[1px] bg-white/30" />
            <div className="text-xs sm:text-sm font-medium text-white/90 tracking-wide">
              <span>Bukhari Tractors Official</span>
              <span className="mx-2 text-[#FFDD00]" aria-hidden="true">·</span>
              <span className="text-white/75">Basirpur, District Okara, Pakistan</span>
            </div>
          </div>

          {/* Primary Display Headline */}
          <h1 className="animate-gy-fade-up-delay-1 font-display font-extrabold text-white uppercase leading-[0.98] tracking-tight text-[clamp(2.15rem,7vw,5.25rem)] [text-wrap:balance]">
            POWER YOUR ENGINE.
            <span className="block text-[#FFDD00] mt-1">PROTECT YOUR PERFORMANCE.</span>
          </h1>

          {/* Supporting copy */}
          <p className="animate-gy-fade-up-delay-2 mt-4 sm:mt-6 max-w-2xl text-sm sm:text-lg text-white/85 leading-relaxed">
            Supplying Goodyear Lubricants across Pakistan for passenger cars, motorcycles,
            agricultural tractors, commercial diesel fleets, gear systems, and hydraulics —
            backed by verified regional packaging in grades including{' '}
            <span className="font-mono text-[#FFDD00] font-semibold">20W-50</span>,{' '}
            <span className="font-mono text-[#FFDD00] font-semibold">10W-40</span>,{' '}
            <span className="font-mono text-[#FFDD00] font-semibold">15W-40</span>, and{' '}
            <span className="font-mono text-[#FFDD00] font-semibold">5W-30</span>.
          </p>

          {/* Two Premium CTA Buttons */}
          <div className="animate-gy-fade-up-delay-3 mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-md bg-[#FFDD00] text-[#071636] text-sm font-bold tracking-wider uppercase whitespace-nowrap shadow-[0_12px_30px_-10px_rgba(255,221,0,0.45)] hover:bg-[#F5C800] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDD00]"
            >
              Explore Products
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-md border border-white/60 bg-white/5 text-white text-sm font-bold tracking-wider uppercase whitespace-nowrap backdrop-blur-sm hover:bg-white hover:text-[#071636] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Quick Viscosity Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#05112B]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center overflow-x-auto no-scrollbar sm:flex-wrap gap-x-4 sm:gap-x-6 gap-y-2 pb-0.5 sm:pb-0">
            <span className="text-xs font-medium text-white/65 whitespace-nowrap shrink-0">
              Quick grade lookup:
            </span>
            {VISCOSITY_SPOTLIGHTS.slice(0, 6).map((item) => (
              <button
                key={item.grade}
                type="button"
                onClick={() => onSelectGrade(item.filterKey)}
                className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-[#FFDD00] tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1"
              >
                {item.grade}
              </button>
            ))}
          </div>

          <a
            href="#viscosity-guide"
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-[#FFDD00] hover:text-white transition-colors whitespace-nowrap"
          >
            Scroll to range
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
