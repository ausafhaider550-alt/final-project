import { ArrowRight, Code2, ExternalLink, Info, MapPin, ShieldCheck, User } from 'lucide-react';
import { BUSINESS_INFO, OFFICIAL_REFERENCES } from '../data/lubricants';
import { getSafeExternalUrl } from '../utils/security';
import type { PageView } from './Navbar';

interface AboutSectionProps {
  onNavigate: (page: PageView) => void;
}

export default function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <div className="bg-white">
      {/* Page Banner */}
      <section className="bg-gradient-to-br from-[#05112B] via-[#071636] to-[#0E3A8A] text-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-widest uppercase text-[#FFDD00]">
            Verified Brand Heritage & Local Business Profile
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight [text-wrap:balance]">
            About Goodyear Lubricants &amp; Bukhari Tractors Official
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-white/85 leading-relaxed">
            Below, we clearly separate the verified international heritage of Goodyear Lubricants
            from the local business profile of Bukhari Tractors Official in Basirpur, District
            Okara, Pakistan.
          </p>
        </div>
      </section>

      {/* SECTION A: ABOUT GOODYEAR LUBRICANTS */}
      <section className="py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
                Section A · International Product Brand
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight">
                About Goodyear Lubricants
              </h2>

              <div className="mt-6 space-y-5 text-base text-[#334155] leading-relaxed">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#071636]">
                    Verified Brand Heritage
                  </h3>
                  <p className="mt-2">
                    Founded in <strong>1898</strong> in Akron, Ohio, USA,{' '}
                    <strong>The Goodyear Tire &amp; Rubber Company</strong> is one of the world’s
                    largest tire companies. According to official corporate statements published on{' '}
                    <a
                      href="https://www.goodyearlubricants.me/about"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0E3A8A] hover:underline"
                    >
                      goodyearlubricants.me
                    </a>{' '}
                    and{' '}
                    <a
                      href="https://www.goodyear.com/corporate"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0E3A8A] hover:underline"
                    >
                      goodyear.com/corporate
                    </a>
                    , Goodyear employs approximately <strong>62,000 people</strong> and manufactures
                    products across <strong>46 facilities in 21 countries</strong>, supported by two
                    global Innovation Centers in <strong>Akron, Ohio</strong> and{' '}
                    <strong>Colmar-Berg, Luxembourg</strong>.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#071636]">
                    Lubricant Licensing &amp; Regional Distribution
                  </h3>
                  <p className="mt-2">
                    Goodyear-branded lubricants are marketed and distributed internationally under
                    official trademark license agreements. For the Middle East, Africa, and South
                    Asia regional network — covering packaging designed in blue containers with the
                    Winged Foot emblem — the official licensed partner is{' '}
                    <strong>Alonsa Electric Gulf FZCO</strong> (part of Al Tara Group), established
                    in <strong>2005</strong> and headquartered in the{' '}
                    <strong>Jebel Ali Free Zone, Dubai, UAE</strong>.
                  </p>
                  <p className="mt-3">
                    The Goodyear (and Winged Foot Design) trademarks are licensed by The Goodyear
                    Tire &amp; Rubber Company and used under license by Alonsa Electric Gulf FZCO
                    for this regional lubricant range, which also documents API EOLCS licensing
                    information via its official OEMs &amp; Certificates section.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#071636]">
                    Lubricant Technology &amp; Core Categories
                  </h3>
                  <p className="mt-2">
                    The verified product range spans fully synthetic (API SP / API SN),
                    semi-synthetic, and mineral formulations across passenger car motor oils
                    (Groove, Cruizer Plus, Cruizer, Splendour), 4-stroke motorcycle oils (Fuerza 4T,
                    Victor 4T, Victor S 4T), agricultural tractor fluids (Traction UTTO, STOU, FD-1,
                    TDTO-4), heavy-duty commercial diesel oils (Acer CK-4, Vigor CI-4, Sierra CH-4,
                    Dominor CF-4, Terrain CF), gear oils (Shift Ultra GL-5, Shift Premium GL-4,
                    Helica), transmission fluids (Adaptive DEX III H, Protium CVT), anti-wear
                    hydraulic oils (Tread ISO VG 32/46/68), brake fluids (Aspect DOT 4), engine
                    coolants (Polar Antifreeze 50%), and extreme-pressure lithium greases (Avalon
                    EP).
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F2F6FF]">
                <img
                  src="/images/gallery/automechanika-1.jpg"
                  alt="Goodyear Lubricants exhibition stand at Automechanika 2022 in Dubai"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4 bg-white">
                  <p className="text-xs font-semibold text-[#0E3A8A]">
                    Official Regional Exhibition · Automechanika 2022
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Authentic Alonsa Electric Gulf FZCO display showing Goodyear Lubricants blue
                    containers and bulk drums.
                  </p>
                </div>
              </div>

              {/* Key Verified Facts Table */}
              <div className="p-6 rounded-xl bg-[#F2F6FF] border border-[#E5EDFC]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0E3A8A]">
                  Verified Global Snapshot
                </p>
                <dl className="mt-4 divide-y divide-[#D7E3FC] text-sm">
                  <div className="py-2.5 flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4">
                    <dt className="text-[#475569]">Parent Company Founded</dt>
                    <dd className="font-mono font-semibold text-[#071636] tabular-nums">1898</dd>
                  </div>
                  <div className="py-2.5 flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4">
                    <dt className="text-[#475569]">Global Manufacturing</dt>
                    <dd className="font-mono font-semibold text-[#071636] min-[380px]:text-right tabular-nums">
                      46 facilities / 21 countries
                    </dd>
                  </div>
                  <div className="py-2.5 flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4">
                    <dt className="text-[#475569]">Approximate Workforce</dt>
                    <dd className="font-mono font-semibold text-[#071636] min-[380px]:text-right tabular-nums">~62,000</dd>
                  </div>
                  <div className="py-2.5 flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4">
                    <dt className="text-[#475569]">Innovation Centers</dt>
                    <dd className="font-semibold text-[#071636] min-[380px]:text-right">
                      Akron (USA) &amp; Colmar-Berg (LU)
                    </dd>
                  </div>
                  <div className="py-2.5 flex flex-col min-[380px]:flex-row min-[380px]:justify-between gap-1 min-[380px]:gap-4">
                    <dt className="text-[#475569]">Regional Licensee</dt>
                    <dd className="font-semibold text-[#071636] min-[380px]:text-right">
                      Alonsa Electric Gulf FZCO (Est. 2005)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Transparent Source Verification Notice */}
          <div className="mt-10 p-5 sm:p-6 rounded-xl bg-[#FFF8CC]/70 border border-[#F5C800]/70 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#071636] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-[#071636] leading-relaxed min-w-0">
              <p className="font-bold">Transparent Source Accessibility Note</p>
              <p className="mt-1 text-[#1E293B]">
                When checked during preparation of this website,{' '}
                <span className="font-mono text-xs break-all sm:break-normal">
                  {BUSINESS_INFO.pakistanDomainChecked}
                </span>{' '}
                returned an HTTP 502 Bad Gateway response and was inaccessible. All product names,
                codes, viscosity grades, descriptions, and blue-bottle product images presented on
                this site were therefore sourced directly from the accessible official regional
                licensee platform{' '}
                <a
                  href={BUSINESS_INFO.verifiedSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0E3A8A] underline"
                >
                  goodyearlubricants.me
                </a>{' '}
                (Alonsa Electric Gulf FZCO), which covers Middle East, Africa, and South Asia
                markets including Pakistan. No Indian Goodyear packaging was used.
              </p>
            </div>
          </div>

          {/* Official References */}
          <div className="mt-10">
            <h3 className="font-display text-2xl font-bold text-[#071636] uppercase">
              Official References &amp; Links
            </h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {OFFICIAL_REFERENCES.map((ref) => (
                <a
                  key={ref.url}
                  href={getSafeExternalUrl(ref.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-lg border border-[#E2E8F0] hover:border-[#0E3A8A] hover:bg-[#F2F6FF] transition-colors flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#071636] group-hover:text-[#0E3A8A]">
                      {ref.label}
                    </p>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">{ref.detail}</p>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#0E3A8A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: ABOUT BUKHARI TRACTORS OFFICIAL */}
      <section className="py-16 sm:py-20 bg-[#F2F6FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
              Section B · Local Business Profile
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight">
              About Bukhari Tractors Official
            </h2>
            <p className="mt-4 text-base text-[#334155] leading-relaxed">
              <strong>Bukhari Tractors Official</strong> is a local automotive and agricultural
              lubricant supplier serving customers in <strong>Basirpur, District Okara, Pakistan</strong>.
              Distinct from the global Goodyear brand and its regional licensee listed above, our
              focus is straightforward local availability, honest guidance on oil grades, and
              dependable customer service for everyday motorists, farmers, workshops, and fleet
              owners.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#071636]">
              <div className="inline-flex items-center gap-2">
                <User className="w-4 h-4 text-[#0E3A8A] shrink-0" aria-hidden="true" />
                <span>
                  Distributor:{' '}
                  <strong className="text-[#0E3A8A]">{BUSINESS_INFO.distributorName}</strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#0E3A8A] shrink-0" aria-hidden="true" />
                <span>
                  Developer:{' '}
                  <strong className="text-[#071636]">{BUSINESS_INFO.developerName}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white border border-[#E2E8F0]">
              <MapPin className="w-6 h-6 text-[#0E3A8A]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#071636]">
                Serving Basirpur &amp; Okara
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Focused on supplying Goodyear Lubricants locally in Basirpur, District Okara,
                Punjab — supporting agricultural tractors, passenger cars, motorcycles, diesel
                trucks, and stationary engines.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#E2E8F0]">
              <ShieldCheck className="w-6 h-6 text-[#0E3A8A]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#071636]">
                Our Mission
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                To help customers select the right viscosity grade — whether 20W-50, 10W-40, 15W-40,
                5W-30, UTTO/STOU tractor oil, gear oil, or hydraulic fluid — with clear product
                information and transparent pricing on inquiry.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#E2E8F0]">
              <ArrowRight className="w-6 h-6 text-[#0E3A8A]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#071636]">
                Our Vision
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                To build lasting trust across the Basirpur and District Okara community through
                consistent product quality, respectful service, and accurate technical knowledge
                without exaggerated claims.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-xl bg-[#071636] text-white">
            <div>
              <p className="font-display text-2xl font-bold uppercase tracking-tight">
                Need Pricing or Stock Details in Basirpur?
              </p>
              <p className="mt-1 text-sm text-white/80">
                Call or WhatsApp Bukhari Tractors Official at{' '}
                <a
                  href={BUSINESS_INFO.telHref}
                  className="font-mono font-bold text-[#FFDD00] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.displayPhone}
                </a>{' '}
                to confirm current PKR pricing, pack sizes, and oil grade suitability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wider whitespace-nowrap hover:bg-[#F5C800] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
