import { introConfig } from "@/components/intro/introConfig";
import type { AnchorRect } from "@/components/intro/types";

export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < introConfig.mobileBreakpoint;
}

/** Measure any element by id via getBoundingClientRect — never guess. */
export function readAnchorRect(id: string): AnchorRect | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return null;
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
  };
}

export function measureElement(el: Element | null): AnchorRect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return null;
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
  };
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function scrollToProgress(scrollY: number): number {
  const { scrollStart, scrollEnd } = introConfig;
  return clamp((scrollY - scrollStart) / (scrollEnd - scrollStart), 0, 1);
}

/**
 * Wait until all required anchors exist and have non-zero size.
 * Never animates until every DOM rect is measured.
 */
export function waitForRects(
  ids: readonly string[],
  options?: { timeoutMs?: number; intervalMs?: number },
): Promise<Record<string, AnchorRect>> {
  const timeoutMs = options?.timeoutMs ?? 4000;
  const intervalMs = options?.intervalMs ?? 32;

  return new Promise((resolve, reject) => {
    const started = performance.now();

    const tick = () => {
      const result: Record<string, AnchorRect> = {};
      let allReady = true;

      for (const id of ids) {
        const rect = readAnchorRect(id);
        if (!rect) {
          allReady = false;
          break;
        }
        result[id] = rect;
      }

      if (allReady) {
        resolve(result);
        return;
      }

      if (performance.now() - started > timeoutMs) {
        reject(new Error(`Intro anchors not ready: ${ids.join(", ")}`));
        return;
      }

      window.setTimeout(tick, intervalMs);
    };

    tick();
  });
}
