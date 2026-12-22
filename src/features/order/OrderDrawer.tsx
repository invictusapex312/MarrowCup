import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { ACCENT_TINT, SITE_CONFIG } from '../../content/site';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { useStore } from '../../hooks/useStore';
import {
  buildOrderSummaryText,
  buildWhatsAppOrderUrl,
  formatINR,
} from '../../lib/format';
import { MOTION_SPRING } from '../../styles/motion';

export function OrderDrawer() {
  const {
    items,
    subtotal,
    isOrderOpen,
    closeOrderDrawer,
    updateItemQuantity,
    removeItem,
    clearOrder,
    announce,
  } = useStore();
  const reduced = usePrefersReducedMotion();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [counterMode, setCounterMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildWhatsAppOrderUrl(items, subtotal);

  useEffect(() => {
    if (!isOrderOpen) {
      setCounterMode(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOrderDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOrderOpen, closeOrderDrawer]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummaryText(items, subtotal));
      setCopied(true);
      announce('Copied order summary to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      announce('Could not copy automatically.');
    }
  };

  return (
    <AnimatePresence>
      {isOrderOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeOrderDrawer}
            className="fixed inset-0 bg-espresso/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={reduced ? { duration: 0.1 } : MOTION_SPRING.drawer}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-cream"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-latte">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-caramel" strokeWidth={1.7} aria-hidden="true" />
                <h2 id="order-drawer-title" className="text-[1.15rem] font-medium text-espresso">
                  Your order list
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeOrderDrawer}
                aria-label="Close order list"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso hover:text-caramel cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="h-16 w-16 rounded-full bg-latte/50 flex items-center justify-center mb-4">
                    <ShoppingBag className="h-7 w-7 text-caramel" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="text-[1.05rem] font-medium text-espresso">Your order list is empty</p>
                  <p className="mt-1.5 max-w-[28ch] text-[0.9rem] text-muted">
                    Add takeaway drinks, roasted pouches, or bakes to build your counter pickup summary.
                  </p>
                </div>
              ) : counterMode ? (
                <div className="rounded-[16px] border border-latte bg-white p-5">
                  <p className="text-[0.8rem] text-caramel font-medium">
                    Show this screen at the {SITE_CONFIG.brandName} counter
                  </p>
                  <ul className="mt-4 space-y-3 border-t border-latte pt-4">
                    {items.map((item) => (
                      <li key={item.key} className="flex justify-between gap-4 text-[0.95rem]">
                        <div>
                          <p className="font-medium text-espresso">
                            {item.quantity} × {item.name}
                          </p>
                          <p className="text-[0.8rem] text-muted">
                            {[item.sizeLabel, item.secondaryLabel].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                        <span className="font-medium text-espresso tabular-nums shrink-0">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-latte pt-4 text-[1.05rem] font-medium text-espresso">
                    <span>Estimated total</span>
                    <span className="tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  <p className="mt-4 text-[12px] text-muted leading-relaxed">
                    {SITE_CONFIG.disclaimerOrderNote}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Button size="sm" variant="secondary" onClick={handleCopy} magnetic={false}>
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 mr-1.5 inline" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 mr-1.5 inline" aria-hidden="true" />
                          Copy text
                        </>
                      )}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setCounterMode(false)} magnetic={false}>
                      Edit items
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <ul className="divide-y divide-latte">
                    {items.map((item) => (
                      <li key={item.key} className="py-4 first:pt-0 flex items-start gap-3.5">
                        <div
                          className="h-14 w-14 shrink-0 rounded-xl flex items-center justify-center text-[0.8rem] font-medium text-espresso"
                          style={{ backgroundColor: ACCENT_TINT[item.accent] }}
                          aria-hidden="true"
                        >
                          {item.name
                            .split(' ')
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join('')}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-medium text-espresso text-[0.95rem] leading-snug">
                              {item.name}
                            </p>
                            <span className="text-[0.92rem] font-medium text-espresso tabular-nums shrink-0">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                          {(item.sizeLabel || item.secondaryLabel) && (
                            <p className="mt-0.5 text-[0.8rem] text-muted">
                              {[item.sizeLabel, item.secondaryLabel].filter(Boolean).join(' · ')}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-latte bg-white h-9 px-1">
                              <button
                                type="button"
                                onClick={() => updateItemQuantity(item.key, item.quantity - 1)}
                                aria-label={`Decrease ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-espresso hover:bg-cream cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-6 text-center text-[0.85rem] font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateItemQuantity(item.key, item.quantity + 1)}
                                aria-label={`Increase ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-espresso hover:bg-cream cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted hover:text-[#9B3B2E] hover:bg-white transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={clearOrder}
                    className="text-[0.82rem] text-muted hover:text-caramel underline underline-offset-4 cursor-pointer min-h-[36px]"
                  >
                    Clear order list
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-latte bg-white px-6 py-5 space-y-3">
                <div className="flex items-center justify-between text-[1.05rem] font-medium text-espresso">
                  <span>Estimated total</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <p className="text-[12px] text-muted leading-snug">
                  {SITE_CONFIG.disclaimerOrderNote}
                </p>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-caramel text-white font-medium hover:bg-caramel-hover transition-colors"
                  >
                    <span>Send order on WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Button
                    type="button"
                    onClick={() => setCounterMode(true)}
                    withArrow
                    className="w-full"
                    magnetic={false}
                  >
                    Show this at the counter
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
