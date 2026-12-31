import { RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  LUBRICANT_PRODUCTS,
  PRODUCT_CATEGORIES,
  VISCOSITY_FILTERS,
  type LubricantProduct,
  type ProductCategory,
} from '../data/lubricants';
import { getSafeExternalUrl } from '../utils/security';
import ProductCard from './ProductCard';

interface CatalogSectionProps {
  initialCategory?: 'All' | ProductCategory;
  initialGrade?: string;
  onOpenDetails: (product: LubricantProduct) => void;
  onAddToOrder: (product: LubricantProduct, grade: string, packSize: string, qty: number) => void;
}

export default function CatalogSection({
  initialCategory = 'All',
  initialGrade = 'All Grades',
  onOpenDetails,
  onAddToOrder,
}: CatalogSectionProps) {
  const [category, setCategory] = useState<'All' | ProductCategory>(initialCategory);
  const [grade, setGrade] = useState<string>(initialGrade);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LUBRICANT_PRODUCTS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const gradeMatch =
        grade === 'All Grades' ||
        item.viscosityGrades.some((g) => g.toLowerCase().includes(grade.toLowerCase())) ||
        item.primaryGrade.toLowerCase().includes(grade.toLowerCase());
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.apiOrStandard.toLowerCase().includes(q) ||
        item.viscosityGrades.some((g) => g.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q);
      return catMatch && gradeMatch && textMatch;
    });
  }, [category, grade, query]);

  const hasActiveFilters = category !== 'All' || grade !== 'All Grades' || query.trim() !== '';

  const resetFilters = () => {
    setCategory('All');
    setGrade('All Grades');
    setQuery('');
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest uppercase text-[#0E3A8A]">
            Official Product Catalogue
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#071636] uppercase tracking-tight [text-wrap:balance]">
            Goodyear Lubricants Range
          </h1>
          <p className="mt-3 text-base text-[#334155] leading-relaxed">
            Browse verified regional blue-container packaging across car, motorcycle, tractor,
            diesel, gear, transmission, hydraulic, brake, coolant, and grease lines. Specifications
            verified against official Goodyear Lubricants Middle East documentation.
          </p>
        </div>

        {/* Search + Filter Toolbar */}
        <div className="mt-8 bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                maxLength={80}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, grade (e.g. 20W-50, 10W-40), API..."
                aria-label="Search lubricants catalog"
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-md border border-[#CBD5E1] bg-white text-sm text-[#071636] placeholder:text-[#64748B] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3 sm:gap-4 text-sm">
              <span className="text-[#475569] tabular-nums">
                Showing <strong className="text-[#071636]">{filtered.length}</strong> of{' '}
                {LUBRICANT_PRODUCTS.length} products
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E3A8A] hover:text-[#071636] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div>
            <p className="text-xs font-semibold text-[#475569] mb-2">Filter by Category</p>
            <div className="flex overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap gap-1.5">
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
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
          </div>

          {/* Viscosity Grade Filter Tabs */}
          <div className="pt-4 border-t border-[#E2E8F0]">
            <p className="text-xs font-semibold text-[#475569] mb-2">Filter by Viscosity / Grade</p>
            <div className="flex overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap gap-1.5">
              {VISCOSITY_FILTERS.map((g) => {
                const active = grade === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFDD00] text-[#071636] border-[#E5C200]'
                        : 'bg-white text-[#071636] border-[#CBD5E1] hover:border-[#0E3A8A]'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={onOpenDetails}
                onAddToOrder={onAddToOrder}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 bg-white border border-[#E2E8F0] rounded-xl p-12 text-center">
            <h2 className="font-display text-2xl font-bold text-[#071636]">
              No matching lubricants found
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Try switching category or selecting All Grades to inspect the full verified product range.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-md bg-[#071636] text-[#FFDD00] text-xs font-bold uppercase tracking-wide hover:bg-[#0E3A8A] transition-colors cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        )}

        {/* Sourcing Note */}
        <p className="mt-12 text-xs text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-6">
          Note: All product visuals on this page are locally stored originals sourced from{' '}
          <a
            href={getSafeExternalUrl('https://www.goodyearlubricants.me/')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0E3A8A] hover:underline"
          >
            goodyearlubricants.me
          </a>{' '}
          (Alonsa Electric Gulf FZCO — official Goodyear Lubricants regional platform covering the Middle East,
          Africa, and South Asia including Pakistan). No Indian packaging is used. Contact Bukhari Tractors
          Official for current PKR pricing and exact container size availability.
        </p>
      </div>
    </section>
  );
}
