import { createContext, useContext } from "react";
import type { HomeIntroPhase } from "@/lib/homeIntro";

/** Where the YAKA mark visually lives after the intro. */
export type YakaLogoDock = "hero" | "nav";

export type IntroContextValue = {
  phase: HomeIntroPhase;
  /** Hero vs navbar after intro */
  logoDock: YakaLogoDock;
  /** True while FlyingLogo is mid-transfer hero ↔ nav */
  logoTransferring: boolean;
  setLogoDock: (dock: YakaLogoDock) => void;
  setLogoTransferring: (value: boolean) => void;
};

export const IntroContext = createContext<IntroContextValue>({
  phase: "ready",
  logoDock: "hero",
  logoTransferring: false,
  setLogoDock: () => undefined,
  setLogoTransferring: () => undefined,
});

export function useIntroPhase() {
  return useContext(IntroContext);
}
