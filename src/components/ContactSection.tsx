import { CheckCircle2, Clock, MapPin, MessageCircle, Phone, Send, User } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/lubricants';
import { isValidPhone, sanitizePhone, sanitizeText } from '../utils/security';

const GRADE_OPTIONS = [
  '20W-50 (Car / Motorcycle / Diesel)',
  '10W-40 (Car / 4T Bike / Tractor STOU)',
  '15W-40 (Heavy-Duty Diesel / Tractor)',
  '5W-30 / 5W-40 (Full Synthetic Car)',
  '10W-30 (Tractor UTTO / Light Duty)',
  '80W-90 / 85W-140 (Gear Oil GL-4 / GL-5)',
  'ISO VG 32 / 46 / 68 (Hydraulic Oil)',
  'Brake Fluid / Coolant / Grease',
  'General Pricing & Availability',
];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [oilGrade, setOilGrade] = useState(GRADE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(name, 100);
    const cleanPhone = sanitizePhone(phone);
    if (!cleanName || cleanName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setError('Please enter a valid phone or WhatsApp number (7–15 digits).');
      return;
    }
    setName(cleanName);
    setPhone(cleanPhone);
    setVehicle(sanitizeText(vehicle, 120));
    setMessage(sanitizeText(message, 600));
    setError('');
    setSubmitted(true);
  };

  const compiledMessage = `Assalam-o-Alaikum ${BUSINESS_INFO.name},\nName: ${sanitizeText(name, 100) || 'Customer'}\nPhone: ${sanitizePhone(phone) || 'Not provided'}\nVehicle/Machine: ${sanitizeText(vehicle, 120) || 'Not specified'}\nOil Grade: ${oilGrade}\nMessage: ${sanitizeText(message, 600) || 'Please share price and availability.'}`;

  const whatsappDirect = buildWhatsAppUrl(compiledMessage);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight">
            Contact Bukhari Tractors Official
          </h1>
          <p className="mt-3 text-base text-[#334155] leading-relaxed">
            Call or WhatsApp{' '}
            <a
              href={BUSINESS_INFO.telHref}
              className="font-mono font-bold text-[#0E3A8A] hover:underline tabular-nums"
            >
              {BUSINESS_INFO.displayPhone}
            </a>{' '}
            for current PKR pricing, online orders, tractor/farm bulk drums, or help choosing the
            right Goodyear Lubricants viscosity grade.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Business Info Card */}
          <div className="lg:col-span-5 bg-[#071636] text-white rounded-xl p-5 sm:p-8 space-y-6 sm:space-y-7">
            <div>
              <img
                src="/images/products/goodyear-lubricants-logo.png"
                alt="Goodyear Lubricants official logo"
                className="h-9 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight">
                {BUSINESS_INFO.name}
              </h2>
              <p className="mt-1 text-sm text-[#FFDD00] font-medium">
                Local Supplier — Goodyear Lubricants Range
              </p>
            </div>

            <div className="space-y-4 text-sm border-t border-white/15 pt-6">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-[#FFDD00] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-white">Distributor</p>
                  <p className="text-[#FFDD00] font-semibold">{BUSINESS_INFO.distributorName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#FFDD00] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="font-mono text-lg font-bold text-[#FFDD00] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.displayPhone}
                  </a>
                  <p className="text-xs text-white/70 font-mono tabular-nums">
                    {BUSINESS_INFO.intlPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FFDD00] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-white">Location</p>
                  <p className="text-white/80">{BUSINESS_INFO.location}</p>
                  <p className="text-white/65">{BUSINESS_INFO.cityRegion}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#FFDD00] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Customer Support</p>
                  <p className="text-white/80">
                    Online orders, price quotes, grade selection help, and retail or agricultural
                    farm supply.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-white/65 border-t border-white/10 pt-4">
              Developed by <strong className="text-white">{BUSINESS_INFO.developerName}</strong>
            </p>

            <div className="pt-2 space-y-2.5">
              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like pricing and availability for Goodyear Lubricants in Basirpur.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wider hover:bg-[#F5C800] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp {BUSINESS_INFO.displayPhone}
              </a>
              <a
                href={BUSINESS_INFO.telHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/40 text-white text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#071636] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call {BUSINESS_INFO.displayPhone}
              </a>
            </div>
          </div>

          {/* Right: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  className="w-12 h-12 text-[#0E3A8A] mx-auto"
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-display text-3xl font-bold text-[#071636] uppercase">
                  Inquiry Ready to Send
                </h2>
                <p className="mt-2 max-w-md mx-auto text-sm text-[#334155] leading-relaxed">
                  Thank you, <strong>{name}</strong>. Your inquiry for{' '}
                  <strong>{oilGrade}</strong> has been prepared. Click below to send it directly on
                  WhatsApp.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wider hover:bg-[#F5C800] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setVehicle('');
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-md border border-[#CBD5E1] text-[#071636] text-xs font-bold uppercase tracking-wider hover:bg-[#F2F6FF] transition-colors cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071636] uppercase">
                  Request Price &amp; Stock Inquiry
                </h2>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-md bg-[#FFF8CC] border border-[#E5C200] text-sm font-medium text-[#071636]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#071636] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Muhammad Ali"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#071636] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      maxLength={22}
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 03XX-XXXXXXX"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-vehicle"
                      className="block text-xs font-semibold text-[#071636] mb-1.5"
                    >
                      Vehicle / Tractor / Machine
                    </label>
                    <input
                      id="contact-vehicle"
                      type="text"
                      maxLength={120}
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="e.g. Massey Ferguson, Corolla, 70cc/125cc"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-grade"
                      className="block text-xs font-semibold text-[#071636] mb-1.5"
                    >
                      Preferred Oil Grade
                    </label>
                    <select
                      id="contact-grade"
                      value={oilGrade}
                      onChange={(e) => setOilGrade(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#CBD5E1] bg-white text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                    >
                      {GRADE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#071636] mb-1.5"
                  >
                    Quantity &amp; Inquiry Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={600}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention pack size (1L, 4L, 5L, 20L, drum) or any specific product name such as Splendour 20W-50, Cruizer 10W-40, or Traction UTTO..."
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-md bg-[#071636] text-[#FFDD00] text-sm font-bold uppercase tracking-wider hover:bg-[#0E3A8A] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Prepare Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
