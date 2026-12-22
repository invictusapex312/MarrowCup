import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../content/products';
import type { AccentKey, CartItem, PackagingKind, Product } from '../content/types';
import { useLocalStorage } from './useLocalStorage';
import { usePrefersReducedMotion } from './useReducedMotion';

export interface FlyingItem {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  accent: AccentKey;
  packaging: PackagingKind;
}

interface StoreContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  favorites: string[];
  favoritesCount: number;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
  addToOrder: (
    product: Product,
    options?: {
      sizeId?: string;
      sizeLabel?: string;
      secondaryId?: string;
      secondaryLabel?: string;
      unitPrice?: number;
      quantity?: number;
      sourceEl?: HTMLElement | null;
    }
  ) => void;
  updateItemQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearOrder: () => void;
  // Overlays
  activeProduct: Product | null;
  openProductDrawer: (product: Product, triggerEl?: HTMLElement | null) => void;
  closeProductDrawer: () => void;
  isOrderOpen: boolean;
  openOrderDrawer: (triggerEl?: HTMLElement | null) => void;
  closeOrderDrawer: () => void;
  isFavoritesOpen: boolean;
  openFavoritesDrawer: (triggerEl?: HTMLElement | null) => void;
  closeFavoritesDrawer: () => void;
  isSearchOpen: boolean;
  openSearch: (triggerEl?: HTMLElement | null) => void;
  closeSearch: () => void;
  // Order icon target for flying thumbnail
  orderIconRef: React.RefObject<HTMLButtonElement | null>;
  orderBounceKey: number;
  flyingItems: FlyingItem[];
  announcement: string;
  announce: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('morrow_cup_order_v1', []);
  const [favorites, setFavorites] = useLocalStorage<string[]>('morrow_cup_favorites_v1', []);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [orderBounceKey, setOrderBounceKey] = useState(0);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [announcement, setAnnouncement] = useState('');

  const orderIconRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const flyIdRef = useRef(0);
  const prefersReducedMotion = usePrefersReducedMotion();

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

  const openOrderDrawer = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setIsFavoritesOpen(false);
    setIsOrderOpen(true);
  }, []);

  const closeOrderDrawer = useCallback(() => {
    setIsOrderOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  const openFavoritesDrawer = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setIsOrderOpen(false);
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

  const triggerFlyAnimation = useCallback(
    (accent: AccentKey, packaging: PackagingKind, sourceEl?: HTMLElement | null) => {
      if (prefersReducedMotion || !sourceEl || !orderIconRef.current) {
        setOrderBounceKey((k) => k + 1);
        return;
      }

      const startRect = sourceEl.getBoundingClientRect();
      const endRect = orderIconRef.current.getBoundingClientRect();
      const id = ++flyIdRef.current;

      setFlyingItems((prev) => [
        ...prev,
        {
          id,
          startX: startRect.left + startRect.width / 2,
          startY: startRect.top + startRect.height / 2,
          endX: endRect.left + endRect.width / 2,
          endY: endRect.top + endRect.height / 2,
          accent,
          packaging,
        },
      ]);

      window.setTimeout(() => {
        setFlyingItems((prev) => prev.filter((f) => f.id !== id));
        setOrderBounceKey((k) => k + 1);
      }, 620);
    },
    [prefersReducedMotion]
  );

  const addToOrder = useCallback(
    (
      product: Product,
      options?: {
        sizeId?: string;
        sizeLabel?: string;
        secondaryId?: string;
        secondaryLabel?: string;
        unitPrice?: number;
        quantity?: number;
        sourceEl?: HTMLElement | null;
      }
    ) => {
      const defaultSize = product.sizeOptions?.[0];
      const defaultSecondary = product.milkOrGrindOptions?.[0];
      const sizeId = options?.sizeId ?? defaultSize?.id ?? 'default';
      const sizeLabel = options?.sizeLabel ?? defaultSize?.label ?? product.unitLabel;
      const secondaryId = options?.secondaryId ?? defaultSecondary?.id ?? 'none';
      const secondaryLabel = options?.secondaryLabel ?? defaultSecondary?.label;
      const unitPrice = options?.unitPrice ?? product.basePrice;
      const quantity = options?.quantity ?? 1;
      const key = `${product.id}__${sizeId}__${secondaryId}`;

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            accent: product.accent,
            packaging: product.packaging,
            unitPrice,
            quantity,
            sizeLabel,
            secondaryLabel,
            imageUrl: product.imageUrl,
          },
        ];
      });

      triggerFlyAnimation(product.accent, product.packaging, options?.sourceEl);
      announce(`Added ${quantity} ${product.name} to your order list.`);
    },
    [setItems, triggerFlyAnimation, announce]
  );

  const updateItemQuantity = useCallback(
    (key: string, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) => prev.filter((item) => item.key !== key));
        announce('Removed item from your order list.');
        return;
      }
      setItems((prev) =>
        prev.map((item) => (item.key === key ? { ...item, quantity } : item))
      );
    },
    [setItems, announce]
  );

  const removeItem = useCallback(
    (key: string) => {
      setItems((prev) => {
        const target = prev.find((item) => item.key === key);
        if (target) announce(`Removed ${target.name} from your order list.`);
        return prev.filter((item) => item.key !== key);
      });
    },
    [setItems, announce]
  );

  const clearOrder = useCallback(() => {
    setItems([]);
    announce('Cleared your order list.');
  }, [setItems, announce]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const value: StoreContextValue = {
    items,
    totalCount,
    subtotal,
    favorites,
    favoritesCount: favorites.length,
    isFavorite,
    toggleFavorite,
    addToOrder,
    updateItemQuantity,
    removeItem,
    clearOrder,
    activeProduct,
    openProductDrawer,
    closeProductDrawer,
    isOrderOpen,
    openOrderDrawer,
    closeOrderDrawer,
    isFavoritesOpen,
    openFavoritesDrawer,
    closeFavoritesDrawer,
    isSearchOpen,
    openSearch,
    closeSearch,
    orderIconRef,
    orderBounceKey,
    flyingItems,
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
