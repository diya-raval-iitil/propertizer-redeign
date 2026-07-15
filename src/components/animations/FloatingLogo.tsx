import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrandMark } from "@/components/animations/BrandMark";
import { useIntroPhase } from "@/components/animations/introContext";
import {
  YAKA_DOCK_SCROLL_PX,
  YAKA_HERO_ANCHOR_ID,
  YAKA_HERO_LOGO_SIZE,
  YAKA_LOGO_SIZE,
  YAKA_NAV_ANCHOR_ID,
  YAKA_NAV_LOGO_SIZE,
} from "@/components/animations/yakaLogo";
import type { HomeIntroPhase } from "@/lib/homeIntro";
import { easePremium } from "@/animations";

type FloatingLogoProps = {
  phase: HomeIntroPhase;
  onIntroComplete: () => void;
};

type Rect = { x: number; y: number; width: number; height: number };
type TransferMode = "intro" | "to-nav" | "to-hero" | null;

function readRect(id: string): Rect | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return null;
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}

function viewportCenter(vw: number, vh: number): Rect {
  const w = YAKA_LOGO_SIZE + 16;
  const h = YAKA_LOGO_SIZE + 28;
  return {
    x: vw / 2 - w / 2,
    y: vh / 2 - h / 2,
    width: w,
    height: h,
  };
}

/**
 * Splash center → Hero, then Hero ↔ Navbar after 50px scroll.
 */
export function FloatingLogo({ phase, onIntroComplete }: FloatingLogoProps) {
  const prefersReducedMotion = useReducedMotion();
  const { logoDock, setLogoDock, setLogoTransferring } = useIntroPhase();

  const [vw, setVw] = useState(0);
  const [vh, setVh] = useState(0);
  const [transfer, setTransfer] = useState<TransferMode>(null);
  const [from, setFrom] = useState<Rect | null>(null);
  const [to, setTo] = useState<Rect | null>(null);

  const introDoneRef = useRef(false);
  const transferLockRef = useRef(false);

  const measureViewport = useCallback(() => {
    if (typeof window === "undefined") return;
    setVw(window.innerWidth);
    setVh(window.innerHeight);
  }, []);

  useLayoutEffect(() => {
    measureViewport();
    window.addEventListener("resize", measureViewport, { passive: true });
    return () => window.removeEventListener("resize", measureViewport);
  }, [measureViewport]);

  /** Intro flight: viewport center → hero top-right */
  useEffect(() => {
    if (phase !== "flying") return;

    if (prefersReducedMotion) {
      return;
    }

    setTransfer("intro");
    measureViewport();

    const apply = () => {
      const hero = readRect(YAKA_HERO_ANCHOR_ID);
      if (hero) setTo(hero);
      if (typeof window !== "undefined") {
        setFrom(viewportCenter(window.innerWidth, window.innerHeight));
      }
    };

    apply();
    const t1 = window.setTimeout(apply, 50);
    const t2 = window.setTimeout(apply, 160);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [phase, measureViewport, prefersReducedMotion]);

  const finishIntro = useCallback(() => {
    if (introDoneRef.current) return;
    introDoneRef.current = true;
    setTransfer(null);
    setLogoDock("hero");
    setLogoTransferring(false);
    onIntroComplete();
  }, [onIntroComplete, setLogoDock, setLogoTransferring]);

  useEffect(() => {
    if (phase !== "flying") return;
    if (prefersReducedMotion) {
      finishIntro();
    }
  }, [phase, prefersReducedMotion, finishIntro]);

  /** Scroll dock hero ↔ nav */
  useEffect(() => {
    if (phase !== "ready") return;

    const onScroll = () => {
      if (transferLockRef.current) return;
      const past = window.scrollY > YAKA_DOCK_SCROLL_PX;

      if (past && logoDock === "hero") {
        const hero = readRect(YAKA_HERO_ANCHOR_ID);
        if (!hero) {
          setLogoDock("nav");
          return;
        }
        transferLockRef.current = true;
        setLogoTransferring(true);
        setFrom(hero);
        // Expand nav slot first, then measure destination
        window.requestAnimationFrame(() => {
          const nav =
            readRect(YAKA_NAV_ANCHOR_ID) ??
            ({
              x: window.innerWidth - 56,
              y: 20,
              width: YAKA_NAV_LOGO_SIZE,
              height: YAKA_NAV_LOGO_SIZE,
            } satisfies Rect);
          setTo(nav);
          setTransfer("to-nav");
        });
      } else if (!past && logoDock === "nav") {
        const nav = readRect(YAKA_NAV_ANCHOR_ID);
        const hero = readRect(YAKA_HERO_ANCHOR_ID);
        if (!hero) {
          setLogoDock("hero");
          return;
        }
        transferLockRef.current = true;
        setLogoTransferring(true);
        setFrom(
          nav ?? {
            x: window.innerWidth - 56,
            y: 20,
            width: YAKA_NAV_LOGO_SIZE,
            height: YAKA_NAV_LOGO_SIZE,
          },
        );
        setTo(hero);
        setTransfer("to-hero");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [phase, logoDock, setLogoDock, setLogoTransferring]);

  const handleTransferComplete = useCallback(() => {
    if (transfer === "intro") {
      finishIntro();
      return;
    }
    if (transfer === "to-nav") {
      setLogoDock("nav");
    } else if (transfer === "to-hero") {
      setLogoDock("hero");
    }
    setTransfer(null);
    setLogoTransferring(false);
    transferLockRef.current = false;
  }, [transfer, finishIntro, setLogoDock, setLogoTransferring]);

  if (!transfer || !from || !to || vh === 0 || vw === 0) {
    return null;
  }

  const showCaption = transfer === "intro" || transfer === "to-hero";
  const isDockTransfer = transfer === "to-nav" || transfer === "to-hero";

  return (
    <motion.div
      className="pointer-events-none fixed z-[60] overflow-visible"
      initial={{
        left: from.x,
        top: from.y,
        width: from.width,
        height: from.height,
        opacity: 1,
      }}
      animate={{
        left: to.x,
        top: to.y,
        width: to.width,
        height: to.height,
        opacity: 1,
      }}
      transition={{
        duration: prefersReducedMotion ? 0.15 : transfer === "intro" ? 0.9 : 0.62,
        ease: easePremium,
      }}
      onAnimationComplete={handleTransferComplete}
    >
      <div className="flex h-full w-full flex-col items-center justify-start">
        <BrandMark
          size={isDockTransfer ? YAKA_HERO_LOGO_SIZE : YAKA_LOGO_SIZE}
          showCaption={showCaption}
          compact
          fillContainer={isDockTransfer}
          captionClassName="text-xs leading-4"
        />
      </div>
    </motion.div>
  );
}
