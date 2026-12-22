import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SAMPLE_REVIEWS } from '../../content/reviews';
import { ACCENT_SOFT } from '../../content/site';

export function GuestFeedbackSection() {
  const [pageIndex, setPageIndex] = useState(0);

  const totalReviews = SAMPLE_REVIEWS.length;
  const desktopPairStart = (Math.floor(pageIndex / 2) * 2) % totalReviews;
  const pair = [
    SAMPLE_REVIEWS[desktopPairStart],
    SAMPLE_REVIEWS[(desktopPairStart + 1) % totalReviews],
  ];
  const mobileItem = SAMPLE_REVIEWS[pageIndex % totalReviews];

  const handlePrevDesktop = () => {
    setPageIndex((prev) => (prev - 2 + totalReviews) % totalReviews);
  };
  const handleNextDesktop = () => {
    setPageIndex((prev) => (prev + 2) % totalReviews);
  };
  const handlePrevMobile = () => {
    setPageIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  };
  const handleNextMobile = () => {
    setPageIndex((prev) => (prev + 1) % totalReviews);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-cream py-[64px] sm:py-[88px] lg:py-[112px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="reviews-heading"
          title="Guest feedback"
          subtitle="Notes from our morning crowd. Entries below are labeled sample reviews until replaced with verified quotes."
        />

        {/* Desktop & Tablet: Two bordered cards with overlapping initial avatar */}
        <div className="mt-16 hidden md:block">
          <div className="grid grid-cols-2 gap-8">
            {pair.map((review) => (
              <article
                key={review.id}
                className="relative flex flex-col rounded-[12px] border border-latte bg-white px-8 pt-12 pb-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 -top-8 -translate-x-1/2 h-16 w-16 rounded-full border-4 border-cream flex items-center justify-center text-[1.1rem] font-medium text-espresso"
                  style={{ backgroundColor: ACCENT_SOFT[review.accent] }}
                >
                  {review.initials}
                </div>

                <span
                  aria-hidden="true"
                  className="font-script text-[3rem] leading-none text-latte select-none -mt-5 mb-1"
                >
                  &ldquo;
                </span>

                <blockquote className="flex-1 text-[0.97rem] leading-[1.7] text-espresso/90">
                  {review.quote}
                </blockquote>

                <div className="mt-6 flex items-end justify-between border-t border-latte/70 pt-4">
                  <div>
                    <p className="font-medium text-espresso text-[0.96rem]">{review.name}</p>
                    <p className="text-[0.8rem] text-muted">{review.role}</p>
                  </div>
                  <span className="text-[12px] text-muted">Sample review</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-9 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrevDesktop}
              aria-label="Previous sample reviews"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso hover:border-caramel hover:text-caramel transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span className="px-2 text-[0.85rem] text-muted tabular-nums">
              {Math.floor(desktopPairStart / 2) + 1} / {Math.ceil(totalReviews / 2)}
            </span>
            <button
              type="button"
              onClick={handleNextDesktop}
              aria-label="Next sample reviews"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso hover:border-caramel hover:text-caramel transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile: Single review card */}
        <div className="mt-14 md:hidden">
          <article className="relative flex flex-col rounded-[12px] border border-latte bg-white px-6 pt-12 pb-7">
            <div
              aria-hidden="true"
              className="absolute left-1/2 -top-8 -translate-x-1/2 h-16 w-16 rounded-full border-4 border-cream flex items-center justify-center text-[1.05rem] font-medium text-espresso"
              style={{ backgroundColor: ACCENT_SOFT[mobileItem.accent] }}
            >
              {mobileItem.initials}
            </div>

            <span
              aria-hidden="true"
              className="font-script text-[2.6rem] leading-none text-latte select-none -mt-4 mb-1"
            >
              &ldquo;
            </span>

            <blockquote className="text-[0.95rem] leading-[1.68] text-espresso/90">
              {mobileItem.quote}
            </blockquote>

            <div className="mt-5 flex items-end justify-between border-t border-latte/70 pt-4">
              <div>
                <p className="font-medium text-espresso text-[0.95rem]">{mobileItem.name}</p>
                <p className="text-[0.8rem] text-muted">{mobileItem.role}</p>
              </div>
              <span className="text-[12px] text-muted">Sample review</span>
            </div>
          </article>

          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrevMobile}
              aria-label="Previous sample review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span className="px-2 text-[0.85rem] text-muted tabular-nums">
              {(pageIndex % totalReviews) + 1} / {totalReviews}
            </span>
            <button
              type="button"
              onClick={handleNextMobile}
              aria-label="Next sample review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte bg-white text-espresso cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
