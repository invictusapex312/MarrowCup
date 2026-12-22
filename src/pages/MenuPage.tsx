import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';
import { PRODUCTS } from '../content/products';
import type { DietaryTag, ProductCategory } from '../content/types';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { applyRouteSeo } from '../lib/seo';
import { MOTION_EASE } from '../styles/motion';

const CATEGORIES: Array<'All' | ProductCategory> = ['All', 'Hot', 'Cold', 'Beans', 'Bakes'];
const DIETARY_TOGGLES: DietaryTag[] = [
  'Vegan',
  'Oat available',
  'Dairy-free',
  'Caffeine-free',
  'Single origin',
  'Gluten-friendly',
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const reduced = usePrefersReducedMotion();

  const rawCategory = searchParams.get('category') ?? 'All';
  const activeCategory: 'All' | ProductCategory = CATEGORIES.includes(
    rawCategory as 'All' | ProductCategory
  )
    ? (rawCategory as 'All' | ProductCategory)
    : 'All';

  const query = searchParams.get('q') ?? '';
  const activeDietary = useMemo(() => {
    const raw = searchParams.get('diet');
    if (!raw) return [] as DietaryTag[];
    return raw
      .split(',')
      .filter((t): t is DietaryTag => DIETARY_TOGGLES.includes(t as DietaryTag));
  }, [searchParams]);

  useEffect(() => {
    applyRouteSeo({
      title: 'Menu — Morrow Cup Drinks, Roasted Beans & Morning Bakes',
      description:
        'Browse hot drinks, cold brews, single-origin coffee bean pouches, and morning pastries at Morrow Cup. Filter by category or dietary preference.',
      path: '/menu',
    });
  }, []);

  const updateParams = (next: {
    category?: 'All' | ProductCategory;
    q?: string;
    diet?: DietaryTag[];
  }) => {
    const params = new URLSearchParams(searchParams);

    const cat = next.category ?? activeCategory;
    if (cat === 'All') params.delete('category');
    else params.set('category', cat);

    const qVal = next.q !== undefined ? next.q : query;
    if (!qVal.trim()) params.delete('q');
    else params.set('q', qVal);

    const dietVal = next.diet ?? activeDietary;
    if (dietVal.length === 0) params.delete('diet');
    else params.set('diet', dietVal.join(','));

    setSearchParams(params, { replace: true });
  };

  const toggleDietary = (tag: DietaryTag) => {
    const exists = activeDietary.includes(tag);
    const next = exists
      ? activeDietary.filter((t) => t !== tag)
      : [...activeDietary, tag];
    updateParams({ diet: next });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) return false;
      if (
        activeDietary.length > 0 &&
        !activeDietary.every((tag) => product.dietary.includes(tag))
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.subtitle,
          product.category,
          product.origin ?? '',
          ...product.tastingNotes,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, activeDietary, query]);

  const hasFilters = activeCategory !== 'All' || query.trim().length > 0 || activeDietary.length > 0;

  return (
    <div className="bg-cream pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-2xl">
          <h1
            className="font-medium text-espresso tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', lineHeight: 1.12 }}
          >
            Our menu
          </h1>
          <p className="mt-3 text-muted text-[1rem] leading-relaxed">
            Small-batch coffee beans, takeaway espresso drinks, crisp cold brews, and morning bakes. Tap any item to customize size, milk, or grind.
          </p>
        </div>

        {/* Filter bar */}
        <div className="mt-10 space-y-5 border-y border-latte py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category filter buttons */}
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => updateParams({ category: cat })}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-full px-5 text-[0.9rem] font-medium transition-colors cursor-pointer border ${
                      active
                        ? 'bg-espresso text-cream border-espresso'
                        : 'bg-white text-espresso border-latte hover:border-caramel hover:text-caramel'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search input */}
            <div className="relative w-full md:w-[300px]">
              <Search
                className="pointer-events-none h-4 w-4 text-muted absolute left-4 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => updateParams({ q: e.target.value })}
                placeholder="Search drinks, origins..."
                aria-label="Filter menu items by keyword"
                className="w-full min-h-[46px] rounded-full bg-white border border-latte pl-11 pr-10 text-[0.92rem] text-espresso placeholder:text-muted/70 focus:border-caramel focus-visible:outline-2 focus-visible:outline-caramel"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParams({ q: '' })}
                  aria-label="Clear search text"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:text-espresso cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Dietary toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.8rem] text-muted mr-1">Dietary &amp; roast:</span>
            {DIETARY_TOGGLES.map((tag) => {
              const active = activeDietary.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleDietary(tag)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-full px-3.5 text-[0.82rem] font-medium transition-colors cursor-pointer border ${
                    active
                      ? 'bg-caramel text-white border-caramel'
                      : 'bg-white/70 text-muted border-latte hover:text-espresso hover:border-caramel'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto text-[0.85rem] font-medium text-caramel hover:text-caramel-hover underline underline-offset-4 cursor-pointer min-h-[38px] px-2"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Count summary */}
        <p className="mt-6 text-[0.85rem] text-muted tabular-nums" role="status">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
        </p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-[16px] border border-latte bg-white py-16 px-6 text-center">
            <h2 className="text-[1.25rem] font-medium text-espresso">
              No matches for your current filters
            </h2>
            <p className="mt-2 text-[0.95rem] text-muted">
              Try removing a dietary toggle or clearing your search term.
            </p>
            <Button onClick={clearFilters} variant="secondary" className="mt-6">
              Clear filters
            </Button>
          </div>
        ) : (
          <motion.div
            layout={!reduced}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout={!reduced}
                initial={reduced ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: MOTION_EASE }}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  overlapTop={product.packaging !== 'photo'}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
