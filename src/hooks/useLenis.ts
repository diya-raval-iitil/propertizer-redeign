import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Global Lenis smooth scroll, synced with requestAnimationFrame.
 * Compatible with Framer Motion scroll-linked animations.
 */
export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let frameId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);
    document.documentElement.classList.add("lenis");

    return () => {
      cancelAnimationFrame(frameId);
      document.documentElement.classList.remove("lenis");
      lenis.destroy();
    };
  }, [enabled]);
}
