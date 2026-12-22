import type { AccentKey, DayHours } from './types';

export const ACCENT_HEX: Record<AccentKey, string> = {
  honey: '#E3B866',
  sage: '#8FAF86',
  mauve: '#B47089',
  peach: '#E59A76',
};

export const ACCENT_TINT: Record<AccentKey, string> = {
  honey: 'rgba(227, 184, 102, 0.12)',
  sage: 'rgba(143, 175, 134, 0.12)',
  mauve: 'rgba(180, 112, 137, 0.12)',
  peach: 'rgba(229, 154, 118, 0.12)',
};

export const ACCENT_SOFT: Record<AccentKey, string> = {
  honey: 'rgba(227, 184, 102, 0.24)',
  sage: 'rgba(143, 175, 134, 0.22)',
  mauve: 'rgba(180, 112, 137, 0.18)',
  peach: 'rgba(229, 154, 118, 0.22)',
};

export const SITE_CONFIG = {
  brandName: 'Morrow Cup',
  brandTagline: 'coffee shop',
  currency: 'INR',
  locale: 'en-IN',
  timezone: 'Asia/Kolkata',
  /**
   * Optional WhatsApp number in international digits only (e.g. "919876543210").
   * Leave empty to switch the order list button to "Show this at the counter".
   */
  whatsappNumber: '',
  /**
   * Optional newsletter discount copy. Undefined by default so no discount is claimed
   * unless a real offer is configured here.
   */
  newsletterDiscount: undefined as string | undefined,
  email: 'hello@morrowcup.in',
  phoneDisplay: '+91 80 4123 7890',
  phoneHref: 'tel:+918041237890',
  address: {
    line1: '18 Indiranagar 12th Main Road',
    line2: 'Bengaluru, Karnataka 560038',
    country: 'India',
    directionsUrl:
      'https://www.openstreetmap.org/?mlat=12.9716&mlon=77.6412#map=16/12.9716/77.6412',
    embedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=77.6345%2C12.9665%2C77.6480%2C12.9765&layer=mapnik&marker=12.9716%2C77.6412',
    coordinates: '12.9716° N, 77.6412° E',
  },
  /**
   * Leave URLs empty to hide social links until real profiles exist.
   */
  socials: [
    { label: 'Instagram', url: '' },
    { label: 'X / Twitter', url: '' },
    { label: 'YouTube', url: '' },
  ],
  hours: [
    { dayIndex: 1, day: 'Monday', shortDay: 'Mon', open: '07:30', close: '20:00' },
    { dayIndex: 2, day: 'Tuesday', shortDay: 'Tue', open: '07:30', close: '20:00' },
    { dayIndex: 3, day: 'Wednesday', shortDay: 'Wed', open: '07:30', close: '20:00' },
    { dayIndex: 4, day: 'Thursday', shortDay: 'Thu', open: '07:30', close: '20:30' },
    { dayIndex: 5, day: 'Friday', shortDay: 'Fri', open: '07:30', close: '21:00' },
    { dayIndex: 6, day: 'Saturday', shortDay: 'Sat', open: '08:00', close: '21:00' },
    { dayIndex: 0, day: 'Sunday', shortDay: 'Sun', closed: true },
  ] as DayHours[],
  openingTimeFact: '7:30 am',
  disclaimerOrderNote:
    'This list prepares your pickup summary only. It is not a payment or confirmed order.',
  demoModeMessage: 'Demo mode: nothing was sent.',
  menuDropdownCategories: [
    { label: 'All offerings', to: '/menu' },
    { label: 'Hot drinks', to: '/menu?category=Hot' },
    { label: 'Cold drinks', to: '/menu?category=Cold' },
    { label: 'Coffee beans', to: '/menu?category=Beans' },
    { label: 'Morning bakes', to: '/menu?category=Bakes' },
  ],
  contactTopics: [
    'General question',
    'Bean wholesale & office supply',
    'Event & pop-up coffee bar',
    'Feedback on a visit',
    'Allergens & dietary notes',
  ],
} as const;
