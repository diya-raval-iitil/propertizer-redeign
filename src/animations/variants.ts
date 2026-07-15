import type { Transition, Variants } from "framer-motion";
import { animation } from "@/constants/animation";

const ease = [...animation.ease.standard] as [number, number, number, number];

export const defaultTransition: Transition = {
  duration: animation.duration.normal,
  ease,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: animation.distance.md },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -animation.distance.md },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -animation.distance.md },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: animation.distance.md },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
};

export const zoom: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: animation.stagger.normal,
      delayChildren: 0.08,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: animation.distance.sm },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

export const float: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-6, 6, -6],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const parallax: Variants = {
  rest: { y: 0 },
  scroll: (offset: number = 40) => ({
    y: offset,
    transition: { type: "spring", stiffness: 60, damping: 20 },
  }),
};

export const hoverLift: Variants = {
  rest: { y: 0, scale: 1, boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" },
  hover: {
    y: -8,
    scale: 1.025,
    boxShadow: "0 20px 40px -12px rgba(0, 24, 66, 0.18)",
    transition: { type: "spring", stiffness: 300, damping: 24, mass: 0.8, duration: 0.28 },
  },
};

/** Premium button glow — no lift or scale. */
export const hoverGlow: Variants = {
  rest: {
    filter: "brightness(1)",
    boxShadow: "0 0 0 0 rgba(0, 84, 205, 0)",
  },
  hover: {
    filter: "brightness(1.06)",
    boxShadow: "0 0 28px 0 rgba(0, 84, 205, 0.35)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
      duration: 0.28,
    },
  },
};
