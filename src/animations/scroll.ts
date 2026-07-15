import type { MotionProps } from "framer-motion";

/** Default whileInView settings for section reveals */
export const scrollRevealProps: MotionProps = {
  initial: "hidden",
  whileInView: "visible",
  viewport: {
    once: true,
    amount: 0.2,
  },
};

export const scrollSettings = {
  offset: 24,
  amount: 0.2,
  once: true,
} as const;

/** Prefer Framer Motion + Lenis sync over CSS scroll-behavior */
export const preferLenisOverCssSmooth = true;
