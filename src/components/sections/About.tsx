"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/lib/data";

const timeline = [
  {
    year: "2020",
    title: "Started the Journey",
    desc: "Fell in love with programming. Wrote my first lines of code and realized I could build anything.",
    icon: "🚀",
    color: "#3B82F6",
  },
  {
    year: "2021",
    title: "Learned the Web",
    desc: "Dove into HTML, CSS, JavaScript and React. Started building interfaces and fell for frontend craft.",
    icon: "🎨",
    color: "#8B5CF6",
  },
  {
    year: "2022",
    title: "Full-Stack Development",
    desc: "Mastered React, Next.js, Node.js and APIs. Started shipping real products end-to-end, from UI to backend.",
    icon: "⚡",
    color: "#F97316",
  },
  {
    year: "2023",
    title: "Polished Products & UX",
    desc: "Focused on premium UI, motion design, and performance — building experiences that feel fast and intentional.",
    icon: "✨",
    color: "#10B981",
  },
  {
    year: "2024",
    title: "Hackathons & Shipping",
    desc: "Competed in 5+ hackathons. Won by combining clean engineering with creative frontend. Shipped 3+ live products.",
    icon: "🏆",
    color: "#F59E0B",
  },
  {
    year: "2025",
    title: "Building at Scale",
    desc: "Crafting production-grade full-stack apps and interactive web experiences that make people think differently.",
    icon: "🧩",
    color: "#3B82F6",
  },
];

const identities = [
  { label: "Full-Stack Dev", icon: "⚡", desc: "React, Next.js, Node, APIs" },
  { label: "Frontend Engineer", icon: "🎨", desc: "UI/UX, Tailwind, Motion, 3D" },
  { label: "Problem Solver", icon: "🧩", desc: "System design, clean code" },
  { label: "Hackathon Hacker", icon: "🏆", desc: "48-hour builder mentality" },
];

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.3"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -40 : 40, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className={`flex gap-6 ${index % 2 === 0 ? "flex-row" : "flex-row"}`}
    >
      {/* Line + dot */}
      <div className="flex flex-col items-center">
        <div
          className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-card"
          style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}
        >
          {item.icon}
        </div>
        {index < timeline.length - 1 && (
          <div className="w-px flex-1 mt-2 bg-gradient-to-b from-electric-500/30 to-transparent min-h-[3rem]" />
        )}
      </div>

      {/* Content */}
      <div className="pb-10 flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span
            className="text-xs font-mono font-bold px-2 py-0.5 rounded-md"
            style={{ color: item.color, background: `${item.color}15` }}
          >
            {item.year}
          </span>
          <h3 className="font-heading font-bold text-ink">{item.title}</h3>
        </div>
        <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="section-py relative overflow-hidden bg-space">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-800/30 to-transparent" />

      <div className="container-px relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-6 inline-block"
          >
            My Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-ink"
          >
            From curious coder to{" "}
            <span className="text-gradient-mixed">
              full-stack developer
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-base text-muted max-w-2xl mx-auto leading-relaxed"
          >
            I build things end-to-end — from polished frontends to solid backends. My journey is about
            combining curiosity, engineering, and design to ship experiences that feel different.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* LEFT — identity cards */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-heading font-bold text-xl text-ink mb-6"
            >
              Who I am
            </motion.h3>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {identities.map((id, i) => (
                <motion.div
                  key={id.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="glass-card rounded-2xl p-4 cursor-default hover:border-electric-500/25 transition-all duration-300"
                >
                  <span className="text-2xl">{id.icon}</span>
                  <p className="font-heading font-bold text-ink text-sm mt-2">{id.label}</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{id.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="glass-card rounded-2xl p-6"
            >
              <p className="text-muted text-sm leading-relaxed">
                I believe the best products live at the intersection of{" "}
                <span className="text-ink font-medium">frontend craft</span>,{" "}
                <span className="text-ink font-medium">engineering precision</span>, and{" "}
                <span className="text-ink font-medium">human-centered design</span>. That&apos;s where I live.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-electric-500/20 border border-electric-500/30 flex items-center justify-center text-sm font-bold text-electric-400">
                  ST
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{siteConfig.name}</p>
                  <p className="text-xs text-muted">Full-Stack Developer · India</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — timeline */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-heading font-bold text-xl text-ink mb-8"
            >
              My journey
            </motion.h3>

            <div>
              {timeline.map((item, i) => (
                <TimelineItem key={item.year} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
