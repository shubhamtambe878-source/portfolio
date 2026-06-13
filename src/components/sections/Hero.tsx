"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { siteConfig, techStack } from "@/lib/data";

const MorphingCore = dynamic(() => import("@/components/3d/MorphingCore"), { ssr: false });

const ROLES = siteConfig.roles;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 2.0 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const headlineWord = {
  hidden: { opacity: 0, y: 60, rotateX: -35 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 600], [0, -80]);

  // Cycle roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Keep a global mouse ref for the 3D canvas (cheap)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Portrait 3D rotation — only while hovering over the card itself
  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -16, y: px * 18 });
  };

  const resetPortrait = () => {
    setHovering(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 bg-space" />
      <div className="absolute inset-0 bg-grid-dark opacity-40" />
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-electric-700/12 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-torch-600/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute top-0 right-0 w-72 h-72 bg-electric-600/8 rounded-full blur-[120px]" />

      <div className="container-px relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">

          {/* ── LEFT: Text ── */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col min-w-0">
            <motion.div variants={fadeUp}>
              <span className="eyebrow">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for opportunities
              </span>
            </motion.div>

            {/* Headline */}
            <div className="mt-6 overflow-hidden perspective-1000">
              <motion.h1 className="font-heading font-bold leading-[1.03] tracking-tighter text-ink">
                <motion.span variants={headlineWord} className="block text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                  Building Digital
                </motion.span>
                <motion.span variants={headlineWord} className="block text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                  Experiences That
                </motion.span>
                <motion.span variants={headlineWord} className="block text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                  <span className="text-gradient-mixed animate-gradient-x">Feel Different.</span>
                </motion.span>
              </motion.h1>
            </div>

            {/* Role switcher */}
            <motion.div variants={fadeUp} className="mt-5 flex items-center gap-3 h-7">
              <span className="text-sm font-medium text-muted">I am a</span>
              <div className="relative h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -28, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-sm font-semibold text-electric-400"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Subheadline */}
            <motion.p variants={fadeUp} className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m a{" "}
              <span className="text-ink font-medium">full-stack developer</span> &{" "}
              <span className="text-ink font-medium">frontend engineer</span> crafting fast,
              pixel-perfect web experiences — from intuitive{" "}
              <span className="text-ink font-medium">UI</span> to robust backends.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="group relative inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:shadow-electric"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-electric-700 to-electric-500 transition-all duration-300 group-hover:scale-105" />
                <span className="relative z-10 flex items-center gap-2">
                  Explore My Work
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>

              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-sm text-ink electric-border hover:bg-electric-500/10 transition-all duration-300"
              >
                Contact Me
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>
            </motion.div>

            {/* Tech marquee */}
            <motion.div variants={fadeUp} className="mt-10 overflow-hidden">
              <p className="text-xs text-subtle mb-3 font-mono tracking-wider uppercase">Tech Stack</p>
              <div className="flex gap-2 overflow-hidden mask-fade-bottom">
                <div className="flex gap-2 animate-marquee whitespace-nowrap">
                  {[...techStack, ...techStack].map((tech, i) => (
                    <span key={i} className="skill-tag flex-shrink-0">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Portrait ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitY }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* 3D ambient canvas behind portrait */}
            <div className="absolute inset-[-20%] pointer-events-none">
              <MorphingCore mouse={mouse} className="opacity-70" />
            </div>

            {/* Portrait card with hover 3D rotation */}
            <div className="relative perspective-1000">
              <div
                ref={portraitRef}
                onMouseEnter={() => setHovering(true)}
                onMouseMove={handlePortraitMove}
                onMouseLeave={resetPortrait}
                className="relative w-[300px] sm:w-[340px] lg:w-[360px] xl:w-[400px] overflow-hidden rounded-3xl"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovering ? 1.02 : 1})`,
                  transformStyle: "preserve-3d",
                  transition: hovering ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
                  boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 60px rgba(59,130,246,0.2)",
                  border: "1px solid rgba(59,130,246,0.25)",
                }}
              >
                {/* Portrait image — save your headshot to /public/portrait.jpg */}
                <div className="relative aspect-[4/5] bg-gradient-to-b from-navy-700 to-navy-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portrait.jpg?v=2"
                    alt="Shubham Tambe"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (!img.src.includes("portrait.svg")) img.src = "/portrait.svg";
                    }}
                  />

                  {/* Edge vignette — blends the white photo background into the dark card */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: "inset 0 0 60px 20px rgba(3,7,18,0.55), inset 0 0 120px 40px rgba(10,15,30,0.35)",
                    }}
                  />

                  {/* Dynamic light that follows hover */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-overlay"
                    style={{
                      opacity: hovering ? 1 : 0,
                      background: `radial-gradient(circle at ${50 + tilt.y * 2}% ${50 - tilt.x * 2}%, rgba(59,130,246,0.4) 0%, transparent 55%)`,
                    }}
                  />

                  {/* Bottom gradient for the name card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-space via-space/30 to-transparent" />

                  {/* Name card */}
                  <div className="absolute bottom-0 left-0 right-0 p-5" style={{ transform: "translateZ(40px)" }}>
                    <div className="glass-dark rounded-2xl px-4 py-3">
                      <p className="font-heading font-bold text-ink text-sm">{siteConfig.name}</p>
                      <p className="text-xs text-electric-400 mt-0.5">Full-Stack Developer</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-6 glass-dark rounded-2xl px-4 py-2.5 shadow-electric-sm pointer-events-none"
              >
                <p className="text-xs text-muted font-mono">React · Next.js · TS</p>
                <p className="text-sm font-bold text-electric-400 mt-0.5">Frontend Engineer</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-4 -left-6 glass-dark rounded-2xl px-4 py-2.5 shadow-torch-sm pointer-events-none"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-torch-400 animate-pulse" />
                  <p className="text-xs font-semibold text-torch-400">Full-Stack Builder</p>
                </div>
                <p className="text-xs text-muted mt-0.5 font-mono">From UI to API</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-1/2 -right-8 -translate-y-1/2 glass-dark rounded-xl p-2.5 pointer-events-none"
              >
                <div className="flex flex-col items-center gap-1">
                  <span className="text-base font-mono text-electric-400">&lt;/&gt;</span>
                  <p className="text-[10px] text-electric-400 font-mono">DEV</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-muted hover:text-ink transition-colors group"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-current/30 flex justify-center pt-1.5 group-hover:border-electric-400/50 transition-colors">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-electric-400"
          />
        </div>
      </motion.button>
    </section>
  );
}
