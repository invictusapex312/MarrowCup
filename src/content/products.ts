import type { Product, ProductOptionChoice } from './types';

const DRINK_SIZES: ProductOptionChoice[] = [
  { id: 'regular', label: 'Regular (240 ml)', priceDelta: 0 },
  { id: 'large', label: 'Large (350 ml)', priceDelta: 50 },
];

const COLD_SIZES: ProductOptionChoice[] = [
  { id: 'regular', label: 'Regular (300 ml)', priceDelta: 0 },
  { id: 'large', label: 'Large (420 ml)', priceDelta: 60 },
];

const MILK_OPTIONS: ProductOptionChoice[] = [
  { id: 'whole', label: 'Whole milk', priceDelta: 0 },
  { id: 'oat', label: 'Barista oat', priceDelta: 45 },
  { id: 'almond', label: 'Almond milk', priceDelta: 45 },
  { id: 'none', label: 'Black / No milk', priceDelta: 0 },
];

const BEAN_SIZES: ProductOptionChoice[] = [
  { id: '250g', label: '250 g pouch', priceDelta: 0 },
  { id: '500g', label: '500 g pouch', priceDelta: 420 },
  { id: '1kg', label: '1 kg bag', priceDelta: 1180 },
];

const GRIND_OPTIONS: ProductOptionChoice[] = [
  { id: 'whole-bean', label: 'Whole bean', priceDelta: 0 },
  { id: 'espresso', label: 'Espresso (Fine)', priceDelta: 0 },
  { id: 'pour-over', label: 'Pour-over (Medium)', priceDelta: 0 },
  { id: 'french-press', label: 'French press (Coarse)', priceDelta: 0 },
];

