"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [phase, setPhase] = useState(0);
  const lenis = useLenis();
  const phases = ["Compiling experience...", "Loading components...", "Almost ready..."];

  useEffect(() => {
    lenis?.stop();
    if (typeof window !== "undefined") window.scrollTo(0, 0);

    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1100);

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 14 + 6;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setDone(true), 300);
      }
      setProgress(Math.floor(current));
    }, 100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(interval);
    };
  }, [lenis]);

  useEffect(() => {
    if (done) lenis?.start();
  }, [done, lenis]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-space overflow-hidden"
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-hero-glow" />
          <div className="absolute inset-0 bg-grid-dark opacity-25" />

          {/* Orbs */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-electric-600/10 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-torch-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

          <div className="relative flex flex-col items-center gap-8">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-full border border-electric-500/20 animate-spin-slow" />
              <div className="absolute -inset-7 rounded-full border border-torch-500/10 animate-spin-reverse" />
              <div className="w-16 h-16 flex items-center justify-center rounded-2xl electric-border bg-navy-800">
                <span className="font-heading font-bold text-2xl text-ink">
                  ST<span className="text-electric-400">.</span>
                </span>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-center"
            >
              <p className="font-heading font-semibold text-ink tracking-tight">
                Shubham Tambe
              </p>
              <p className="text-xs text-subtle mt-1 font-mono tracking-widest">
                {phases[phase]}
              </p>
            </motion.div>

            {/* Progress */}
            <div className="flex flex-col items-center gap-2 w-52">
              <div className="w-full h-px bg-navy-600 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-electric-700 to-electric-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-subtle font-mono tabular-nums">{progress}%</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
