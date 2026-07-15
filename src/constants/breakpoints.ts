/** Propertizor breakpoints — sourced from Figma audit + Phase 0 plan */
export const breakpoints = {
  mobile: 390,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
} as const;

export const mediaQueries = {
  mobile: `(min-width: ${breakpoints.mobile}px)`,
  tablet: `(min-width: ${breakpoints.tablet}px)`,
  laptop: `(min-width: ${breakpoints.laptop}px)`,
  desktop: `(min-width: ${breakpoints.desktop}px)`,
} as const;

export type BreakpointToken = keyof typeof breakpoints;
