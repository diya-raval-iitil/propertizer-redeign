/**
 * Intro animation configuration — edit this file when porting to another website.
 *
 * Per-site changes:
 * - `brandLogo`  Full brand lockup used in loader, hero, and scroll-out.
 * - `iconLogo`   Icon-only mark shown in the navbar after scroll completes.
 * - Logo sizes   Keep loader/hero visually balanced (defaults: 140 / 110 / 34).
 * - Timings      Loader duration / fade / fly duration.
 * - Scroll range When the dock animation starts (`scrollStart`) and finishes (`scrollEnd`).
 * - Anchor IDs   Must match empty measure elements in Hero and Navbar.
 */
import brandLogo from "@/assets/logos/yaka_brand.png";
import iconLogo from "@/assets/logos/yaka_logo.png";

export const introConfig = {
  /** Full brand asset — loader, hero, scroll-out source */
  brandLogo,
  /** Icon-only asset — navbar end state */
  iconLogo,

  /** Default sizes — do not exceed these via CSS transforms after loader settle */
  loaderLogoSize: 100,
  heroLogoSize: 70,
  navbarLogoSize: 34,

  loaderDuration: 3200,
  loaderFadeDuration: 600,
  /** Loader logo → hero anchor flight duration (ms) */
  flyDuration: 800,

  scrollStart: 50,
  scrollEnd: 240,

  heroAnchorId: "hero-logo-anchor",
  navbarAnchorId: "navbar-logo-anchor",
  /** DOM id on the loader logo <img> — measured for seamless handoff */
  loaderLogoId: "intro-loader-logo",

  /** Viewport width below which the entire intro is skipped */
  mobileBreakpoint: 768,

  /** Loader entrance — scale/blur only during entrance, settles at loaderLogoSize */
  loaderInitialScale: 3.5,
  loaderInitialBlur: 18,

  /** Shimmer track under loader logo */
  shimmerWidth: 80,
  shimmerHeight: 2,
  shimmerDuration: 1.2,

  /** Navbar CTA cluster shift while logo docks (px) */
  navbarShiftPx: 40,

  /** Brand → icon crossfade window within scroll progress (0–1) */
  brandFadeOutStart: 0,
  brandFadeOutEnd: 0.65,
  iconFadeInStart: 0.35,
  iconFadeInEnd: 1,
} as const;

export type IntroConfig = typeof introConfig;