export const PRODUCTS: Product[] = [
  // Four featured recent bean pouches (exact brief names & accents)
  {
    id: 'sunrise-blend',
    slug: 'sunrise-blend',
    name: 'Sunrise Blend',
    subtitle: 'Honeyed everyday espresso & filter',
    category: 'Beans',
    accent: 'honey',
    origin: 'Chikmagalur, IN',
    roast: 'Medium',
    tastingNotes: ['Toasted almond', 'Wildflower honey', 'Milk chocolate'],
    description:
      'A cheerful morning blend of washed Arabica from high-altitude Chikmagalur estates. Balanced sweetness that shines black or poured over silky steamed milk.',
    basePrice: 490,
    packaging: 'pouch',
    unitLabel: '250 g pouch',
    dietary: ['Vegan', 'Dairy-free', 'Single origin'],
    featuredRecent: true,
    sizeOptions: BEAN_SIZES,
    milkOrGrindOptions: GRIND_OPTIONS,
    milkOrGrindLabel: 'Grind choice',
    artworkMotif: 'sun',
  },
  {
    id: 'garden-roast',
    slug: 'garden-roast',
    name: 'Garden Roast',
    subtitle: 'Bright herbal single-estate lot',
    category: 'Beans',
    accent: 'sage',
    origin: 'Coorg, IN',
    roast: 'Light',
    tastingNotes: ['Green apple', 'Lemongrass', 'Raw cane'],
    description:
      'Roasted gently in small batches to keep its crisp orchard acidity intact. Ideal for V60 pour-over, AeroPress, and chilled flash brews on warm afternoons.',
    basePrice: 540,
    packaging: 'pouch',
    unitLabel: '250 g pouch',
    dietary: ['Vegan', 'Dairy-free', 'Single origin'],
    featuredRecent: true,
    sizeOptions: BEAN_SIZES,
    milkOrGrindOptions: GRIND_OPTIONS,
    milkOrGrindLabel: 'Grind choice',
    artworkMotif: 'leaf',
  },
  {
    id: 'berry-bloom',
    slug: 'berry-bloom',
    name: 'Berry Bloom',
    subtitle: 'Fruit-forward naturals lot',
    category: 'Beans',
    accent: 'mauve',
    origin: 'Yirgacheffe, ET',
    roast: 'Light',
    tastingNotes: ['Blackberry jam', 'Hibiscus', 'Sweet cocoa'],
    description:
      'Naturally sun-dried on raised beds for vivid berry aromatics and a velvety cup finish. Roasted slightly lighter to let floral sweetness step forward.',
    basePrice: 680,
    packaging: 'pouch',
    unitLabel: '250 g pouch',
    dietary: ['Vegan', 'Dairy-free', 'Single origin'],
    featuredRecent: true,
    sizeOptions: BEAN_SIZES,
    milkOrGrindOptions: GRIND_OPTIONS,
    milkOrGrindLabel: 'Grind choice',
    artworkMotif: 'berry',
  },
  {
    id: 'cinder-dark',
    slug: 'cinder-dark',
    name: 'Cinder Dark',
    subtitle: 'Deep cocoa & spice roast',
    category: 'Beans',
    accent: 'peach',
    origin: 'Araku Valley, IN',
    roast: 'Dark',
    tastingNotes: ['Dark cacao', 'Molasses', 'Roasted walnut'],
    description:
      'Slow-developed for low acidity, syrupy body, and lingering bittersweet chocolate. Brewed beautifully in a moka pot, South Indian filter, or espresso machine.',
    basePrice: 520,
    packaging: 'pouch',
    unitLabel: '250 g pouch',
    dietary: ['Vegan', 'Dairy-free', 'Single origin'],
    featuredRecent: true,
    sizeOptions: BEAN_SIZES,
    milkOrGrindOptions: GRIND_OPTIONS,
    milkOrGrindLabel: 'Grind choice',
    artworkMotif: 'ember',
  },

  // Hot takeaway drinks
  {
    id: 'honey-oat-latte',
    slug: 'honey-oat-latte',
    name: 'Honey Oat Latte',
    subtitle: 'Velvety espresso with wildflower honey',
    category: 'Hot',
    accent: 'honey',
    origin: 'Sunrise Blend',
    tastingNotes: ['Wildflower honey', 'Toasted oat', 'Soft espresso'],
    description:
      'Our flagship morning cup. A double ristretto of Sunrise Blend folded into micro-foamed milk and kissed with raw forest honey and a pinch of sea salt.',
    basePrice: 240,
    packaging: 'cup',
    unitLabel: '240 ml cup',
    dietary: ['Oat available'],
    featuredSignature: true,
    featuredHeroThumb: true,
    discoverProfile: 'Smooth',
    sizeOptions: DRINK_SIZES,
    milkOrGrindOptions: MILK_OPTIONS,
    milkOrGrindLabel: 'Milk choice',
  },
  {
    id: 'cardamom-flat-white',
    slug: 'cardamom-flat-white',
    name: 'Cardamom Flat White',
    subtitle: 'Fragrant green cardamom & double shot',
    category: 'Hot',
    accent: 'sage',
    origin: 'Garden Roast',
    tastingNotes: ['Green cardamom', 'Silky milk', 'Caramel finish'],
    description:
      'Freshly cracked green cardamom infused straight into steamed milk and poured tightly over a bright double shot for a warm, aromatic daily ritual.',
    basePrice: 230,
    packaging: 'cup',
    unitLabel: '240 ml cup',
    dietary: ['Oat available'],
    featuredHeroThumb: true,
    discoverProfile: 'Bright',
    sizeOptions: DRINK_SIZES,
    milkOrGrindOptions: MILK_OPTIONS,
    milkOrGrindLabel: 'Milk choice',
  },
  {
    id: 'rose-velvet-mocha',
    slug: 'rose-velvet-mocha',
    name: 'Velvet Cocoa Mocha',
    subtitle: 'Single-origin cacao & Berry Bloom shot',
    category: 'Hot',
    accent: 'mauve',
    origin: 'Berry Bloom',
    tastingNotes: ['70% dark cacao', 'Ripe berry', 'Creamy finish'],
    description:
      'House-melted 70% Indian dark chocolate whisked into our fruit-forward Berry Bloom espresso, topped with lightly textured milk.',
    basePrice: 265,
    packaging: 'cup',
    unitLabel: '240 ml cup',
    dietary: ['Oat available'],
    featuredSignature: true,
    discoverProfile: 'Bold',
    sizeOptions: DRINK_SIZES,
    milkOrGrindOptions: MILK_OPTIONS,
    milkOrGrindLabel: 'Milk choice',
  },
  {
    id: 'jaggery-cortado',
    slug: 'jaggery-cortado',
    name: 'Palm Jaggery Cortado',
    subtitle: 'Equal parts bold espresso & warm milk',
    category: 'Hot',
    accent: 'peach',
    origin: 'Cinder Dark',
    tastingNotes: ['Palm jaggery', 'Roasted hazelnut', 'Short & punchy'],
    description:
      'A double shot of Cinder Dark softened with equal parts steamed milk and a spoonful of organic palm jaggery syrup for caramel warmth.',
    basePrice: 210,
    packaging: 'cup',
    unitLabel: '150 ml cup',
    dietary: ['Oat available'],
    sizeOptions: [
      { id: 'single', label: 'Standard (150 ml)', priceDelta: 0 },
      { id: 'double', label: 'Long (220 ml)', priceDelta: 45 },
    ],
    milkOrGrindOptions: MILK_OPTIONS,
    milkOrGrindLabel: 'Milk choice',
  },

  // Cold takeaway drinks
  {
    id: 'cold-brew-tonic',
    slug: 'cold-brew-tonic',
    name: 'Citrus Cold Brew Tonic',
    subtitle: '18-hour steep over botanical tonic',
    category: 'Cold',
    accent: 'sage',
    origin: 'Garden Roast',
    tastingNotes: ['Orange peel', 'Botanical crisp', 'Bright finish'],
    description:
      'Slow-steeped Garden Roast concentrate layered over chilled tonic water and ice, finished with a twisted strip of Nagpur orange zest.',
    basePrice: 250,
    packaging: 'cup',
    unitLabel: '300 ml cup',
    dietary: ['Vegan', 'Dairy-free'],
    featuredSignature: true,
    featuredHeroThumb: true,
    sizeOptions: COLD_SIZES,
  },
  {
    id: 'iced-maple-latte',
    slug: 'iced-maple-latte',
    name: 'Iced Brown Sugar Latte',
    subtitle: 'Chilled espresso, milk & toasted sugar',
    category: 'Cold',
    accent: 'honey',
    origin: 'Sunrise Blend',
    tastingNotes: ['Caramelized sugar', 'Cold velvet', 'Gentle roast'],
    description:
      'Shaken double espresso over crystal ice with house-simmered muscovado syrup and creamy chilled milk for a smooth afternoon lift.',
    basePrice: 255,
    packaging: 'cup',
    unitLabel: '300 ml cup',
    dietary: ['Oat available'],
    sizeOptions: COLD_SIZES,
    milkOrGrindOptions: MILK_OPTIONS,
    milkOrGrindLabel: 'Milk choice',
  },
  {
    id: 'iced-hibiscus-cascara',
    slug: 'iced-hibiscus-cascara',
    name: 'Hibiscus Cascara Spritz',
    subtitle: 'Caffeine-light coffee cherry tea',
    category: 'Cold',
    accent: 'mauve',
    origin: 'Estate Cascara',
    tastingNotes: ['Cranberry', 'Rosehip', 'Sparkling tea'],
    description:
      'Dried coffee cherry husks brewed with whole hibiscus petals, lightly sweetened and poured over sparkling water. Bright, floral, and refreshing.',
    basePrice: 220,
    packaging: 'cup',
    unitLabel: '300 ml cup',
    dietary: ['Vegan', 'Dairy-free', 'Caffeine-free'],
    sizeOptions: COLD_SIZES,
  },

  // Morning bakes
  {
    id: 'brown-butter-croissant',
    slug: 'brown-butter-croissant',
    name: 'Brown Butter Croissant',
    subtitle: 'Slow-fermented 48-hour laminated pastry',
    category: 'Bakes',
    accent: 'honey',
    tastingNotes: ['Cultured butter', 'Crisp honeycomb', 'Toasted crust'],
    description:
      'Hand-laminated every morning using cultured butter and unbleached flour, baked golden until the outer layers shatter cleanly.',
    basePrice: 170,
    packaging: 'photo',
    unitLabel: '1 piece',
    dietary: [],
    artworkMotif: 'sun',
  },
  {
    id: 'pistachio-cardamom-knot',
    slug: 'pistachio-cardamom-knot',
    name: 'Cardamom Morning Knot',
    subtitle: 'Twisted brioche glazed with citrus',
    category: 'Bakes',
    accent: 'sage',
    tastingNotes: ['Roasted pistachio', 'Fresh cardamom', 'Light citrus'],
    description:
      'Soft twisted morning bun filled with fragrant green cardamom butter and crushed pistachios, finished with a whisper of lemon glaze.',
    basePrice: 185,
    packaging: 'photo',
    unitLabel: '1 piece',
    dietary: [],
    artworkMotif: 'leaf',
  },
  {
    id: 'espresso-almond-cake',
    slug: 'espresso-almond-cake',
    name: 'Espresso Almond Loaf',
    subtitle: 'Moist gluten-friendly tea cake slice',
    category: 'Bakes',
    accent: 'peach',
    tastingNotes: ['Roasted almond', 'Dark coffee crumb', 'Orange blossom'],
    description:
      'Tender almond-flour loaf baked with a splash of Cinder Dark espresso and topped with toasted flaked almonds. Naturally gluten-friendly.',
    basePrice: 195,
    packaging: 'photo',
    unitLabel: '1 slice',
    dietary: ['Gluten-friendly', 'Dairy-free'],
    artworkMotif: 'ember',
  },
];

export const RECENT_PRODUCTS = PRODUCTS.filter((p) => p.featuredRecent);
export const SIGNATURE_PRODUCTS = PRODUCTS.filter((p) => p.featuredSignature);
export const HERO_THUMBS = PRODUCTS.filter((p) => p.featuredHeroThumb);
export const UNIQUE_ORIGINS_COUNT = new Set(
  PRODUCTS.map((p) => p.origin).filter(
    (o): o is string => Boolean(o && o.includes(','))
  )
).size;
export const MENU_DRINKS_COUNT = PRODUCTS.filter(
  (p) => p.category === 'Hot' || p.category === 'Cold'
).length;
