import { CoffeeBeans } from '../../components/packaging/CoffeeBeans';
import { Cup } from '../../components/packaging/Cup';
import { Pouch } from '../../components/packaging/Pouch';
import { STORY_CONTENT } from '../../content/story';

export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-white py-[64px] sm:py-[88px] lg:py-[112px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial roastery still life replacing cartoonish room placeholders */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[20px] bg-cream border border-latte/70 px-6 py-10 sm:px-10 sm:py-12 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-60 w-60 rounded-full bg-latte/45"
              />

              <div className="relative flex items-end justify-center gap-4 sm:gap-6 min-h-[250px] sm:min-h-[280px]">
                <div className="relative z-10 -mb-1" style={{ transform: 'rotate(-5deg)' }}>
                  <Pouch
                    accent="honey"
                    productName="Sunrise Blend"
                    label="House lot"
                    origin="Chikmagalur"
                    weight="250 g"
                    motif="sun"
                    className="w-[150px] sm:w-[178px] h-auto"
                  />
                </div>
                <div className="relative z-20 -ml-6 sm:-ml-8" style={{ transform: 'rotate(7deg)' }}>
                  <Cup
                    accent="sage"
                    lidColor="espresso"
                    productName="Cardamom Flat White"
                    label="Morning bar"
                    className="w-[126px] sm:w-[152px] h-auto drop-shadow-[0_18px_22px_rgba(43,28,20,0.12)]"
                  />
                </div>
                <CoffeeBeans
                  count="sparse"
                  className="hidden sm:block w-[92px] absolute -bottom-3 left-2 opacity-90"
                />
              </div>

              {/* Clean unboxed craft notes strip */}
              <div className="relative mt-8 pt-5 border-t border-latte grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-[12px] text-muted">Roast style</p>
                  <p className="mt-0.5 text-[0.92rem] font-medium text-espresso">Small batch</p>
                </div>
                <div className="border-x border-latte px-2">
                  <p className="text-[12px] text-muted">Beans</p>
                  <p className="mt-0.5 text-[0.92rem] font-medium text-espresso">Single origin</p>
                </div>
                <div>
                  <p className="text-[12px] text-muted">Cups</p>
                  <p className="mt-0.5 text-[0.92rem] font-medium text-espresso">Low waste</p>
                </div>
              </div>
            </div>
          </div>

          {/* Story copy + practical facts */}
          <div className="lg:col-span-6">
            <h2
              id="story-heading"
              className="font-medium text-espresso tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.2 }}
            >
              {STORY_CONTENT.heading}
            </h2>

            <div className="mt-5 space-y-4">
              {STORY_CONTENT.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-muted max-w-[54ch]"
                  style={{ fontSize: 'clamp(0.95rem, 1.04vw, 1.04rem)', lineHeight: 1.72 }}
                >
                  {text}
                </p>
              ))}
            </div>

            <dl className="mt-8 border-t border-latte">
              {STORY_CONTENT.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-latte py-4 text-[0.92rem]"
                >
                  <dt className="font-medium text-espresso">{fact.label}</dt>
                  <dd className="text-muted">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
