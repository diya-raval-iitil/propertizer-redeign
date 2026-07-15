import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useIntersection } from "@/hooks/useIntersection";

type UseCountUpOptions = {
  target: number;
  duration?: number;
  enabled?: boolean;
};

/**
 * Count-up when the element enters the viewport. Plays once. Respects reduced motion.
 */
export function useCountUp({
  target,
  duration = 1.75,
  enabled = true,
}: UseCountUpOptions) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useIntersection(ref, { once: true, threshold: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (!enabled || !inView || hasPlayed.current) return;

    if (prefersReducedMotion) {
      setValue(target);
      hasPlayed.current = true;
      return;
    }

    hasPlayed.current = true;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, enabled, inView, prefersReducedMotion, target]);

  return { ref, value };
}
