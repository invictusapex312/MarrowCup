import { useEffect } from 'react';
import { DiscoverSection } from '../features/discover/DiscoverSection';
import { SignatureDrinksSection } from '../features/drinks/SignatureDrinksSection';
import { CoffeeMadeEasySection } from '../features/easy/CoffeeMadeEasySection';
import { HeroSection } from '../features/hero/HeroSection';
import { NewsletterSection } from '../features/newsletter/NewsletterSection';
import { RecentProductsSection } from '../features/products/RecentProductsSection';
import { GuestFeedbackSection } from '../features/reviews/GuestFeedbackSection';
import { StorySection } from '../features/story/StorySection';
import { VisitContactSection } from '../features/visit/VisitContactSection';
import { applyRouteSeo } from '../lib/seo';

export default function HomePage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'Morrow Cup — Specialty Takeaway Coffee & Roasted Beans',
      description:
        'Discover freshly poured takeaway drinks and small-batch roasted coffee beans from Morrow Cup. Customize your drink and build a café pickup order.',
      path: '/',
    });
  }, []);

  return (
    <>
      <HeroSection />
      <RecentProductsSection />
      <DiscoverSection />
      <CoffeeMadeEasySection />
      <SignatureDrinksSection />
      <StorySection />
      <GuestFeedbackSection />
      <NewsletterSection />
      <VisitContactSection />
    </>
  );
}
