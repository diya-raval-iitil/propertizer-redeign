/** Propertizor spacing scale — sourced from Figma audit */
export const spacing = {
  1: "0.25rem", // 4
  2: "0.5rem", // 8
  3: "0.75rem", // 12
  4: "1rem", // 16
  5: "1.5rem", // 24
  6: "2rem", // 32
  7: "2.5rem", // 40
  8: "3rem", // 48
  9: "4rem", // 64
  10: "5rem", // 80
} as const;

export const spacingPx = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 40,
  8: 48,
  9: 64,
  10: 80,
} as const;

/** Content container max width (desktop artboard) */
export const containerMaxWidth = "80rem"; // 1280px

/** Default horizontal page gutter */
export const pageGutter = spacing[7]; // 40px
