export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const MOTION_DURATION = {
  micro: 0.2,
  fast: 0.25,
  medium: 0.45,
  reveal: 0.72,
  revealSlow: 0.88,
  intro: 1.05,
} as const;

export const MOTION_STAGGER = {
  tight: 0.05,
  base: 0.07,
  relaxed: 0.11,
} as const;

export const MOTION_SPRING = {
  drawer: { type: 'spring' as const, stiffness: 360, damping: 34, mass: 0.9 },
  card: { type: 'spring' as const, stiffness: 320, damping: 28 },
  chip: { type: 'spring' as const, stiffness: 420, damping: 32 },
};
