/** Shared animation configuration tokens */
export const animation = {
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.6,
    slower: 0.9,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1] as const,
    emphasized: [0.16, 1, 0.3, 1] as const,
    soft: [0.4, 0, 0.2, 1] as const,
  },
  stagger: {
    fast: 0.06,
    normal: 0.1,
    slow: 0.16,
  },
  distance: {
    sm: 16,
    md: 24,
    lg: 40,
  },
} as const;
