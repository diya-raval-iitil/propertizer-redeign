import { useEffect, useState } from "react";

type SectionMap = Record<string, string>;

/**
 * Tracks which section id is currently in view for nav highlighting.
 * Ready for Phase 1 sticky nav scroll-spy.
 */
export function useScrollSpy(sectionIds: string[], offset = 120) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const handleScroll = () => {
      const positions: SectionMap = {};

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        positions[id] = String(el.getBoundingClientRect().top - offset);
      }

      const sorted = Object.entries(positions)
        .map(([id, top]) => ({ id, top: Number(top) }))
        .filter((item) => item.top <= 0)
        .sort((a, b) => b.top - a.top);

      if (sorted[0]) {
        setActiveId(sorted[0].id);
      } else if (sectionIds[0]) {
        setActiveId(sectionIds[0]);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
