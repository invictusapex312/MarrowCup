import { Clock, Flame, Leaf, SlidersHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Cup } from '../../components/packaging/Cup';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ACCENT_HEX, ACCENT_SOFT } from '../../content/site';
import { EASY_FEATURES } from '../../content/story';
import type { EasyFeature } from '../../content/types';
import { useIsDesktopPointer, usePrefersReducedMotion } from '../../hooks/useReducedMotion';

function FeatureIcon({ name }: { name: EasyFeature['iconName'] }) {
  switch (name) {
    case 'clock':
      return <Clock className="h-5 w-5 text-caramel" strokeWidth={1.6} aria-hidden="true" />;
    case 'flame':
      return <Flame className="h-5 w-5 text-caramel" strokeWidth={1.6} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className="h-5 w-5 text-caramel" strokeWidth={1.6} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className="h-5 w-5 text-caramel" strokeWidth={1.6} aria-hidden="true" />;
  }
}

/**
 * Desktop uses lightweight native CSS sticky + rAF scroll progress (no GSAP bundle overhead).
 * Mobile & reduced-motion show the cup followed cleanly by a 2-column grid with no pinning.
 */
export function CoffeeMadeEasySection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktopPointer();
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    if (!isDesktop || reduced || !trackRef.current) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable <= 0) return;
        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
        const idx = Math.min(3, Math.floor(progress * 4));
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktop, reduced]);

  const activeFeature = EASY_FEATURES[activeIndex] ?? EASY_FEATURES[0];
  const leftFeatures = EASY_FEATURES.filter(
    (f) => f.position === 'top-left' || f.position === 'bottom-left'
  );
  const rightFeatures = EASY_FEATURES.filter(
    (f) => f.position === 'top-right' || f.position === 'bottom-right'
  );

  return (
    <section
      id="easy"
      aria-labelledby="easy-heading"
      className="relative bg-white overflow-x-clip"
    >
      {/* Desktop sticky scroll track */}
      <div
        ref={trackRef}
        className={`hidden lg:block ${reduced ? 'py-24' : 'min-h-[165vh] relative'}`}
      >
        <div
          className={`${
            reduced ? '' : 'sticky top-0 min-h-screen flex flex-col justify-center'
          } mx-auto max-w-[1200px] px-12 py-16`}
        >
          <SectionHeading
            id="easy-heading"
            title="Coffee made easy"
            subtitle="Thoughtful details from how we roast each lot to how your takeaway cup travels in hand."
          />

          <div className="mt-12 grid grid-cols-12 items-center gap-6 relative min-h-[410px]">
            {/* Thin connector lines drawn toward center cup */}
            <svg
              viewBox="0 0 1200 410"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {[
                { id: 'fresh-poured', d: 'M345 112 L485 178' },
                { id: 'small-batches', d: 'M855 112 L715 178' },
                { id: 'made-your-way', d: 'M345 300 L485 242' },
                { id: 'low-waste', d: 'M855 300 L715 242' },
              ].map((line) => {
                const idx = EASY_FEATURES.findIndex((f) => f.id === line.id);
                const isActive = idx === activeIndex;
                return (
                  <path
                    key={line.id}
                    d={line.d}
                    stroke={isActive ? ACCENT_HEX[EASY_FEATURES[idx].accent] : '#E8D3B9'}
                    strokeWidth={isActive ? 2 : 1}
                    strokeDasharray="180"
                    strokeDashoffset={isActive || reduced ? 0 : 120}
                    style={{
                      transition: 'stroke-dashoffset 0.45s cubic-bezier(0.22,1,0.36,1), stroke 0.3s ease',
                    }}
                    opacity={isActive ? 1 : 0.6}
                  />
                );
              })}
            </svg>

            {/* Left features */}
            <div className="col-span-4 flex flex-col gap-14 z-10">
              {leftFeatures.map((feature) => {
                const idx = EASY_FEATURES.findIndex((f) => f.id === feature.id);
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-right transition-opacity duration-250 cursor-pointer rounded-xl p-3 focus-visible:outline-2 focus-visible:outline-caramel ${
                      isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-cream mb-3">
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    <h3 className="text-[1.1rem] font-medium text-espresso">{feature.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Center cup on soft shifting circle */}
            <div className="col-span-4 flex flex-col items-center justify-center z-10">
              <div
                className="relative h-[304px] w-[304px] rounded-full flex items-center justify-center transition-colors duration-400"
                style={{ backgroundColor: ACCENT_SOFT[activeFeature.accent] }}
              >
                <Cup
                  accent={activeFeature.accent}
                  lidColor="accent"
                  productName={`Morrow Cup ${activeFeature.title}`}
                  label={activeFeature.id === 'low-waste' ? 'Eco sleeve' : 'Morrow'}
                  className="w-[208px] h-auto drop-shadow-[0_20px_26px_rgba(43,28,20,0.12)]"
                />
              </div>

              <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Feature highlights">
                {EASY_FEATURES.map((f, i) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={f.title}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      i === activeIndex ? 'w-7 bg-caramel' : 'w-2.5 bg-latte hover:bg-caramel/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right features */}
            <div className="col-span-4 flex flex-col gap-14 z-10">
              {rightFeatures.map((feature) => {
                const idx = EASY_FEATURES.findIndex((f) => f.id === feature.id);
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left transition-opacity duration-250 cursor-pointer rounded-xl p-3 focus-visible:outline-2 focus-visible:outline-caramel ${
                      isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-cream mb-3">
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    <h3 className="text-[1.1rem] font-medium text-espresso">{feature.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet layout: Cup followed by clean 2-col feature grid, no pinning */}
      <div className="lg:hidden py-[64px] sm:py-[88px] mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          title="Coffee made easy"
          subtitle="Thoughtful details from how we roast each lot to how your takeaway cup travels in hand."
        />

        <div className="mt-10 flex justify-center">
          <div
            className="h-[236px] w-[236px] rounded-full flex items-center justify-center"
            style={{ backgroundColor: ACCENT_SOFT.mauve }}
          >
            <Cup
              accent="mauve"
              lidColor="accent"
              productName="Morrow Cup takeaway cup"
              label="Morrow"
              className="w-[160px] h-auto"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {EASY_FEATURES.map((feature) => (
            <div key={feature.id} className="border-t border-latte pt-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-cream mb-3">
                <FeatureIcon name={feature.iconName} />
              </div>
              <h3 className="text-[1.06rem] font-medium text-espresso">{feature.title}</h3>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
