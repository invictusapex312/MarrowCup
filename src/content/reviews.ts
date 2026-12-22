import type { ReviewItem } from './types';

/**
 * Sample guest quotes — every card displays a "Sample review" label
 * and zero star ratings until replaced with real, permitted customer reviews.
 */
export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'sample-1',
    name: 'Ananya Nair',
    initials: 'AN',
    role: 'Weekday regular',
    quote:
      'The Honey Oat Latte arrives balanced and warm without tasting overly sweet. Ordering a pouch of Sunrise Blend alongside my morning cup has become my favorite quiet pause before work.',
    isSample: true,
    accent: 'honey',
  },
  {
    id: 'sample-2',
    name: 'Rohan Deshmukh',
    initials: 'RD',
    role: 'Home brewer',
    quote:
      'I picked up Garden Roast ground for pour-over and the team walked me through the water temperature and ratio. Crisp green-apple notes right out of the first bloom.',
    isSample: true,
    accent: 'sage',
  },
  {
    id: 'sample-3',
    name: 'Meera Kulkarni',
    initials: 'MK',
    role: 'Neighbourhood designer',
    quote:
      'Bright daylight, calm music, and plenty of seating for sketching. The Berry Bloom mocha feels thoughtful rather than heavy, and the low-waste takeaway cups travel neatly.',
    isSample: true,
    accent: 'mauve',
  },
  {
    id: 'sample-4',
    name: 'Vikram Menon',
    initials: 'VM',
    role: 'Weekend visitor',
    quote:
      'Cinder Dark in a South Indian filter has completely replaced our grocery tin. Deep cacao aroma without harsh bitterness, and always freshly roasted within the week.',
    isSample: true,
    accent: 'peach',
  },
];
