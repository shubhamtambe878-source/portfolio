"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Wraps the app in Lenis smooth scrolling and drives its RAF loop through
 * the GSAP ticker so ScrollTrigger animations stay perfectly in sync with
 * the smoothed scroll position.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  // ReactLenis exposes the underlying instance via ref.current.lenis
  const lenisRef = useRef<{ lenis?: { raf: (t: number) => void; on: Function; off: Function } } | null>(
    null
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const lenis = lenisRef.current?.lenis;
    const onScroll = () => ScrollTrigger.update();
    lenis?.on?.("scroll", onScroll);

    return () => {
      gsap.ticker.remove(update);
      lenis?.off?.("scroll", onScroll);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef as never}
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        autoRaf: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
