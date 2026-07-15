import type { Transition } from "framer-motion";
import {
  buttonHoverTransition,
  durations,
  easePremium,
  hoverTransition,
  modalTransition,
  revealTransition,
  springs,
} from "./motion";

export const transitions = {
  fast: modalTransition,
  hover: hoverTransition,
  buttonHover: buttonHoverTransition,
  modal: modalTransition,
  normal: revealTransition,
  slow: {
    duration: durations.slow,
    ease: easePremium,
  } satisfies Transition,
  springSoft: springs.soft,
  springInteractive: springs.interactive,
} as const;
