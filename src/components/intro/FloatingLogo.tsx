import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import { introConfig } from "@/components/intro/introConfig";
import { useIntro } from "@/components/intro/useIntro";
import type { AnchorRect } from "@/components/intro/types";
import { lerp, readAnchorRect, waitForRects } from "@/components/intro/utils";

type FloatingLogoProps = {
  onFlyComplete: () => void;
};

/**
 * Fixed overlay logo.
 * Pipeline: Loader Logo Rect → Hero Anchor Rect → Navbar Anchor Rect
 * Never guesses coordinates. Never starts until all required rects are measured.
 */
export function FloatingLogo({ onFlyComplete }: FloatingLogoProps) {
  const { phase, loaderRect, scrollProgress } = useIntro();

  const left = useMotionValue(0);
  const top = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);

  const brandOpacity = useTransform(
    scrollProgress,
    [introConfig.brandFadeOutStart, introConfig.brandFadeOutEnd],
    [1, 0],
  );
  const iconOpacity = useTransform(
    scrollProgress,
    [introConfig.iconFadeInStart, introConfig.iconFadeInEnd],
    [0, 1],
  );

  const flyDoneRef = useRef(false);
  const controlsRef = useRef<AnimationPlaybackControls[]>([]);
  const [ready, setReady] = useState(false);

  const stopControls = useCallback(() => {
    controlsRef.current.forEach((c) => c.stop());
    controlsRef.current = [];
  }, []);

  const applyRect = useCallback(
    (rect: AnchorRect) => {
      left.set(rect.left);
      top.set(rect.top);
      width.set(rect.width);
      height.set(rect.height);
    },
    [left, top, width, height],
  );

  const syncScrollDock = useCallback(() => {
    const hero = readAnchorRect(introConfig.heroAnchorId);
    const nav = readAnchorRect(introConfig.navbarAnchorId);
    if (!hero || !nav) return;

    const progress = scrollProgress.get();
    if (progress <= 0) {
      applyRect(hero);
      return;
    }

    left.set(lerp(hero.left, nav.left, progress));
    top.set(lerp(hero.top, nav.top, progress));
    width.set(lerp(hero.width, nav.width, progress));
    height.set(lerp(hero.height, nav.height, progress));
  }, [scrollProgress, applyRect, left, top, width, height]);

  /** Flying: mount at loaderRect immediately, then fly only after anchors exist */
  useLayoutEffect(() => {
    if (phase !== "flying") return;
    if (!loaderRect) return;

    let cancelled = false;
    flyDoneRef.current = false;

    // Instant handoff — same pixels as the loader logo
    applyRect(loaderRect);
    setReady(true);

    const run = async () => {
      try {
        await waitForRects([
          introConfig.heroAnchorId,
          introConfig.navbarAnchorId,
        ]);
        if (cancelled) return;

        const hero = readAnchorRect(introConfig.heroAnchorId);
        if (!hero) return;

        stopControls();
        const duration = introConfig.flyDuration / 1000;
        const ease: [number, number, number, number] = [0.45, 0, 0.55, 1];

        const anims = [
          animate(left, hero.left, { duration, ease }),
          animate(top, hero.top, { duration, ease }),
          animate(width, hero.width, { duration, ease }),
          animate(height, hero.height, { duration, ease }),
        ];
        controlsRef.current = anims;

        await Promise.all(anims);
        if (cancelled || flyDoneRef.current) return;
        flyDoneRef.current = true;
        onFlyComplete();
      } catch {
        // Anchors never appeared — fail closed (logo stays at loader rect)
      }
    };

    void run();

    return () => {
      cancelled = true;
      stopControls();
    };
  }, [
    phase,
    loaderRect,
    applyRect,
    left,
    top,
    width,
    height,
    onFlyComplete,
    stopControls,
  ]);

  /** Hero hold + scroll dock — only measured anchors */
  useEffect(() => {
    if (phase !== "hero" && phase !== "scrolling") return;

    setReady(true);
    syncScrollDock();

    const onScrollOrResize = () => syncScrollDock();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [phase, syncScrollDock]);

  if (phase === "loading" || phase === "finished") return null;
  if (!ready) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[60] will-change-[left,top,width,height]"
      style={{ left, top, width, height }}
      aria-hidden
    >
      <div className="relative size-full">
        <motion.img
          src={introConfig.brandLogo}
          alt=""
          className="absolute inset-0 size-full object-contain"
          style={{ opacity: phase === "flying" ? 1 : brandOpacity }}
          decoding="async"
          draggable={false}
        />
        <motion.img
          src={introConfig.iconLogo}
          alt=""
          className="absolute inset-0 size-full object-contain"
          style={{ opacity: phase === "flying" ? 0 : iconOpacity }}
          decoding="async"
          draggable={false}
        />
      </div>
    </motion.div>
  );
}
