import {
  Check,
  ExternalLink,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  getPackSizeOptions,
  type LubricantProduct,
} from '../data/lubricants';
import { clampQuantity, getSafeExternalUrl, MAX_ORDER_QTY } from '../utils/security';

interface ProductDetailModalProps {
  product: LubricantProduct | null;
  onClose: () => void;
  onAddToOrder: (product: LubricantProduct, grade: string, packSize: string, qty: number) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToOrder,
}: ProductDetailModalProps) {
  const [selectedGrade, setSelectedGrade] = useState<string>('');
  const [selectedPack, setSelectedPack] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedGrade(product.variants[0]?.grade ?? product.primaryGrade);
      setSelectedPack(getPackSizeOptions(product)[0]);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const packOptions = getPackSizeOptions(product);
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I need pricing and stock availability for ${product.name} (${selectedGrade || product.primaryGrade}, ${selectedPack}, Qty: ${quantity}).`
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-6 bg-[#05112B]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex justify-end p-2.5 sm:p-3 pointer-events-none">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#071636] text-white shadow-md hover:bg-[#0E3A8A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 -mt-14">
          {/* Left: Authentic Product Image */}
          <div className="lg:col-span-5 bg-[#F2F6FF] p-4 pt-16 sm:p-8 sm:pt-16 lg:pt-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-white border border-[#E2E8F0]">
              <img
                src={product.image}
                alt={product.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="mt-4 sm:mt-5 text-xs text-[#475569] leading-relaxed">
              <p className="font-semibold text-[#071636]">Verified Regional Packaging</p>
              <p className="mt-1">
                {product.packNote ??
                  'Authentic blue-container regional visual sourced from goodyearlubricants.me (Alonsa Electric Gulf FZCO).'}
              </p>
              <a
                href={getSafeExternalUrl(product.sourceUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#0E3A8A] hover:underline"
              >
                Official product page
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Technical Specifications & Online Order */}
          <div className="lg:col-span-7 p-4 sm:p-8 lg:pt-16">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0E3A8A]">
              <span>{product.category}</span>
              <span aria-hidden="true" className="text-[#94A3B8]">·</span>
              <span>{product.baseType}</span>
              <span aria-hidden="true" className="text-[#94A3B8]">·</span>
              <span className="text-[#334155]">{product.apiOrStandard}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071636] uppercase tracking-tight"
            >
              {product.name}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed">
              {product.description}
            </p>

            {/* Selectable Grade Control */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#071636] uppercase tracking-wider">
                1. Select Viscosity / Variant
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedGrade === variant.grade;
                  return (
                    <button
                      key={variant.code}
                      type="button"
                      onClick={() => setSelectedGrade(variant.grade)}
                      className={`px-3.5 py-2 rounded-md text-xs font-mono font-semibold tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#071636] text-[#FFDD00] border-[#071636]'
                          : 'bg-white text-[#071636] border-[#CBD5E1] hover:border-[#0E3A8A]'
                      }`}
                    >
                      {variant.grade}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pack Size & Quantity */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-8">
                <p className="text-xs font-semibold text-[#071636] uppercase tracking-wider mb-2">
                  2. Select Pack Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {packOptions.map((pack) => {
                    const active = selectedPack === pack;
                    return (
                      <button
                        key={pack}
                        type="button"
                        onClick={() => setSelectedPack(pack)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0E3A8A] text-white border-[#0E3A8A]'
                            : 'bg-white text-[#071636] border-[#CBD5E1] hover:border-[#0E3A8A]'
                        }`}
                      >
                        {pack}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-4">
                <p className="text-xs font-semibold text-[#071636] uppercase tracking-wider mb-2">
                  3. Quantity
                </p>
                <div className="inline-flex items-center border border-[#CBD5E1] rounded-md bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-[#071636] hover:bg-[#F2F6FF] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-11 text-center font-mono text-sm font-bold text-[#071636] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(MAX_ORDER_QTY, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-[#071636] hover:bg-[#F2F6FF] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Verified Codes Table */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#071636] uppercase tracking-wider mb-2.5">
                Verified Product Codes &amp; Grades
              </p>
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#F2F6FF] text-[#071636]">
                    <tr>
                      <th className="py-2 px-2.5 sm:py-2.5 sm:px-3 font-semibold">Code</th>
                      <th className="py-2 px-2.5 sm:py-2.5 sm:px-3 font-semibold">Grade</th>
                      <th className="py-2 px-2.5 sm:py-2.5 sm:px-3 font-semibold">Specification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {product.variants.map((v) => (
                      <tr key={v.code} className="hover:bg-[#F8FAFC]">
                        <td className="py-2 px-2.5 sm:py-2.5 sm:px-3 font-mono text-[#0E3A8A] font-medium tabular-nums whitespace-nowrap">
                          {v.code}
                        </td>
                        <td className="py-2 px-2.5 sm:py-2.5 sm:px-3 font-mono font-semibold text-[#071636] tabular-nums whitespace-nowrap">
                          {v.grade}
                        </td>
                        <td className="py-2 px-2.5 sm:py-2.5 sm:px-3 text-[#334155]">{v.spec}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recommended Applications */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#071636] uppercase tracking-wider mb-2.5">
                Typical Applications
              </p>
              <ul className="space-y-2">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#0E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToOrder(
                    product,
                    selectedGrade || product.primaryGrade,
                    selectedPack || packOptions[0],
                    quantity
                  );
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-md bg-[#FFDD00] text-[#071636] text-xs sm:text-sm font-bold uppercase tracking-wider text-center hover:bg-[#F5C800] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Add to Online Order ({quantity} × {selectedGrade || product.primaryGrade})</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#071636] text-white text-xs font-bold uppercase tracking-wide hover:bg-[#0E3A8A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  WhatsApp {BUSINESS_INFO.displayPhone}
                </a>
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#071636] text-[#071636] text-xs font-bold uppercase tracking-wide hover:bg-[#F2F6FF] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Call {BUSINESS_INFO.displayPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
