"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

/**
 * Returns a callback that smoothly scrolls to a section by id using Lenis,
 * with a graceful fallback to native scrolling if Lenis isn't ready.
 */
export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const selector = id.startsWith("#") ? id : `#${id}`;
      if (lenis) {
        lenis.scrollTo(selector, { offset: -72, duration: 1.4 });
      } else if (typeof document !== "undefined") {
        document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );
}
