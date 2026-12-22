import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { CoffeeBeans } from '../../components/packaging/CoffeeBeans';
import { Cup } from '../../components/packaging/Cup';
import { Button } from '../../components/ui/Button';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SIGNATURE_PRODUCTS } from '../../content/products';
import { ACCENT_SOFT } from '../../content/site';
import { useStore } from '../../hooks/useStore';
import { formatINR } from '../../lib/format';

export function SignatureDrinksSection() {
  const { openProductDrawer } = useStore();
  const [activeId, setActiveId] = useState(SIGNATURE_PRODUCTS[0]?.id ?? '');

  const spotlight =
    SIGNATURE_PRODUCTS.find((d) => d.id === activeId) ?? SIGNATURE_PRODUCTS[0];

  if (!spotlight) return null;

  return (
    <section
      id="signatures"
      aria-labelledby="signatures-heading"
      className="bg-cream py-[64px] sm:py-[88px] lg:py-[112px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="signatures-heading"
          title="Signature drinks"
          subtitle="House recipes poured daily at the espresso bar. Select a drink to adjust size or milk and add it to your order list."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive studio drink showcase replacing flat cartoon placeholder */}
          <div className="lg:col-span-6">
            <div
              className="relative overflow-hidden rounded-[20px] border border-latte/75 px-6 py-10 sm:px-10 sm:py-12 flex flex-col items-center text-center transition-colors duration-400"
              style={{
                background: `radial-gradient(circle at 50% 42%, ${ACCENT_SOFT[spotlight.accent]} 0%, #FFFFFF 72%)`,
              }}
            >
              <p className="text-[0.8rem] text-muted tracking-[0.04em]">
                {spotlight.category} · {spotlight.origin}
              </p>

              <div className="relative my-6 flex items-center justify-center">
                <div
                  className="h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] rounded-full flex items-center justify-center transition-colors duration-400"
                  style={{ backgroundColor: ACCENT_SOFT[spotlight.accent] }}
                >
                  <Cup
                    accent={spotlight.accent}
                    lidColor="espresso"
                    productName={spotlight.name}
                    label={spotlight.category === 'Cold' ? 'Chilled' : 'House pour'}
                    className="w-[152px] sm:w-[170px] h-auto drop-shadow-[0_22px_26px_rgba(43,28,20,0.14)]"
                  />
                </div>
                <CoffeeBeans
                  count="sparse"
                  className="hidden sm:block w-[84px] absolute -bottom-2 -right-8 opacity-85"
                />
              </div>

              <h3 className="text-[1.45rem] font-medium text-espresso">
                {spotlight.name}
              </h3>
              <p className="mt-2 max-w-[38ch] text-[0.92rem] leading-relaxed text-muted">
                {spotlight.description}
              </p>

              <div className="mt-6 flex items-center gap-4">
                <span className="text-[1.2rem] font-medium text-espresso tabular-nums">
                  {formatINR(spotlight.basePrice)}
                </span>
                <Button
                  size="sm"
                  withArrow
                  onClick={(e) => openProductDrawer(spotlight, e.currentTarget)}
                >
                  Customize
                </Button>
              </div>
            </div>
          </div>

          {/* Three bestsellers with crisp hairline dividers */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="text-[0.8rem] text-muted mb-3">
              Bar favorites · Preview or click to customize
            </p>
            <div className="border-t border-latte">
              {SIGNATURE_PRODUCTS.map((drink) => {
                const isActive = drink.id === spotlight.id;
                return (
                  <button
                    key={drink.id}
                    type="button"
                    onMouseEnter={() => setActiveId(drink.id)}
                    onFocus={() => setActiveId(drink.id)}
                    onClick={(e) => {
                      setActiveId(drink.id);
                      openProductDrawer(drink, e.currentTarget);
                    }}
                    className={`group w-full flex items-start justify-between gap-6 border-b border-latte py-6 text-left cursor-pointer transition-colors px-4 -mx-4 rounded-xl ${
                      isActive ? 'bg-white/85' : 'hover:bg-white/55'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[0.8rem] text-muted">
                        {drink.category} · {drink.origin}
                      </p>
                      <h3
                        className={`mt-1 text-[1.22rem] sm:text-[1.35rem] font-medium transition-colors ${
                          isActive ? 'text-caramel' : 'text-espresso group-hover:text-caramel'
                        }`}
                      >
                        {drink.name}
                      </h3>
                      <p className="mt-1.5 text-[0.9rem] text-muted leading-relaxed">
                        {drink.tastingNotes.join(' · ')}
                      </p>
                    </div>
                    <div className="flex flex-col items-end shrink-0 pt-1">
                      <span className="text-[1.06rem] font-medium text-espresso tabular-nums">
                        {formatINR(drink.basePrice)}
                      </span>
                      <span
                        className={`mt-3 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                          isActive
                            ? 'border-caramel bg-caramel text-white'
                            : 'border-latte bg-white text-espresso group-hover:border-caramel group-hover:text-caramel'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
