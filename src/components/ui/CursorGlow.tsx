"use client";

import { useEffect, useRef } from "react";

/**
 * A soft primary-tinted glow that trails the cursor across the whole page.
 * Uses CSS variables updated inside a rAF tick for cheap, GPU-friendly motion.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (ref.current) {
            ref.current.style.setProperty("--mx", `${tx}px`);
            ref.current.style.setProperty("--my", `${ty}px`);
          }
        });
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
      style={{
        background:
          "radial-gradient(550px circle at var(--mx, 50%) var(--my, 30%), rgba(124,58,237,0.07), transparent 65%)",
      }}
    />
  );
}
