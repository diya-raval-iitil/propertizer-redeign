import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { FloatingLogo } from "@/components/intro/FloatingLogo";
import { Loader } from "@/components/intro/Loader";
import { introConfig } from "@/components/intro/introConfig";
import { IntroContext } from "@/components/intro/useIntro";
import type { AnchorRect, IntroPhase } from "@/components/intro/types";
import { isMobileViewport, scrollToProgress } from "@/components/intro/utils";

type IntroProviderProps = {
  children: ReactNode;
  /** When false, intro is disabled (e.g. legal pages). Defaults to true. */
  enabled?: boolean;
};

function resolveInitialPhase(enabled: boolean): IntroPhase {
  if (!enabled || isMobileViewport()) return "finished";
  return "loading";
}

/**
 * Central intro state machine:
 * loading → flying → hero → scrolling → finished
 *
 * Coordinate pipeline (DOM rect → DOM rect only):
 * Loader Logo Rect → Flying Logo → Hero Anchor → Navbar Anchor
 *
 * Handoff: FloatingLogo mounts at the measured loader rect WHILE the loader
 * is still fading out (loader stays mounted until its exit finishes).
 */
export function IntroProvider({ children, enabled = true }: IntroProviderProps) {
  const [phase, setPhase] = useState<IntroPhase>(() =>
    resolveInitialPhase(enabled),
  );
  const [loaderRect, setLoaderRect] = useState<AnchorRect | null>(null);
  const [loaderMounted, setLoaderMounted] = useState(
    () => enabled && !isMobileViewport(),
  );
  const [isMobile] = useState(() => enabled && isMobileViewport());

  const scrollY = useMotionValue(0);
  const scrollProgress = useTransform(scrollY, (y) => scrollToProgress(y));
  const navbarShift = useTransform(
    scrollProgress,
    [0, 1],
    [0, -introConfig.navbarShiftPx],
  );

  /** Called the instant the loader logo is measured — before fade completes */
  const handleLoaderHandoff = useCallback((rect: AnchorRect) => {
    setLoaderRect(rect);
    setPhase("flying");
  }, []);

  const handleLoaderDismissed = useCallback(() => {
    setLoaderMounted(false);
  }, []);

  const handleFlyComplete = useCallback(() => {
    setPhase("hero");
  }, []);

  useEffect(() => {
    if (!enabled || isMobile) return;
    if (phase === "loading" || phase === "flying") return;

    const onScroll = () => {
      const y = window.scrollY;
      scrollY.set(y);
      const progress = scrollToProgress(y);

      setPhase((current) => {
        if (progress >= 1) return "finished";
        if (progress > 0) return "scrolling";
        if (current === "finished" || current === "scrolling") return "hero";
        return current;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, isMobile, phase, scrollY]);

  useEffect(() => {
    if (!enabled || isMobile) return;
    const locked = phase === "loading" || phase === "flying";
    document.documentElement.classList.toggle("is-intro-locked", locked);
    return () => {
      document.documentElement.classList.remove("is-intro-locked");
    };
  }, [enabled, isMobile, phase]);

  const contentReady =
    !enabled ||
    isMobile ||
    phase === "flying" ||
    phase === "hero" ||
    phase === "scrolling" ||
    phase === "finished";

  const value = useMemo(
    () => ({
      phase,
      loaderRect,
      scrollProgress,
      navbarShift,
      isMobile,
      enabled: enabled && !isMobile,
    }),
    [phase, loaderRect, scrollProgress, navbarShift, isMobile, enabled],
  );

  const showFloating =
    enabled &&
    !isMobile &&
    Boolean(loaderRect) &&
    (phase === "flying" || phase === "hero" || phase === "scrolling");

  return (
    <IntroContext.Provider value={value}>
      {loaderMounted && enabled && !isMobile ? (
        <Loader
          onHandoff={handleLoaderHandoff}
          onDismissed={handleLoaderDismissed}
        />
      ) : null}

      {showFloating ? (
        <FloatingLogo onFlyComplete={handleFlyComplete} />
      ) : null}

      <motion.div
        initial={false}
        animate={{ opacity: contentReady ? 1 : 0 }}
        transition={{
          duration: contentReady ? 0.35 : 0,
          ease: [0.45, 0, 0.55, 1],
        }}
        style={{ pointerEvents: contentReady ? "auto" : "none" }}
        className="relative"
        aria-hidden={!contentReady}
      >
        {children}
      </motion.div>
    </IntroContext.Provider>
  );
}
