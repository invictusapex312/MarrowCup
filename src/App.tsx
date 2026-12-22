import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './app/AppLayout';
import { StoreProvider } from './hooks/useStore';
import HomePage from './pages/HomePage';

const MenuPage = lazy(() => import('./pages/MenuPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="min-h-[55vh] bg-cream flex items-center justify-center pt-24 pb-16">
      <div className="h-6 w-6 rounded-full border-2 border-latte border-t-caramel animate-spin" aria-label="Loading page" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </StoreProvider>
    </BrowserRouter>
  );
}
