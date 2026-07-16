import type { MotionValue } from "framer-motion";

/** Centralized intro state machine phases */
export type IntroPhase =
  | "loading"
  | "flying"
  | "hero"
  | "scrolling"
  | "finished";

/** DOM-measured rectangle — only valid coordinate source */
export type AnchorRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type IntroContextValue = {
  phase: IntroPhase;
  /** Measured loader logo rect — flying start. Null until loader finishes. */
  loaderRect: AnchorRect | null;
  /** 0–1 scroll-driven dock progress (scrollStart → scrollEnd) */
  scrollProgress: MotionValue<number>;
  /** Navbar right-cluster horizontal offset (px, negative = left) */
  navbarShift: MotionValue<number>;
  isMobile: boolean;
  enabled: boolean;
};
