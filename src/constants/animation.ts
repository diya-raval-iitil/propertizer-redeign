/**
 * Shared animation configuration tokens.
 * Durations / easing align with `src/animations/motion.ts`.
 */
export const animation = {
  duration: {
    fast: 0.28,
    hover: 0.3,
    normal: 0.5,
    reveal: 0.55,
    slow: 0.6,
    slower: 0.9,
  },
  ease: {
    /** Premium easeInOut — primary motion language */
    standard: [0.45, 0, 0.55, 1] as const,
    emphasized: [0.4, 0, 0.2, 1] as const,
    soft: [0.4, 0, 0.2, 1] as const,
  },
  stagger: {
    fast: 0.05,
    normal: 0.08,
    slow: 0.1,
  },
  distance: {
    sm: 16,
    md: 24,
    lg: 40,
  },
  spring: {
    soft: { stiffness: 200, damping: 28, mass: 0.9 },
    interactive: { stiffness: 220, damping: 28, mass: 0.85 },
  },
} as const;
