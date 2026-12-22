import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../../content/products';
import { ACCENT_TINT } from '../../content/site';
import { useStore } from '../../hooks/useStore';
import { formatINR } from '../../lib/format';
import { MOTION_EASE } from '../../styles/motion';

export function SearchModal() {
  const { isSearchOpen, closeSearch, openProductDrawer } = useStore();
  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.origin ?? '').toLowerCase().includes(q) ||
        p.tastingNotes.some((n) => n.toLowerCase().includes(q)) ||
        p.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setHighlightIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, closeSearch]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[highlightIndex];
      if (target) {
        closeSearch();
        openProductDrawer(target);
      }
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Search Morrow Cup menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-espresso/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="relative z-10 w-full max-w-[600px] overflow-hidden rounded-[20px] border border-latte bg-white"
          >
            <div className="flex items-center gap-3 border-b border-latte px-5 py-3">
              <Search className="h-5 w-5 text-caramel shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search drinks, origins, beans, or tasting notes..."
                aria-label="Search products"
                className="flex-1 min-h-[44px] bg-transparent text-[1rem] text-espresso placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted hover:text-espresso hover:bg-cream cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <div className="py-12 text-center text-[0.95rem] text-muted">
                  No menu items match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" aria-label="Search results" className="space-y-1">
                  {results.map((product, idx) => {
                    const active = idx === highlightIndex;
                    return (
                      <li key={product.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setHighlightIndex(idx)}
                          onClick={() => {
                            closeSearch();
                            openProductDrawer(product);
                          }}
                          className={`w-full flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors cursor-pointer ${
                            active ? 'bg-cream' : 'hover:bg-cream/60'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="h-10 w-10 shrink-0 rounded-lg"
                              style={{ backgroundColor: ACCENT_TINT[product.accent] }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-medium text-espresso truncate">
                                {product.name}
                              </p>
                              <p className="text-[0.8rem] text-muted truncate">
                                {product.category}
                                {product.origin ? ` · ${product.origin}` : ''}
                                {` · ${product.tastingNotes[0]}`}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[0.9rem] font-medium text-espresso tabular-nums">
                              {formatINR(product.basePrice)}
                            </span>
                            <ArrowRight className="h-4 w-4 text-caramel" aria-hidden="true" />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
