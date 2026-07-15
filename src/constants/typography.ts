/** Propertizor typography tokens — sourced from Figma audit */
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

export const fontSizes = {
  xs: "0.625rem", // 10
  sm: "0.75rem", // 12
  base: "0.875rem", // 14
  md: "1rem", // 16
  lg: "1.125rem", // 18
  xl: "1.5rem", // 24
  "2xl": "2rem", // 32
  "3xl": "3rem", // 48
} as const;

export const lineHeights = {
  tight: 1.2,
  snug: 1.3,
  normal: 1.5,
  relaxed: 1.6,
} as const;

export const letterSpacings = {
  tight: "-0.06rem",
  normal: "0",
  wide: "0.0375rem",
  wider: "0.075rem",
} as const;

export const typography = {
  fontFamilies,
  fontWeights,
  fontSizes,
  lineHeights,
  letterSpacings,
} as const;
