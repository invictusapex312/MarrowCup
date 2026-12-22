import { useEffect, useId, useRef, useState } from 'react';
import { Parallax } from '../../components/motion/Parallax';
import { CoffeeBeans } from '../../components/packaging/CoffeeBeans';
import { Cup } from '../../components/packaging/Cup';
import { LinkButton } from '../../components/ui/Button';
import {
  HERO_THUMBS,
  MENU_DRINKS_COUNT,
  UNIQUE_ORIGINS_COUNT,
} from '../../content/products';
import { ACCENT_HEX, SITE_CONFIG } from '../../content/site';
import { useIsDesktopPointer, usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { useStore } from '../../hooks/useStore';

export function HeroSection() {
  const uid = useId().replace(/:/g, '');
  const reduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktopPointer();
  const { openProductDrawer } = useStore();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [floatPaused, setFloatPaused] = useState(false);

  // Pause hero cup float loop when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setFloatPaused(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktop || reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x, y });
  };

  const handleMouseLeave = () => {
    if (isDesktop) setPointer({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="hero-heading"
      className="relative bg-cream hero-texture overflow-x-clip pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-24 lg:pb-14 lg:min-h-[min(94svh,820px)] flex flex-col justify-center"
    >
      {/* Subtle radial wash behind hero products */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 58%, rgba(232,211,185,0.5) 0%, rgba(251,245,238,0) 40%), radial-gradient(circle at 86% 26%, rgba(229,154,118,0.16) 0%, rgba(251,245,238,0) 28%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Top-left: Instant-paint headline + subtitle + Shop now + Favorites arrow */}
          <div className="lg:col-span-5 z-10 text-left">
            <h1
              id="hero-heading"
              className="font-medium text-espresso tracking-[-0.025em] text-balance"
              style={{
                fontSize: 'clamp(2.35rem, 4.9vw, 4.45rem)',
                lineHeight: 1.07,
              }}
            >
              Your brighter day starts in a cup
            </h1>

            <p
              className="mt-4 max-w-[38ch] text-muted"
              style={{ fontSize: 'clamp(0.95rem, 1.04vw, 1.03rem)', lineHeight: 1.68 }}
            >
              Small-batch roasted beans and freshly poured takeaway drinks crafted for brighter mornings.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <LinkButton to="/menu" withArrow>
                Shop now
              </LinkButton>
            </div>

            {/* Three round drink thumbnails + curved hand-drawn arrow pointing to hero cup */}
            <div className="mt-9 lg:mt-14 flex items-end gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center -space-x-2.5">
                  {HERO_THUMBS.map((drink) => (
                    <button
                      key={drink.id}
                      type="button"
                      onClick={(e) => openProductDrawer(drink, e.currentTarget)}
                      aria-label={`View ${drink.name}`}
                      className="group relative h-12 w-12 rounded-full border-2 border-cream flex items-center justify-center transition-transform duration-200 hover:-translate-y-1 hover:z-10 cursor-pointer focus-visible:z-20"
                      style={{ backgroundColor: ACCENT_HEX[drink.accent] }}
                    >
                      <span
                        className="h-7 w-7 rounded-full flex items-center justify-center bg-cream/95"
                        aria-hidden="true"
                      >
                        <Cup
                          accent={drink.accent}
                          productName={drink.name}
                          label=""
                          showShadow={false}
                          className="h-6 w-auto"
                        />
                      </span>
                    </button>
                  ))}
                </div>
                <span className="font-script text-[1.22rem] text-caramel leading-none pl-0.5">
                  today&apos;s favorites
                </span>
              </div>

              <svg
                viewBox="0 0 130 56"
                fill="none"
                className="hidden lg:block w-28 xl:w-32 h-auto text-espresso/65 mb-2 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M8 14 C38 46, 86 48, 120 26"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M108 24 L122 25 L115 37"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Center-right: Large hero cup tilted ~8deg on Latte circle */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-4 lg:py-0 lg:mt-6">
            <Parallax
              pointerX={pointer.x}
              pointerY={pointer.y}
              depth={10}
              className="relative flex items-center justify-center w-full"
            >
              <div className="relative h-[270px] w-[270px] sm:h-[340px] sm:w-[340px] lg:h-[358px] lg:w-[358px] rounded-full bg-latte/75 flex items-center justify-center">
                {/* Curved caption orbiting hero cup */}
                <svg
                  viewBox="0 0 420 420"
                  className="hidden sm:block pointer-events-none absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id={`${uid}-caption-arc`}
                      d="M 210, 210 m -176, 0 a 176,176 0 1,1 352,0 a 176,176 0 1,1 -352,0"
                    />
                  </defs>
                  <text
                    fill="#6F5F55"
                    style={{
                      fontFamily: '"Poppins", sans-serif',
                      fontSize: '13.5px',
                      letterSpacing: '0.16em',
                      fontWeight: 500,
                    }}
                  >
                    <textPath href={`#${uid}-caption-arc`} startOffset="12%">
                      freshly poured every morning · freshly poured every morning ·
                    </textPath>
                  </text>
                </svg>

                {/* Main tilted takeaway cup (immediately visible, gentle float) */}
                <div
                  className="relative z-10 -mt-2"
                  style={{ transform: 'rotate(8deg)' }}
                >
                  <div
                    className={reduced ? '' : 'hero-float'}
                    data-paused={floatPaused ? 'true' : 'false'}
                  >
                    <Cup
                      accent="honey"
                      sleeveColor="#8F5E34"
                      productName="Morrow Cup house pour"
                      label="House pour"
                      lidColor="espresso"
                      variant="hero"
                      className="w-[196px] sm:w-[244px] lg:w-[266px] h-auto drop-shadow-[0_24px_30px_rgba(43,28,20,0.14)]"
                    />
                  </div>
                </div>
              </div>
            </Parallax>
          </div>

          {/* Right column: Smaller Mauve & Honey cup pair + scattered beans, and 3 facts */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-8 lg:self-stretch lg:py-4">
            <div className="hidden md:flex relative justify-center lg:justify-end pt-2">
              <Parallax
                pointerX={pointer.x}
                pointerY={pointer.y}
                depth={-7}
                className="relative flex items-center justify-center"
              >
                <div
                  className="h-[146px] w-[196px] rounded-full bg-latte/45 absolute -z-10"
                  aria-hidden="true"
                />
                <div className="-mr-5" style={{ transform: 'rotate(-11deg)' }}>
                  <Cup
                    accent="mauve"
                    lidColor="accent"
                    productName="Velvet Cocoa Mocha"
                    label="Berry"
                    variant="compact"
                    className="w-[92px] lg:w-[104px] h-auto"
                  />
                </div>
                <div className="mt-4" style={{ transform: 'rotate(10deg)' }}>
                  <Cup
                    accent="honey"
                    lidColor="espresso"
                    productName="Honey Oat Latte"
                    label="Honey"
                    variant="compact"
                    className="w-[92px] lg:w-[104px] h-auto"
                  />
                </div>
                <CoffeeBeans
                  count="sparse"
                  className="w-[92px] absolute -bottom-5 -left-3 opacity-90"
                />
              </Parallax>
            </div>

            {/* Facts strip separated by crisp hairlines */}
            <dl className="grid grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-0 border-t lg:border-t-0 xl:border-t border-latte pt-4 lg:pt-0 xl:pt-4 lg:self-end w-full">
              <div className="pr-3 lg:pr-0 xl:pr-3 border-r lg:border-r-0 xl:border-r border-latte lg:pb-3 lg:border-b xl:pb-0 xl:border-b-0">
                <dt className="text-[12px] text-muted leading-snug">Drinks</dt>
                <dd className="mt-0.5 text-[1.4rem] font-medium text-espresso tabular-nums leading-tight">
                  {MENU_DRINKS_COUNT}
                </dd>
              </div>
              <div className="px-3 lg:px-0 xl:px-3 border-r lg:border-r-0 xl:border-r border-latte lg:py-3 lg:border-b xl:py-0 xl:border-b-0">
                <dt className="text-[12px] text-muted leading-snug">Origins</dt>
                <dd className="mt-0.5 text-[1.4rem] font-medium text-espresso tabular-nums leading-tight">
                  {UNIQUE_ORIGINS_COUNT}
                </dd>
              </div>
              <div className="pl-3 lg:pl-0 xl:pl-3 lg:pt-3 xl:pt-0">
                <dt className="text-[12px] text-muted leading-snug">Opens</dt>
                <dd className="mt-0.5 text-[1.12rem] font-medium text-espresso tabular-nums leading-tight whitespace-nowrap">
                  {SITE_CONFIG.openingTimeFact}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
