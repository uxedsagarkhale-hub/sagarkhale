// ── Shared Framer Motion transition presets ──

export const EASE_SMOOTH = [0.25, 1, 0.5, 1] as const;

export const FADE_UP = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_SMOOTH },
} as const;

export const FADE_IN = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: EASE_SMOOTH },
} as const;

export const STAGGER_CHILDREN = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
} as const;

export const WORD_REVEAL = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_SMOOTH },
} as const;
