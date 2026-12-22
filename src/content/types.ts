export type ProductCategory = 'Hot' | 'Cold' | 'Beans' | 'Bakes';

export type AccentKey = 'honey' | 'sage' | 'mauve' | 'peach';

export type DietaryTag = 'Vegan' | 'Oat available' | 'Dairy-free' | 'Caffeine-free' | 'Single origin' | 'Gluten-friendly';

export type PackagingKind = 'cup' | 'pouch' | 'photo';

export interface ProductOptionChoice {
  id: string;
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  accent: AccentKey;
  origin?: string;
  roast?: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  tastingNotes: string[];
  description: string;
  basePrice: number; // in INR
  packaging: PackagingKind;
  unitLabel?: string; // e.g. "250 g pouch" or "240 ml cup"
  dietary: DietaryTag[];
  featuredRecent?: boolean;
  featuredSignature?: boolean;
  featuredHeroThumb?: boolean;
  discoverProfile?: 'Smooth' | 'Bright' | 'Bold';
  sizeOptions?: ProductOptionChoice[];
  milkOrGrindOptions?: ProductOptionChoice[];
  milkOrGrindLabel?: 'Milk choice' | 'Grind choice';
  imageUrl?: string; // Drop-in AVIF/WebP path later
  imageAlt?: string;
  artworkMotif?: 'sun' | 'leaf' | 'berry' | 'ember' | 'wave' | 'drop' | 'bean';
}

export interface CartItem {
  key: string; // unique composite key: productId + sizeId + milkOrGrindId
  productId: string;
  name: string;
  accent: AccentKey;
  packaging: PackagingKind;
  unitPrice: number;
  quantity: number;
  sizeLabel?: string;
  secondaryLabel?: string;
  imageUrl?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  quote: string;
  isSample: true;
  accent: AccentKey;
}

export interface DayHours {
  dayIndex: number; // 0 = Sun, 1 = Mon ... 6 = Sat
  day: string;
  shortDay: string;
  open?: string; // "07:30" (24h)
  close?: string; // "20:00" (24h)
  closed?: boolean;
}

export interface NavItem {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

export interface EasyFeature {
  id: string;
  title: string;
  description: string;
  accent: AccentKey;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  iconName: 'clock' | 'flame' | 'sliders' | 'leaf';
}
