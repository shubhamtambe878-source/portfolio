"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useRef, useEffect } from "react";
import { achievements } from "@/lib/data";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 15 });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, { duration: 2, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [inView, value, mv]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(v)}${suffix}`;
      }
    });
    return unsub;
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function Achievements() {
  return (
    <section className="section-py relative overflow-hidden bg-navy-800">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-dark opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-space via-navy-800 to-space" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/20 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-electric-600/5 rounded-full blur-3xl" />

      <div className="container-px relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 inline-block"
          >
            By The Numbers
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-ink"
          >
            Proof is in the{" "}
            <span className="text-gradient-mixed">output</span>
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative glass-card rounded-3xl p-7 text-center overflow-hidden transition-all duration-300 hover:shadow-electric-sm"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-electric-600/5 to-torch-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-electric-500/5 rounded-bl-3xl" />

              <div className="relative z-10">
                <div className="font-heading font-bold text-5xl sm:text-6xl text-gradient-blue tabular-nums">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </div>
                <div className="mt-3 font-heading font-semibold text-ink text-sm">
                  {item.label}
                </div>
                <div className="mt-1.5 text-xs text-muted">
                  {item.description}
                </div>
              </div>

              {/* Subtle line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-transparent via-electric-500/40 to-transparent group-hover:w-24 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="font-heading italic text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            "The best way to predict the future is to{" "}
            <span className="text-ink font-semibold not-italic">build it.</span>"
          </p>
          <p className="text-xs text-subtle font-mono mt-3 tracking-wider">
            — Shubham's engineering philosophy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
