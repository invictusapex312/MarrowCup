import { useEffect, useState } from 'react';
import { Reveal } from '../../components/motion/Reveal';
import { Cup } from '../../components/packaging/Cup';
import { Button } from '../../components/ui/Button';
import { PRODUCTS } from '../../content/products';
import { ACCENT_SOFT } from '../../content/site';
import { DISCOVER_PROFILES } from '../../content/story';
import { useStore } from '../../hooks/useStore';

export function DiscoverSection() {
  const [selectedId, setSelectedId] = useState<'Smooth' | 'Bright' | 'Bold'>('Smooth');
  const [isNarrow, setIsNarrow] = useState(false);
  const { openProductDrawer } = useStore();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 479px)');
    const update = () => setIsNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const activeProfile =
    DISCOVER_PROFILES.find((p) => p.id === selectedId) ?? DISCOVER_PROFILES[0];

  const scrollToStory = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openActiveProduct = (e: React.MouseEvent<HTMLButtonElement>) => {
    const found = PRODUCTS.find((p) => p.id === activeProfile.productId);
    if (found) openProductDrawer(found, e.currentTarget);
  };

  const fanStep = isNarrow ? 64 : 88;

  return (
    <section
      id="discover"
      aria-labelledby="discover-heading"
      className="bg-cream py-[64px] sm:py-[88px] lg:py-[112px] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-6">
            <Reveal y={14}>
              <h2
                id="discover-heading"
                className="font-medium text-espresso tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', lineHeight: 1.18 }}
              >
                Find the cup that suits you
              </h2>
            </Reveal>

            <p
              className="mt-4 max-w-[46ch] text-muted"
              style={{ fontSize: 'clamp(0.95rem, 1.05vw, 1.05rem)', lineHeight: 1.68 }}
            >
              Whether you lean toward soft honeyed sweetness, bright orchard aromatics, or rich cacao depth, choose a profile below to preview our house pour.
            </p>

            {/* Interactive profile chips */}
            <div
              role="tablist"
              aria-label="Coffee flavor profiles"
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {DISCOVER_PROFILES.map((profile) => {
                const active = profile.id === selectedId;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(profile.id)}
                    className={`min-h-[44px] rounded-full px-6 text-[0.9rem] font-medium transition-colors duration-200 cursor-pointer border ${
                      active
                        ? 'bg-espresso text-cream border-espresso'
                        : 'bg-white text-espresso border-latte hover:border-caramel hover:text-caramel'
                    }`}
                  >
                    {profile.label}
                  </button>
                );
              })}
            </div>

            {/* Active tasting note panel */}
            <div className="mt-6 border-t border-latte pt-5 min-h-[108px]">
              <p className="text-[0.8rem] text-muted">{activeProfile.origin}</p>
              <h3 className="mt-1 text-[1.18rem] font-medium text-espresso">
                {activeProfile.title}
              </h3>
              <p className="mt-1.5 max-w-[46ch] text-[0.95rem] leading-relaxed text-muted">
                {activeProfile.note}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={scrollToStory} withArrow>
                Learn more
              </Button>
              <Button variant="ghost" onClick={openActiveProduct}>
                Customize {activeProfile.label.toLowerCase()} pick
              </Button>
            </div>
          </div>

          {/* Right column: Three fanned cups on a pale Sage circle (responsive width, zero overflow) */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[330px] sm:max-w-[440px] aspect-square flex items-center justify-center">
              <div
                aria-hidden="true"
                className="h-[84%] w-[84%] rounded-full"
                style={{ backgroundColor: ACCENT_SOFT.sage }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                {DISCOVER_PROFILES.map((profile, idx) => {
                  const isFront = profile.id === selectedId;
                  const relativePos = isFront
                    ? 0
                    : idx === 0
                    ? -1
                    : idx === 2
                    ? 1
                    : selectedId === 'Smooth'
                    ? 1
                    : -1;

                  const xOffset = relativePos * fanStep;
                  const yOffset = isFront ? 8 : -10;
                  const rotateDeg = isFront ? 0 : relativePos * 14;
                  const scaleVal = isFront ? 1.04 : 0.82;

                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setSelectedId(profile.id)}
                      aria-label={`Select ${profile.label} cup: ${profile.title}`}
                      style={{
                        zIndex: isFront ? 20 : idx === 1 ? 12 : 10,
                        opacity: isFront ? 1 : 0.88,
                        transform: `translate3d(${xOffset}px, ${yOffset}px, 0) rotate(${rotateDeg}deg) scale(${scaleVal})`,
                        transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease',
                      }}
                      className="absolute cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-4"
                    >
                      <Cup
                        accent={profile.accent}
                        lidColor={isFront ? 'espresso' : 'accent'}
                        productName={profile.title}
                        label={profile.label}
                        className="w-[126px] sm:w-[164px] h-auto drop-shadow-[0_18px_22px_rgba(43,28,20,0.12)]"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
