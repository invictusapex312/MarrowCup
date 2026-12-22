import type { EasyFeature } from './types';

export const EASY_FEATURES: EasyFeature[] = [
  {
    id: 'fresh-poured',
    title: 'Freshly poured daily',
    description:
      'Every cup is brewed to order at the bar from freshly ground beans for bright aroma and balanced texture. Sample service note.',
    accent: 'honey',
    position: 'top-left',
    iconName: 'clock',
  },
  {
    id: 'small-batches',
    title: 'Roasted in small batches',
    description:
      'Every pouch is roasted in modest weekly runs so bright aromatics stay fresh in your kitchen. Sample craft note.',
    accent: 'sage',
    position: 'top-right',
    iconName: 'flame',
  },
  {
    id: 'made-your-way',
    title: 'Made your way',
    description:
      'Pick your cup size, oat or almond milk, or match whole-bean grind precisely to your home brewer. Sample menu note.',
    accent: 'mauve',
    position: 'bottom-left',
    iconName: 'sliders',
  },
  {
    id: 'low-waste',
    title: 'Low-waste cups',
    description:
      'Double-wall paper sleeves and plant-lined takeaway lids chosen to tread lighter on daily coffee runs. Sample packaging note.',
    accent: 'peach',
    position: 'bottom-right',
    iconName: 'leaf',
  },
];

export const STORY_CONTENT = {
  heading: 'A warm corner built for unhurried mornings',
  paragraphs: [
    'Morrow Cup started with a simple idea: neighbourhood takeaway coffee should feel just as cared-for as a slow sit-down pour. Every recipe begins with traceable single-origin lots roasted in small batches and brewed clean.',
    'Behind the bar you will find friendly baristas happy to dial in a grind for your home kettle, warm laminated pastries pulled fresh at dawn, and quiet oak benches lit by morning sun.',
  ],
  facts: [
    { label: 'Seating', value: '24 sunlit indoor & veranda seats' },
    { label: 'Wi-Fi', value: 'Complimentary fibre for quiet work' },
    { label: 'Dietary options', value: 'Oat, almond, caffeine-free & vegan bakes' },
  ],
};

export const DISCOVER_PROFILES = [
  {
    id: 'Smooth' as const,
    label: 'Smooth',
    accent: 'honey' as const,
    title: 'Honey Oat Latte',
    productId: 'honey-oat-latte',
    note: 'Silky micro-foam, toasted almond, and gentle wildflower sweetness. Easygoing from the very first sip.',
    origin: 'Sunrise Blend · Medium roast',
  },
  {
    id: 'Bright' as const,
    label: 'Bright',
    accent: 'sage' as const,
    title: 'Cardamom Flat White',
    productId: 'cardamom-flat-white',
    note: 'Crisp orchard notes lifted by freshly cracked green cardamom and a clean, aromatic finish.',
    origin: 'Garden Roast · Light roast',
  },
  {
    id: 'Bold' as const,
    label: 'Bold',
    accent: 'mauve' as const,
    title: 'Velvet Cocoa Mocha',
    productId: 'rose-velvet-mocha',
    note: 'Rich 70% dark cacao balanced by ripe berry sweetness and a lingering, full-bodied warmth.',
    origin: 'Berry Bloom · Rich blend',
  },
];
