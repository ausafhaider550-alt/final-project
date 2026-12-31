import { ArrowUpRight, Droplets, MessageCircle, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  getPackSizeOptions,
  type LubricantProduct,
} from '../data/lubricants';

interface ProductCardProps {
  product: LubricantProduct;
  onOpenDetails: (product: LubricantProduct) => void;
  onAddToOrder: (product: LubricantProduct, grade: string, packSize: string, qty: number) => void;
}

export default function ProductCard({
  product,
  onOpenDetails,
  onAddToOrder,
}: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const defaultGrade = product.variants[0]?.grade ?? product.primaryGrade;
  const defaultPack = getPackSizeOptions(product)[0];

  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I would like pricing and availability for ${product.name} (${product.primaryGrade} - ${product.category}).`
  );

  return (
    <article className="group flex flex-col bg-white border border-[#E2E8F0] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E3A8A]/40 hover:shadow-[0_16px_38px_-20px_rgba(7,22,54,0.32)]">
      {/* Large Sharp Authentic Product Photography */}
      <button
        type="button"
        onClick={() => onOpenDetails(product)}
        className="relative block w-full aspect-square bg-[#F2F6FF] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E3A8A]"
        aria-label={`View specifications for ${product.name}`}
      >
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#071636] to-[#0E3A8A] text-white">
            <Droplets className="w-10 h-10 text-[#FFDD00] mb-3" aria-hidden="true" />
            <span className="font-display text-2xl font-bold">{product.name}</span>
            <span className="mt-1 font-mono text-xs text-[#FFDD00]">{product.primaryGrade}</span>
          </div>
        )}
      </button>

      {/* Structured Product Information */}
      <div className="flex flex-col flex-1 p-4 sm:p-6 min-w-0">
        {/* Clean unboxed metadata (zero pill spam) */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#0E3A8A] font-medium">
          <span>{product.category}</span>
          <span aria-hidden="true" className="text-[#94A3B8]">·</span>
          <span className="text-[#334155]">{product.baseType}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-bold text-[#071636] tracking-tight leading-tight break-words">
          {product.name}
        </h3>

        {/* Key verified specification rows */}
        <dl className="mt-4 space-y-2.5 text-sm border-t border-[#E2E8F0] pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#475569] shrink-0">Viscosity</dt>
            <dd className="font-mono font-semibold text-[#071636] text-right tabular-nums break-words min-w-0">
              {product.primaryGrade}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#475569] shrink-0">Standard</dt>
            <dd className="text-xs font-semibold text-[#0E3A8A] text-right break-words min-w-0">
              {product.apiOrStandard}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#475569] shrink-0">Pack Size</dt>
            <dd className="text-xs font-medium text-[#334155] text-right break-words min-w-0">
              {product.packSizes}
            </dd>
          </div>
        </dl>

        {/* Price line */}
        <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#071636]">Contact for Price</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E3A8A] hover:underline whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#071636] bg-white text-[#071636] text-xs font-bold uppercase tracking-wide whitespace-nowrap hover:bg-[#071636] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0E3A8A]"
          >
            Product Details
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onAddToOrder(product, defaultGrade, defaultPack, 1)}
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wide whitespace-nowrap hover:bg-[#F5C800] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0E3A8A]"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Add to Order
          </button>
        </div>
      </div>
    </article>
  );
}
