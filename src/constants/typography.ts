/** Propertizor typography tokens — sourced from Figma Dev Mode (frame 82:444) */
export const fontFamilies = {
  heading: '"Manrope", system-ui, sans-serif',
  body: '"Manrope", system-ui, sans-serif',
  navigation: '"Hanken Grotesk", system-ui, sans-serif',
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

/** Pixel values as rem — only sizes present in Figma */
export const fontSizes = {
  xs: "0.625rem", // 10
  sm: "0.75rem", // 12
  base: "0.875rem", // 14
  md: "1rem", // 16
  lg: "1.125rem", // 18
  xl: "1.25rem", // 20 (step badge)
  "2xl": "1.5rem", // 24 (logo)
  "3xl": "2rem", // 32 (H2)
  "4xl": "3rem", // 48 (H1 / metrics / CTA)
} as const;

export const lineHeights = {
  none: 1,
  tight: 1.2,
  snug: 1.3,
  normal: 1.5,
  relaxed: 1.6,
  /** Figma body large 18 → 28.8 */
  bodyLarge: "1.8rem",
  /** Figma H2 32 → 41.6 */
  h2: "2.6rem",
  /** Figma H1 48 → 60 */
  display: "3.75rem",
  /** Figma CTA ExtraBold 48 → 57.6 */
  cta: "3.6rem",
} as const;

export const letterSpacings = {
  tight: "-0.06rem", // -0.96px @ 16px root
  normal: "0",
  wide: "0.0375rem", // 0.6px — nav / badge / footer labels
  wider: "0.075rem", // 1.2px — section eyebrows
} as const;

export const typography = {
  fontFamilies,
  fontWeights,
  fontSizes,
  lineHeights,
  letterSpacings,
} as const;
