import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { introConfig } from "@/components/intro/introConfig";
import type { AnchorRect } from "@/components/intro/types";
import { measureElement } from "@/components/intro/utils";

type LoaderProps = {
  /**
   * Fired with the measured loader-logo rect BEFORE fade-out.
   * FloatingLogo must mount at this rect for a seamless handoff.
   */
  onHandoff: (loaderRect: AnchorRect) => void;
  /** Fired after the loader fade-out fully completes */
  onDismissed: () => void;
};

/**
 * Premium fullscreen loader.
 * Entrance: scale/blur/opacity → settles at loaderLogoSize (no oversized settle).
 * Exit: measure logo → handoff → fade (shimmer is infinite x-sweep).
 */
export function Loader({ onHandoff, onDismissed }: LoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const logoRef = useRef<HTMLImageElement>(null);
  const handedOffRef = useRef(false);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    onDismissed();
  }, [onDismissed]);

  const handoff = useCallback(() => {
    if (handedOffRef.current) return;
    const rect =
      measureElement(logoRef.current) ??
      measureElement(document.getElementById(introConfig.loaderLogoId));
    if (!rect) return;
    handedOffRef.current = true;
    onHandoff(rect);
  }, [onHandoff]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => {
      // 1) Measure + handoff FIRST (FloatingLogo mounts at this exact rect)
      handoff();
      // 2) Then fade the loader out on top of the flying logo
      setVisible(false);
    }, introConfig.loaderDuration);

    const fallbackTimer = window.setTimeout(
      () => {
        handoff();
        dismiss();
      },
      introConfig.loaderDuration + introConfig.loaderFadeDuration + 200,
    );

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [handoff, dismiss]);

  if (!mounted || typeof document === "undefined") return null;

  const reduce = Boolean(prefersReducedMotion);
  const fadeSec = introConfig.loaderFadeDuration / 1000;

  return createPortal(
    <AnimatePresence mode="wait" onExitComplete={dismiss}>
      {visible ? (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduce ? 0.15 : fadeSec,
            ease: [0.45, 0, 0.55, 1],
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[var(--color-white)]"
          role="status"
          aria-live="polite"
          aria-label="Loading"
        >
          <div className="relative flex flex-col items-center gap-8">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,84,205,0.18) 0%, rgba(111,251,190,0.08) 45%, transparent 70%)",
              }}
              aria-hidden
            />

            <motion.div
              className="relative z-10 flex flex-col items-center gap-8"
              initial={
                reduce
                  ? false
                  : {
                      scale: introConfig.loaderInitialScale,
                      opacity: 0,
                      filter: `blur(${introConfig.loaderInitialBlur}px)`,
                    }
              }
              animate={
                reduce
                  ? { opacity: 1 }
                  : {
                      scale: 1,
                      opacity: 1,
                      filter: "blur(0px)",
                    }
              }
              transition={{
                duration: reduce ? 0.2 : 0.85,
                ease: [0.45, 0, 0.55, 1],
              }}
            >
              <img
                ref={logoRef}
                id={introConfig.loaderLogoId}
                src={introConfig.brandLogo}
                alt=""
                width={introConfig.loaderLogoSize}
                height={introConfig.loaderLogoSize}
                className="object-contain"
                style={{
                  width: introConfig.loaderLogoSize,
                  height: introConfig.loaderLogoSize,
                  maxWidth: introConfig.loaderLogoSize,
                  maxHeight: introConfig.loaderLogoSize,
                }}
                decoding="async"
                aria-hidden
              />

              {/* Shimmer: parent track + child sweeping via x only */}
              <div
                className="relative overflow-hidden rounded-full bg-[rgba(0,24,66,0.1)]"
                style={{
                  width: introConfig.shimmerWidth,
                  height: introConfig.shimmerHeight,
                }}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    width: "40%",
                    height: "100%",
                    background:
                      "linear-gradient(90deg, transparent, #0054CD, #6FFBBE, transparent)",
                  }}
                  animate={reduce ? undefined : { x: ["-120%", "220%"] }}
                  transition={{
                    duration: introConfig.shimmerDuration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
