import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { FlyingThumbnailLayer } from '../components/motion/FlyingThumbnailLayer';
import { ProductDrawer } from '../components/ui/ProductDrawer';
import { Footer } from '../features/nav/Footer';
import { Header } from '../features/nav/Header';
import { FavoritesDrawer } from '../features/order/FavoritesDrawer';
import { OrderDrawer } from '../features/order/OrderDrawer';
import { SearchModal } from '../features/order/SearchModal';
import { useStore } from '../hooks/useStore';

export function AppLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { announcement } = useStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-cream focus:text-[0.9rem]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      <ProductDrawer />
      <OrderDrawer />
      <FavoritesDrawer />
      <SearchModal />
      <FlyingThumbnailLayer />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </div>
  );
}
