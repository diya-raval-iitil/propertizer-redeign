/** Propertizor border-radius tokens — sourced from Figma audit */
export const radii = {
  sm: "0.5rem", // 8
  md: "1rem", // 16
  lg: "1.5rem", // 24
  xl: "2.5rem", // 40
  pill: "9999px",
} as const;

export type RadiusToken = keyof typeof radii;
