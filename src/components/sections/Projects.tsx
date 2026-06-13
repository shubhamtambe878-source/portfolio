"use client";

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/data";

function ProjectCard({
  project,
  onClick,
}: {
  project: typeof projects[0];
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "800px" }}
      className="group relative cursor-pointer rounded-3xl overflow-hidden"
    >
      {/* Card background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <div className="relative glass-card rounded-3xl p-7 h-full transition-all duration-300 group-hover:border-electric-500/25"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between mb-6">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: `${project.accentColor}15`, border: `1px solid ${project.accentColor}30` }}
          >
            {project.icon}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-subtle">{project.year}</span>
            <motion.svg
              className="w-5 h-5 text-muted group-hover:text-electric-400 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ x: 0, y: 0 }}
              whileHover={{ x: 2, y: -2 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </motion.svg>
          </div>
        </div>

        {/* Thumbnail area — live screenshot */}
        <div
          className="relative h-44 rounded-2xl mb-6 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${project.accentColor}20, ${project.accentColor}08)` }}
        >
          {/* Screenshot */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Subtle dark gradient for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-space/70 via-transparent to-transparent" />

          {/* Category pill */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg backdrop-blur-sm"
              style={{ background: `${project.accentColor}30`, color: "#fff", border: `1px solid ${project.accentColor}40` }}
            >
              {project.category}
            </span>
          </div>

          {/* Hover overlay with "View Details" */}
          <div className="absolute inset-0 bg-space/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <span className="text-sm font-semibold text-ink flex items-center gap-2">
              View Details
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </div>

        {/* Content */}
        <h3 className="font-heading font-bold text-xl text-ink mb-2">{project.title}</h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-3">{project.description}</p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mt-5">
          {project.highlights.slice(0, 3).map((h) => (
            <span key={h} className="skill-tag text-xs">{h}</span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs text-subtle font-mono">{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: typeof projects[0];
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[500] bg-space/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl glass-card rounded-3xl overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar"
        >
          {/* Modal header visual — screenshot */}
          <div className="relative h-56 flex items-end p-6 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.thumbnail}
              alt={`${project.title} screenshot`}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-space via-space/50 to-space/10" />

            <div className="relative z-10 flex items-end gap-4 w-full">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{ background: `${project.accentColor}20`, border: `1px solid ${project.accentColor}35` }}
              >
                {project.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono" style={{ color: project.accentColor }}>{project.category}</p>
                <h3 className="font-heading font-bold text-2xl text-ink">{project.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="text-muted hover:text-ink transition-colors p-2 rounded-xl hover:bg-electric-500/10"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Modal body */}
          <div className="p-6 sm:p-8">
            <p className="text-muted leading-relaxed">{project.longDescription}</p>

            {/* Highlights */}
            <div className="mt-6">
              <h4 className="text-xs font-mono text-subtle uppercase tracking-wider mb-3">Key Highlights</h4>
              <div className="grid grid-cols-2 gap-2">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm text-ink">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.accentColor }} />
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech tags */}
            <div className="mt-6">
              <h4 className="text-xs font-mono text-subtle uppercase tracking-wider mb-3">Built With</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 mt-8">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 group relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-sm text-white overflow-hidden transition-all duration-300"
                style={{ background: `linear-gradient(135deg, ${project.accentColor}CC, ${project.accentColor})` }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Live Site
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="section-py relative overflow-hidden bg-space">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark opacity-15" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/15 to-transparent" />
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-electric-700/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-torch-600/6 rounded-full blur-[120px]" />

      <div className="container-px relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 inline-block"
          >
            Selected Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-ink"
          >
            Things I've{" "}
            <span className="text-gradient-torch">shipped</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base text-muted max-w-2xl mx-auto"
          >
            Real products. Real users. Built from concept to deployment.
            Click any project to explore it.
          </motion.p>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted mb-4">More projects on GitHub →</p>
          <a
            href="https://github.com/shubhamtambe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-ink electric-border hover:bg-electric-500/10 transition-all duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View GitHub
          </a>
        </motion.div>
      </div>

      {/* Project modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
