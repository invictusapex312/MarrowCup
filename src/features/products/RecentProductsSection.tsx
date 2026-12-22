import { Reveal } from '../../components/motion/Reveal';
import { LinkButton } from '../../components/ui/Button';
import { ProductCard } from '../../components/ui/ProductCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { RECENT_PRODUCTS } from '../../content/products';
import { MOTION_STAGGER } from '../../styles/motion';

export function RecentProductsSection() {
  return (
    <section
      id="recent"
      aria-labelledby="recent-heading"
      className="bg-white py-[64px] sm:py-[88px] lg:py-[108px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="recent-heading"
          title="Fresh from our roaster"
          subtitle="Four seasonal small-batch roasts packed in resealable 250 g pouches, ready whole bean or ground for your morning brewer."
        />

        {/* Mobile: swipeable horizontal shelf with next card peeking. Tablet: 2-col. Desktop: 4-col. */}
        <div className="mt-14 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
          {RECENT_PRODUCTS.map((product, index) => (
            <div
              key={product.id}
              className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            >
              <Reveal delay={index * MOTION_STAGGER.base} y={24} className="h-full">
                <ProductCard product={product} overlapTop />
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal delay={0.18} className="mt-12 flex justify-center">
          <LinkButton to="/menu" variant="secondary" withArrow>
            View full menu
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
