"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FolderCheck, Smile, Building2, Clock, type LucideIcon } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";

type Stat = {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  { icon: FolderCheck, value: 120, suffix: "+", label: "Projects Delivered" },
  { icon: Smile, value: 98, suffix: "%", label: "Client Satisfaction" },
  { icon: Building2, value: 45, suffix: "+", label: "Brands Worldwide" },
  { icon: Clock, value: 7, suffix: "+", label: "Years of Experience" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {Math.round(display)}
      {suffix}
    </span>
  );
}

function StatReveal({ children, index }: { children: ReactNode; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="section-py relative">
      <div className="container-px">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-primary-gradient px-6 py-14 shadow-float sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.22),transparent_45%),radial-gradient(circle_at_85%_90%,rgba(255,255,255,0.16),transparent_45%)]" />
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-10" />

          <div className="relative grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <StatReveal key={stat.label} index={i}>
                  <div className="flex flex-col items-center text-center lg:border-r lg:border-white/15 lg:last:border-r-0">
                    <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="font-heading text-5xl font-bold tracking-tight text-white sm:text-6xl">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-2 text-sm font-medium text-white/75">{stat.label}</p>
                  </div>
                </StatReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
