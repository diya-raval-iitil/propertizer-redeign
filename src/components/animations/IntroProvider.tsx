import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { FloatingLogo } from "@/components/animations/FloatingLogo";
import {
  IntroContext,
  type YakaLogoDock,
} from "@/components/animations/introContext";
import { Loader } from "@/components/animations/Loader";
import { easePremium } from "@/animations";
import {
  markHomeIntroCompleted,
  type HomeIntroPhase,
} from "@/lib/homeIntro";

type IntroProviderProps = {
  children: ReactNode;
  /** Skip splash/fly intro (legal pages) — start ready with logo in hero. */
  skipIntro?: boolean;
};

/**
 * Orchestrates: Loader splash (3s) → fly to hero → scroll-dock into navbar.
 */
export function IntroProvider({ children, skipIntro = false }: IntroProviderProps) {
  const [phase, setPhase] = useState<HomeIntroPhase>(
    skipIntro ? "ready" : "loading",
  );
  const [logoDock, setLogoDock] = useState<YakaLogoDock>("hero");
  const [logoTransferring, setLogoTransferring] = useState(false);
  const loaderDoneRef = useRef(false);

  const handleLoaderComplete = useCallback(() => {
    if (loaderDoneRef.current) return;
    loaderDoneRef.current = true;
    setPhase("flying");
  }, []);

  const handleIntroComplete = useCallback(() => {
    markHomeIntroCompleted();
    setPhase("ready");
  }, []);

  useEffect(() => {
    if (skipIntro) {
      markHomeIntroCompleted();
    }
  }, [skipIntro]);

  useEffect(() => {
    const locked = phase === "loading" || phase === "flying";
    document.documentElement.classList.toggle("is-intro-locked", locked);
    return () => {
      document.documentElement.classList.remove("is-intro-locked");
    };
  }, [phase]);

  const contentReady = phase === "ready" || phase === "flying";

  const value = useMemo(
    () => ({
      phase,
      logoDock,
      logoTransferring,
      setLogoDock,
      setLogoTransferring,
    }),
    [phase, logoDock, logoTransferring],
  );

  return (
    <IntroContext.Provider value={value}>
      {!skipIntro && phase === "loading" ? (
        <Loader onComplete={handleLoaderComplete} />
      ) : null}

      {phase === "flying" || phase === "ready" ? (
        <FloatingLogo phase={phase} onIntroComplete={handleIntroComplete} />
      ) : null}

      <motion.div
        initial={false}
        animate={{ opacity: contentReady ? 1 : 0 }}
        transition={{
          duration: contentReady ? 0.4 : 0,
          delay: contentReady ? 0.05 : 0,
          ease: easePremium,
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
