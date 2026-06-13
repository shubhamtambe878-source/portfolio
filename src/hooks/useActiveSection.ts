"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is most prominently in the viewport.
 * Used to auto-highlight the matching navbar link while scrolling.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    const visibility = new Map<string, number>();
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let best = "";
          let bestRatio = 0;
          ids.forEach((candidate) => {
            const ratio = visibility.get(candidate) ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = candidate;
            }
          });

          if (best && bestRatio > 0) setActive(best);
        },
        { threshold: [0.1, 0.25, 0.5, 0.75], rootMargin: "-15% 0px -50% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(",")]);

  return active;
}
