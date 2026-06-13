"use client";

import { motion } from "framer-motion";
import { experiments } from "@/lib/data";

const statusColors: Record<string, { bg: string; text: string; dot: string }> = {
  Live: { bg: "rgba(16,185,129,0.12)", text: "#34D399", dot: "#10B981" },
  Shipped: { bg: "rgba(59,130,246,0.12)", text: "#60A5FA", dot: "#3B82F6" },
  Beta: { bg: "rgba(249,115,22,0.12)", text: "#FB923C", dot: "#F97316" },
  Prototype: { bg: "rgba(139,92,246,0.12)", text: "#A78BFA", dot: "#8B5CF6" },
  Concept: { bg: "rgba(100,116,139,0.12)", text: "#94A3B8", dot: "#64748B" },
};

export function Experiments() {
  return (
    <section id="lab" className="section-py relative overflow-hidden bg-space">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark opacity-15" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/15 to-transparent" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-electric-700/6 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-torch-700/5 rounded-full blur-[100px]" />

      <div className="container-px relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 inline-block"
          >
            The Playground
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-ink"
          >
            Experiments &{" "}
            <span className="text-gradient-blue">ideas</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base text-muted max-w-2xl mx-auto"
          >
            Where I test crazy ideas, push the frontend, and build things nobody asked for — yet.
          </motion.p>
        </div>

        {/* Experiments grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {experiments.map((exp, i) => {
            const status = statusColors[exp.status] ?? statusColors.Concept;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-card"
                style={{ borderColor: `${exp.color}20` }}
              >
                {/* Top glow on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, transparent, ${exp.color}, transparent)` }}
                />

                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: `${exp.color}12`, border: `1px solid ${exp.color}25` }}
                  >
                    {exp.tag === "Computer Vision" ? "👁️" :
                     exp.tag === "LLM + RAG" ? "📚" :
                     exp.tag === "AI Agents" ? "🤖" :
                     exp.tag === "Automation" ? "⚙️" :
                     exp.tag === "Voice AI" ? "🎙️" : "✨"}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span
                      className="relative flex h-1.5 w-1.5 items-center justify-center"
                    >
                      {exp.status === "Live" && (
                        <span
                          className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                          style={{ background: status.dot }}
                        />
                      )}
                      <span
                        className="relative inline-flex h-1.5 w-1.5 rounded-full"
                        style={{ background: status.dot }}
                      />
                    </span>
                    <span
                      className="text-xs font-semibold font-mono px-2 py-0.5 rounded-md"
                      style={{ background: status.bg, color: status.text }}
                    >
                      {exp.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-ink mb-2">{exp.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{exp.description}</p>

                {/* Tag */}
                <div className="mt-5">
                  <span
                    className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg"
                    style={{ background: `${exp.color}10`, color: exp.color, border: `1px solid ${exp.color}20` }}
                  >
                    {exp.tag}
                  </span>
                </div>

                {/* Animated corner */}
                <div
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-tl-2xl rounded-br-2xl opacity-20 group-hover:opacity-60 transition-opacity duration-300"
                  style={{ background: exp.color }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 glass-card rounded-2xl px-6 py-4">
            <span className="text-electric-400 text-xl animate-pulse-glow">💡</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-ink">Got an idea?</p>
              <p className="text-xs text-muted">I'm always open to building something crazy new.</p>
            </div>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="ml-2 text-xs font-semibold text-electric-400 hover:text-electric-300 transition-colors"
            >
              Let's talk →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
