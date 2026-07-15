import type { Transition } from "framer-motion";
import { animation } from "@/constants/animation";

type EaseTuple = [number, number, number, number];

export const transitions = {
  fast: {
    duration: animation.duration.fast,
    ease: [...animation.ease.standard] as EaseTuple,
  } satisfies Transition,
  normal: {
    duration: animation.duration.normal,
    ease: [...animation.ease.standard] as EaseTuple,
  } satisfies Transition,
  slow: {
    duration: animation.duration.slow,
    ease: [...animation.ease.emphasized] as EaseTuple,
  } satisfies Transition,
  springSoft: {
    type: "spring",
    stiffness: 180,
    damping: 22,
    mass: 0.8,
  } satisfies Transition,
  springSnappy: {
    type: "spring",
    stiffness: 320,
    damping: 28,
  } satisfies Transition,
} as const;
