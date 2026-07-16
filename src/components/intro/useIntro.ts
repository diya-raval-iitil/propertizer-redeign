import { createContext, useContext } from "react";
import { motionValue } from "framer-motion";
import type { IntroContextValue } from "@/components/intro/types";

const defaultContext: IntroContextValue = {
  phase: "finished",
  loaderRect: null,
  scrollProgress: motionValue(0),
  navbarShift: motionValue(0),
  isMobile: false,
  enabled: false,
};

export const IntroContext = createContext<IntroContextValue>(defaultContext);

export function useIntro(): IntroContextValue {
  return useContext(IntroContext);
}
