"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 280, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 280, damping: 26, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 1100, damping: 45 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 45 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-none");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest("a, button, [data-cursor-hover], input, textarea"));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("cursor-none");
    };
  }, []); // eslint-disable-line

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block">
      {/* Outer ring */}
      <motion.div className="absolute top-0 left-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="rounded-full border"
          animate={{
            width: hovering ? 52 : 36,
            height: hovering ? 52 : 36,
            opacity: hovering ? 1 : 0.6,
            scale: pressed ? 0.8 : 1,
            borderColor: hovering ? "rgba(249,115,22,0.7)" : "rgba(59,130,246,0.6)",
            backgroundColor: hovering ? "rgba(249,115,22,0.06)" : "rgba(59,130,246,0)",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{ marginLeft: -18, marginTop: -18 }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div className="absolute top-0 left-0" style={{ x: dotX, y: dotY }}>
        <motion.div
          className="rounded-full"
          animate={{
            scale: hovering ? 0 : pressed ? 1.6 : 1,
            backgroundColor: hovering ? "#F97316" : "#3B82F6",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          style={{ width: 7, height: 7, marginLeft: -3.5, marginTop: -3.5 }}
        />
      </motion.div>
    </div>
  );
}
