import { ExternalLink, MapPin, Phone, User } from 'lucide-react';
import { BUSINESS_INFO } from '../data/lubricants';
import { getSafeExternalUrl } from '../utils/security';
import type { PageView } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#05112B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 pb-[max(3rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10">
          <div className="sm:col-span-2 md:col-span-5">
            <p className="font-display font-extrabold text-2xl tracking-wide uppercase">
              BUKHARI TRACTORS <span className="text-[#FFDD00]">OFFICIAL</span>
            </p>
            <div className="mt-4">
              <img
                src="/images/products/goodyear-lubricants-logo.png"
                alt="Goodyear Lubricants Winged Foot logo"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-4 text-sm text-white/75 max-w-md leading-relaxed">
              Local supplier of verified Goodyear Lubricants products for passenger cars,
              motorcycles, agricultural tractors, diesel fleets, gear systems, and hydraulics.
            </p>
            <p className="mt-3 text-xs text-white/85 inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#FFDD00] shrink-0" aria-hidden="true" />
              <span>
                Distributor:{' '}
                <strong className="text-white">{BUSINESS_INFO.distributorName}</strong>
              </span>
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#FFDD00]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {BUSINESS_INFO.location}
              </span>
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center gap-1.5 font-mono font-semibold hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {BUSINESS_INFO.displayPhone}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFDD00]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {(
                [
                  ['home', 'Home'],
                  ['products', 'Products Catalogue'],
                  ['gallery', 'Product Gallery'],
                  ['about', 'About Us'],
                  ['contact', 'Contact Us'],
                ] as [PageView, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-[#FFDD00] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFDD00]">
              Official References
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={getSafeExternalUrl('https://www.goodyearlubricants.me/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFDD00] transition-colors"
                >
                  Goodyear Lubricants Middle East
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={getSafeExternalUrl('https://www.goodyear.com/corporate')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFDD00] transition-colors"
                >
                  Goodyear Corporate Heritage
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={getSafeExternalUrl('https://www.goodyearlubricants.me/oems-certificates')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFDD00] transition-colors"
                >
                  API EOLCS &amp; OEM Certificates
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60 leading-relaxed">
          <p>
            Goodyear (and Winged Foot Design) are trademarks of The Goodyear Tire &amp; Rubber
            Company, used under license by Alonsa Electric Gulf FZCO for the regional product line
            documented here.
          </p>
          <div className="sm:text-right shrink-0 space-y-1">
            <p className="sm:whitespace-nowrap text-white/75">
              © {new Date().getFullYear()} {BUSINESS_INFO.name}
            </p>
            <p className="sm:whitespace-nowrap text-white/70">
              Developed by <strong className="text-[#FFDD00]">{BUSINESS_INFO.developerName}</strong>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
