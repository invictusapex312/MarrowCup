import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../content/products';
import type { Product } from '../content/types';
import { useLocalStorage } from './useLocalStorage';

interface StoreContextValue {
  favorites: string[];
  favoritesCount: number;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
  // Overlays
  activeProduct: Product | null;
  openProductDrawer: (product: Product, triggerEl?: HTMLElement | null) => void;
  closeProductDrawer: () => void;
  isFavoritesOpen: boolean;
  openFavoritesDrawer: (triggerEl?: HTMLElement | null) => void;
  closeFavoritesDrawer: () => void;
  isSearchOpen: boolean;
  openSearch: (triggerEl?: HTMLElement | null) => void;
  closeSearch: () => void;
  announcement: string;
  announce: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<string[]>('morrow_cup_favorites_v1', []);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const announce = useCallback((msg: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(msg), 20);
  }, []);

  const restoreFocus = useCallback(() => {
    const el = lastTriggerRef.current;
    if (el && typeof el.focus === 'function') {
      window.setTimeout(() => el.focus(), 40);
    }
    lastTriggerRef.current = null;
  }, []);

  const openProductDrawer = useCallback((product: Product, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setActiveProduct(product);
  }, []);

  const closeProductDrawer = useCallback(() => {
    setActiveProduct(null);
    restoreFocus();
  }, [restoreFocus]);

  const openFavoritesDrawer = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setIsFavoritesOpen(true);
  }, []);

  const closeFavoritesDrawer = useCallback(() => {
    setIsFavoritesOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  const openSearch = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        if (product) {
          announce(
            exists
              ? `Removed ${product.name} from favorites.`
              : `Saved ${product.name} to favorites.`
          );
        }
        return next;
      });
    },
    [setFavorites, announce]
  );

  const value: StoreContextValue = {
    favorites,
    favoritesCount: favorites.length,
    isFavorite,
    toggleFavorite,
    activeProduct,
    openProductDrawer,
    closeProductDrawer,
    isFavoritesOpen,
    openFavoritesDrawer,
    closeFavoritesDrawer,
    isSearchOpen,
    openSearch,
    closeSearch,
    announcement,
    announce,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
