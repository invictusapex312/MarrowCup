import { AnimatePresence, motion } from 'motion/react';
import { Heart, Minus, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ACCENT_TINT } from '../../content/site';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { useStore } from '../../hooks/useStore';
import { formatINR } from '../../lib/format';
import { MOTION_SPRING } from '../../styles/motion';
import { Cup } from '../packaging/Cup';
import { Pouch } from '../packaging/Pouch';
import { Button } from './Button';

export function ProductDrawer() {
  const {
    activeProduct,
    closeProductDrawer,
    addToOrder,
    isFavorite,
    toggleFavorite,
  } = useStore();
  const reduced = usePrefersReducedMotion();

  const [sizeId, setSizeId] = useState<string>('');
  const [secondaryId, setSecondaryId] = useState<string>('');
  const [qty, setQty] = useState<number>(1);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeProduct) return;
    setSizeId(activeProduct.sizeOptions?.[0]?.id ?? 'default');
    setSecondaryId(activeProduct.milkOrGrindOptions?.[0]?.id ?? 'none');
    setQty(1);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProductDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [activeProduct, closeProductDrawer]);

  const selectedSize = activeProduct?.sizeOptions?.find((o) => o.id === sizeId);
  const selectedSecondary = activeProduct?.milkOrGrindOptions?.find(
    (o) => o.id === secondaryId
  );

  const unitPrice = activeProduct
    ? activeProduct.basePrice +
      (selectedSize?.priceDelta ?? 0) +
      (selectedSecondary?.priceDelta ?? 0)
    : 0;

  const lineTotal = unitPrice * qty;
  const fav = activeProduct ? isFavorite(activeProduct.id) : false;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!activeProduct) return;
    addToOrder(activeProduct, {
      sizeId: selectedSize?.id ?? 'default',
      sizeLabel: selectedSize?.label ?? activeProduct.unitLabel,
      secondaryId: selectedSecondary?.id ?? 'none',
      secondaryLabel: selectedSecondary?.label,
      unitPrice,
      quantity: qty,
      sourceEl: e.currentTarget,
    });
    closeProductDrawer();
  };

  return (
    <AnimatePresence>
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeProductDrawer}
            className="fixed inset-0 bg-espresso/35 backdrop-blur-[2px]"
          />

          {/* Panel: bottom sheet on mobile, right drawer on desktop */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { y: 40, x: 0, opacity: 0 }}
            animate={{ y: 0, x: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 40, opacity: 0 }}
            transition={reduced ? { duration: 0.1 } : MOTION_SPRING.drawer}
            className="relative z-10 flex w-full md:max-w-[460px] max-h-[90vh] md:max-h-none flex-col rounded-t-[24px] md:rounded-none bg-cream overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-latte">
              <span className="text-[0.8rem] text-muted">
                {activeProduct.category}
                {activeProduct.origin ? ` · ${activeProduct.origin}` : ''}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleFavorite(activeProduct.id)}
                  aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
                  aria-pressed={fav}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white cursor-pointer transition-colors ${
                    fav ? 'text-caramel' : 'text-espresso hover:text-caramel'
                  }`}
                >
                  <Heart
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.75}
                    fill={fav ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeProductDrawer}
                  aria-label="Close product details"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso hover:text-caramel cursor-pointer"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* Product stage */}
              <div
                className="flex items-center justify-center rounded-[16px] py-6 px-4"
                style={{ backgroundColor: ACCENT_TINT[activeProduct.accent] }}
              >
                {activeProduct.packaging === 'pouch' && (
                  <Pouch
                    accent={activeProduct.accent}
                    productName={activeProduct.name}
                    label={activeProduct.roast ? `${activeProduct.roast} roast` : activeProduct.category}
                    origin={activeProduct.origin ?? 'Small batch'}
                    weight={selectedSize?.label.split(' ')[0] ? selectedSize.label.replace(' pouch', '').replace(' bag', '') : '250 g'}
                    motif={activeProduct.artworkMotif}
                    className="h-[220px] w-auto"
                  />
                )}
                {activeProduct.packaging === 'cup' && (
                  <Cup
                    accent={activeProduct.accent}
                    productName={activeProduct.name}
                    label={activeProduct.category === 'Cold' ? 'Chilled pour' : 'Fresh pour'}
                    className="h-[220px] w-auto"
                  />
                )}
                {activeProduct.packaging === 'photo' && (
                  <div className="w-full max-w-[280px] aspect-[4/3] rounded-[12px] bg-white/80 border border-espresso/8 p-6 flex flex-col items-center justify-center text-center">
                    <p className="text-[12px] tracking-[0.12em] uppercase text-caramel font-medium">
                      Baked daily
                    </p>
                    <p className="mt-2 font-script text-[2rem] text-espresso leading-tight">
                      {activeProduct.name.split(' ').slice(0, 2).join(' ')}
                    </p>
                    <p className="mt-2 text-[0.84rem] text-muted leading-snug">
                      {activeProduct.tastingNotes.join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              {/* Title + description */}
              <div className="mt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    id="product-drawer-title"
                    className="text-[1.45rem] font-medium text-espresso"
                  >
                    {activeProduct.name}
                  </h2>
                  <span className="text-[1.2rem] font-medium text-espresso tabular-nums shrink-0">
                    {formatINR(unitPrice)}
                  </span>
                </div>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                  {activeProduct.description}
                </p>
                {activeProduct.tastingNotes.length > 0 && (
                  <p className="mt-3 text-[0.82rem] text-espresso/80">
                    Notes: {activeProduct.tastingNotes.join(' · ')}
                  </p>
                )}
              </div>

              {/* Size options */}
              {activeProduct.sizeOptions && activeProduct.sizeOptions.length > 0 && (
                <fieldset className="mt-6">
                  <legend className="text-[0.875rem] font-medium text-espresso mb-2.5">
                    Size
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProduct.sizeOptions.map((choice) => {
                      const active = choice.id === sizeId;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => setSizeId(choice.id)}
                          aria-pressed={active}
                          className={`min-h-[46px] flex items-center justify-between rounded-xl border px-3.5 text-[0.875rem] transition-colors cursor-pointer ${
                            active
                              ? 'border-espresso bg-espresso text-cream'
                              : 'border-latte bg-white text-espresso hover:border-caramel'
                          }`}
                        >
                          <span>{choice.label}</span>
                          {choice.priceDelta > 0 && (
                            <span className={`tabular-nums text-[0.8rem] ${active ? 'text-cream/85' : 'text-muted'}`}>
                              +{formatINR(choice.priceDelta)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {/* Milk or Grind options */}
              {activeProduct.milkOrGrindOptions && activeProduct.milkOrGrindOptions.length > 0 && (
                <fieldset className="mt-6">
                  <legend className="text-[0.875rem] font-medium text-espresso mb-2.5">
                    {activeProduct.milkOrGrindLabel ?? 'Option'}
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {activeProduct.milkOrGrindOptions.map((choice) => {
                      const active = choice.id === secondaryId;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => setSecondaryId(choice.id)}
                          aria-pressed={active}
                          className={`min-h-[46px] flex items-center justify-between gap-2 rounded-xl border px-3.5 text-[0.85rem] text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-espresso bg-espresso text-cream'
                              : 'border-latte bg-white text-espresso hover:border-caramel'
                          }`}
                        >
                          <span className="truncate">{choice.label}</span>
                          {choice.priceDelta > 0 && (
                            <span className={`tabular-nums text-[12px] shrink-0 ${active ? 'text-cream/85' : 'text-muted'}`}>
                              +{formatINR(choice.priceDelta)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}
            </div>

            {/* Footer actions: Quantity stepper + Add to order with live price */}
            <div className="border-t border-latte bg-white px-6 py-4 flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-latte bg-cream h-12 px-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-espresso hover:bg-white cursor-pointer"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <span className="w-7 text-center text-[0.95rem] font-medium tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-espresso hover:bg-white cursor-pointer"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <Button onClick={handleAdd} className="flex-1" magnetic={false}>
                Add · {formatINR(lineTotal)}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
