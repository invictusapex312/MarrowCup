import { AnimatePresence, motion } from 'motion/react';
import { Heart, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Button } from '../../components/ui/Button';
import { PRODUCTS } from '../../content/products';
import { ACCENT_TINT } from '../../content/site';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { useStore } from '../../hooks/useStore';
import { formatINR } from '../../lib/format';
import { MOTION_SPRING } from '../../styles/motion';

export function FavoritesDrawer() {
  const {
    favorites,
    isFavoritesOpen,
    closeFavoritesDrawer,
    toggleFavorite,
    openProductDrawer,
  } = useStore();
  const reduced = usePrefersReducedMotion();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const savedProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  useEffect(() => {
    if (!isFavoritesOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFavoritesDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isFavoritesOpen, closeFavoritesDrawer]);

  return (
    <AnimatePresence>
      {isFavoritesOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="favorites-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeFavoritesDrawer}
            className="fixed inset-0 bg-espresso/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={reduced ? { duration: 0.1 } : MOTION_SPRING.drawer}
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-cream"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-latte">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-caramel" strokeWidth={1.7} aria-hidden="true" />
                <h2 id="favorites-drawer-title" className="text-[1.15rem] font-medium text-espresso">
                  Saved favorites
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeFavoritesDrawer}
                aria-label="Close favorites"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso hover:text-caramel cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="h-16 w-16 rounded-full bg-latte/50 flex items-center justify-center mb-4">
                    <Heart className="h-7 w-7 text-caramel" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="text-[1.05rem] font-medium text-espresso">No saved items yet</p>
                  <p className="mt-1.5 max-w-[28ch] text-[0.9rem] text-muted">
                    Tap the heart icon on any drink, bean pouch, or pastry to keep it handy for next time.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {savedProducts.map((product) => (
                    <li
                      key={product.id}
                      className="rounded-[12px] p-4 flex items-center gap-3.5"
                      style={{ backgroundColor: ACCENT_TINT[product.accent] }}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.8rem] text-muted">{product.category}</p>
                        <button
                          type="button"
                          onClick={(e) => {
                            closeFavoritesDrawer();
                            openProductDrawer(product, e.currentTarget);
                          }}
                          className="font-medium text-espresso hover:text-caramel text-left cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <p className="text-[0.88rem] text-espresso tabular-nums mt-0.5">
                          {formatINR(product.basePrice)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          variant="soft"
                          magnetic={false}
                          onClick={(e) => {
                            closeFavoritesDrawer();
                            openProductDrawer(product, e.currentTarget);
                          }}
                        >
                          View
                        </Button>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(product.id)}
                          aria-label={`Remove ${product.name} from favorites`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-caramel border border-espresso/10 cursor-pointer"
                        >
                          <Heart className="h-4 w-4" fill="currentColor" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
