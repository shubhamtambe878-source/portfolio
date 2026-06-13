"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { skills } from "@/lib/data";

const categoryColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  "Frontend Development": {
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.25)",
    text: "#60A5FA",
    dot: "#3B82F6",
  },
  "Backend & APIs": {
    bg: "rgba(249,115,22,0.08)",
    border: "rgba(249,115,22,0.25)",
    text: "#FB923C",
    dot: "#F97316",
  },
  "Data & Cloud": {
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.25)",
    text: "#A78BFA",
    dot: "#8B5CF6",
  },
  "AI & Tools": {
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.25)",
    text: "#34D399",
    dot: "#10B981",
  },
};

const categoryIcons: Record<string, string> = {
  "Frontend Development": "🎨",
  "Backend & APIs": "⚙️",
  "Data & Cloud": "☁️",
  "AI & Tools": "🧠",
};

function SkillCategory({
  category,
  items,
  index,
}: {
  category: string;
  items: string[];
  index: number;
}) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const colors = categoryColors[category] ?? categoryColors["AI & Tools"];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-3xl p-6 hover:border-electric-500/20 transition-all duration-300 group"
      style={{ border: `1px solid ${colors.border}` }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
        >
          {categoryIcons[category]}
        </div>
        <div>
          <h3 className="font-heading font-bold text-ink text-sm">{category}</h3>
          <p className="text-xs" style={{ color: colors.text }}>{items.length} skills</p>
        </div>
      </div>

      {/* Skills as interactive tags */}
      <div className="flex flex-wrap gap-2">
        {items.map((skill, i) => (
          <motion.button
            key={skill}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.1 + i * 0.04, duration: 0.4 }}
            onHoverStart={() => setActiveSkill(skill)}
            onHoverEnd={() => setActiveSkill(null)}
            className="relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200"
            style={{
              background: activeSkill === skill ? colors.bg : "rgba(255,255,255,0.04)",
              border: `1px solid ${activeSkill === skill ? colors.border : "rgba(255,255,255,0.08)"}`,
              color: activeSkill === skill ? colors.text : "#94A3B8",
              transform: activeSkill === skill ? "scale(1.05)" : "scale(1)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-opacity duration-200"
              style={{
                background: colors.dot,
                opacity: activeSkill === skill ? 1 : 0.4,
              }}
            />
            {skill}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

const orbitingSkills = [
  { label: "React", angle: 0, radius: 1, color: "#3B82F6" },
  { label: "Next.js", angle: 60, radius: 0.85, color: "#8B5CF6" },
  { label: "TypeScript", angle: 120, radius: 1, color: "#60A5FA" },
  { label: "Node.js", angle: 180, radius: 0.9, color: "#10B981" },
  { label: "Tailwind", angle: 240, radius: 0.85, color: "#06B6D4" },
  { label: "UI/UX", angle: 300, radius: 1, color: "#F97316" },
];

export function Skills() {
  return (
    <section id="skills" className="section-py relative overflow-hidden bg-space">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark opacity-15" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/15 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-torch-600/6 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-electric-600/8 rounded-full blur-[100px]" />

      <div className="container-px relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 inline-block"
          >
            Tech Arsenal
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-ink"
          >
            Tools I use to build{" "}
            <span className="text-gradient-blue">the impossible</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base text-muted max-w-2xl mx-auto"
          >
            From pixel-perfect UIs to robust backends — I&apos;ve got the full stack covered to ship modern, polished products.
          </motion.p>
        </div>

        {/* Central orb visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-16"
        >
          <div className="relative w-60 h-60 sm:w-72 sm:h-72">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-electric-500/15 animate-spin-slow" />
            <div className="absolute inset-4 rounded-full border border-torch-500/10 animate-spin-reverse" />
            <div className="absolute inset-8 rounded-full border border-electric-500/20" />

            {/* Center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full electric-border bg-navy-800 flex flex-col items-center justify-center shadow-electric">
                <span className="text-3xl sm:text-4xl font-mono text-electric-400">&lt;/&gt;</span>
                <p className="text-[10px] text-electric-400 font-mono mt-1 tracking-wider">FULL STACK</p>
              </div>
            </div>

            {/* Orbiting nodes */}
            {orbitingSkills.map((skill, i) => {
              const angleRad = (skill.angle * Math.PI) / 180;
              const r = 42 * skill.radius;
              // Round to fixed precision so SSR and client markup match (avoids hydration mismatch)
              const cx = (50 + r * Math.cos(angleRad)).toFixed(2);
              const cy = (50 + r * Math.sin(angleRad)).toFixed(2);
              return (
                <div
                  key={skill.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${cx}%`, top: `${cy}%` }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2 + i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.4,
                    }}
                  >
                    <div
                      className="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                      style={{
                        background: `${skill.color}15`,
                        border: `1px solid ${skill.color}35`,
                        color: skill.color,
                      }}
                    >
                      {skill.label}
                    </div>
                  </motion.div>
                </div>
              );
            })}

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-electric-600/5 blur-xl" />
          </div>
        </motion.div>

        {/* Skill category grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {Object.entries(skills).map(([category, items], i) => (
            <SkillCategory key={category} category={category} items={items} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
