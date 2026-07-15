import type { MotionProps } from "framer-motion";
import { animation } from "@/constants/animation";

/** Default whileInView settings for section reveals (use in Phase 1+) */
export const scrollRevealProps: MotionProps = {
  initial: "hidden",
  whileInView: "visible",
  viewport: {
    once: true,
    amount: 0.25,
    margin: "0px 0px -64px 0px",
  },
};

export const scrollSettings = {
  offset: animation.distance.md,
  amount: 0.25,
  once: true,
} as const;

/** Prefer Framer Motion + Lenis sync over CSS scroll-behavior */
export const preferLenisOverCssSmooth = true;
