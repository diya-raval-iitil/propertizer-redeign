import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandMark } from "@/components/animations/BrandMark";
import { YAKA_LOGO_SIZE } from "@/components/animations/yakaLogo";
import { easePremium } from "@/animations";

type LoaderProps = {
  onComplete: () => void;
};

/** Splash stays visible for 3s, then fades into the fly-to-hero phase. */
const VISIBLE_MS = 3000;
const EXIT_MS = 480;

/** Full-screen YAKA intro splash — once per full page load. */
export function Loader({ onComplete }: LoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => setVisible(false), VISIBLE_MS);
    const fallbackTimer = window.setTimeout(finish, VISIBLE_MS + EXIT_MS + 200);
    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [finish]);

  if (!mounted || typeof document === "undefined") {
    return null;
  }

  const reduce = Boolean(prefersReducedMotion);

  return createPortal(
    <AnimatePresence mode="wait" onExitComplete={finish}>
      {visible ? (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduce ? 0.2 : EXIT_MS / 1000,
            ease: easePremium,
          }}
          className="fixed inset-0 flex items-center justify-center bg-[var(--color-white)]"
          style={{ zIndex: 99999 }}
          role="status"
          aria-live="polite"
          aria-label="Loading A YAKA Brand"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.55, ease: easePremium }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <BrandMark
              size={YAKA_LOGO_SIZE}
              showCaption
              tone="light"
              captionClassName="text-base leading-6"
            />

            {/* Infinite shimmer loading bar */}
            <div className="h-[3px] w-28 overflow-hidden rounded-full bg-[rgba(0,24,66,0.1)]">
              <motion.div
                className="h-full w-1/2 rounded-full"
                animate={reduce ? { opacity: 0.5 } : { x: ["-120%", "220%"] }}
                transition={{
                  duration: 1.05,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #0054CD, #6FFBBE, transparent)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
