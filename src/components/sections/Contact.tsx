"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, FormEvent } from "react";
import { siteConfig } from "@/lib/data";

type Line = { type: "input" | "output" | "system" | "error"; text: string };

const INITIAL_LINES: Line[] = [
  { type: "system", text: "Shubham Tambe — AI Builder & Engineer" },
  { type: "system", text: "Contact Interface v1.0 — type 'help' for commands" },
  { type: "output", text: "→ Ready to connect. What's on your mind?" },
];

const RESPONSES: Record<string, string[]> = {
  hello: ["Hey there! 👋 Great to see you here.", "I'm always excited to connect with builders and creators.", "→ Type your name to get started, or use 'email' to reach me directly."],
  hi: ["Hi! 👋 Welcome to my digital space.", "→ Type 'about' to learn more, or just say what's on your mind."],
  help: ["Available commands:", "  hello / hi     — start a conversation", "  about          — learn about me", "  skills         — see what I build with", "  projects       — view my work", "  hire           — discuss working together", "  email          — get my contact info", "  social         — find me online", "  clear          — clear terminal"],
  about: ["I'm Shubham Tambe — a Full-Stack Developer based in India.", "I build fast, pixel-perfect web experiences end-to-end —", "from intuitive frontend UI to robust backends and APIs.", "→ Frontend engineer. Hackathon builder. Continuous learner."],
  skills: ["My core tech stack:", "  🎨 Frontend: React, Next.js, TypeScript, Tailwind, Framer Motion", "  ⚙️  Backend: Node.js, Python, FastAPI, REST APIs", "  ☁️  Data: MongoDB, SQL, Vercel, Git", "→ Type 'projects' to see these in action."],
  projects: ["My live projects:", "  ⬡ PixelCraft — Premium agency landing page (47% higher engagement)", "  ◈ BlueChat — Real-time chat app with auth", "  ◆ Nocturne — Ultra-luxury automotive showcase", `→ Visit: ${siteConfig.github} for more.`],
  hire: ["Interested in working together? Love to hear it! 🚀", `→ Email me at: ${siteConfig.email}`, "I'm open to:", "  • Full-stack development", "  • Frontend / UI engineering", "  • Hackathon teams", "  • Interesting problems to solve"],
  email: [`📧 ${siteConfig.email}`, "→ I typically respond within 24 hours."],
  social: [`🐙 GitHub: ${siteConfig.github}`, "→ Feel free to reach out anytime!"],
  clear: [],
};

const typewriter = async (
  text: string,
  onChar: (t: string) => void,
  delay = 18
): Promise<void> => {
  let current = "";
  for (const char of text) {
    current += char;
    onChar(current);
    await new Promise((r) => setTimeout(r, delay));
  }
};

export function Contact() {
  const [lines, setLines] = useState<Line[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success">("idle");
  const [activeTab, setActiveTab] = useState<"terminal" | "form">("terminal");
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const addLine = (line: Line) => setLines((prev) => [...prev, line]);

  const handleCommand = async (cmd: string) => {
    const normalized = cmd.toLowerCase().trim();
    addLine({ type: "input", text: `> ${cmd}` });

    if (normalized === "clear") {
      setLines([{ type: "system", text: "Terminal cleared. Type 'help' for commands." }]);
      return;
    }

    const responses = RESPONSES[normalized];
    if (!responses) {
      const guesses = Object.keys(RESPONSES).filter((k) => normalized.includes(k));
      if (guesses.length > 0) {
        addLine({ type: "error", text: `Did you mean '${guesses[0]}'? Type 'help' for commands.` });
      } else {
        addLine({ type: "error", text: `Unknown command: '${cmd}'. Type 'help' for available commands.` });
      }
      return;
    }

    setTyping(true);
    for (const response of responses) {
      await new Promise<void>((resolve) => {
        let current = "";
        const lineIndex = lines.length + 1;
        addLine({ type: "output", text: "" });

        const interval = setInterval(async () => {
          if (current.length >= response.length) {
            clearInterval(interval);
            setLines((prev) => {
              const copy = [...prev];
              copy[copy.length - 1] = { type: "output", text: response };
              return copy;
            });
            resolve();
            return;
          }
          current += response[current.length];
          setLines((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = { type: "output", text: current };
            return copy;
          });
        }, 12);
      });
      await new Promise((r) => setTimeout(r, 80));
    }
    setTyping(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || typing) return;
    const cmd = input.trim();
    setInput("");
    handleCommand(cmd);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <section id="contact" className="section-py relative overflow-hidden bg-space">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark opacity-15" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-electric-500/15 to-transparent" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-electric-700/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-torch-600/6 rounded-full blur-[120px]" />

      <div className="container-px relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-6 inline-block"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-ink"
          >
            Let's build something{" "}
            <span className="text-gradient-mixed">extraordinary</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base text-muted max-w-2xl mx-auto"
          >
            Whether you have an idea, a project, or just want to talk AI — I'm all ears.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* LEFT — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-heading font-bold text-2xl text-ink mb-8">
              Ready to connect
            </h3>

            <div className="space-y-4">
              {[
                { icon: "📧", label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: "🐙", label: "GitHub", value: "github.com/shubhamtambe878-source", href: siteConfig.github },
                { icon: "📍", label: "Location", value: "India — open to remote", href: null },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  className="group"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 glass-card rounded-2xl p-4 hover:border-electric-500/25 transition-all duration-300"
                    >
                      <span className="text-xl w-10 h-10 flex items-center justify-center rounded-xl bg-electric-500/10">
                        {item.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-subtle mb-0.5">{item.label}</p>
                        <p className="text-sm font-medium text-ink truncate">{item.value}</p>
                      </div>
                      <svg className="w-4 h-4 text-muted group-hover:text-electric-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 glass-card rounded-2xl p-4">
                      <span className="text-xl w-10 h-10 flex items-center justify-center rounded-xl bg-electric-500/10">
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-xs text-subtle mb-0.5">{item.label}</p>
                        <p className="text-sm font-medium text-ink">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 glass-card rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-sm font-semibold text-emerald-400">Available for work</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Open to AI/ML projects, full-stack development, hackathon collaborations, and interesting problems.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT — terminal / form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Tab switcher */}
            <div className="flex gap-2 mb-4">
              {(["terminal", "form"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-electric-500/20 text-electric-400 border border-electric-500/30"
                      : "text-muted hover:text-ink hover:bg-electric-500/10"
                  }`}
                >
                  {tab === "terminal" ? "🖥️ Terminal" : "📝 Contact Form"}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "terminal" ? (
                <motion.div
                  key="terminal"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-3xl overflow-hidden"
                  style={{ border: "1px solid rgba(59,130,246,0.2)" }}
                >
                  {/* Terminal bar */}
                  <div className="flex items-center gap-2 px-5 py-3 bg-navy-800 border-b border-electric-500/10">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/70" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                    </div>
                    <p className="text-xs text-subtle font-mono ml-2">shubham@portfolio ~ contact</p>
                  </div>

                  {/* Terminal body */}
                  <div
                    ref={terminalRef}
                    className="h-80 overflow-y-auto p-5 font-mono text-sm space-y-1.5 no-scrollbar"
                    onClick={() => inputRef.current?.focus()}
                  >
                    {lines.map((line, i) => (
                      <div
                        key={i}
                        className={`leading-relaxed ${
                          line.type === "system"
                            ? "text-subtle text-xs"
                            : line.type === "input"
                            ? "text-electric-400"
                            : line.type === "error"
                            ? "text-red-400"
                            : "text-ink"
                        }`}
                      >
                        {line.text}
                      </div>
                    ))}
                    {typing && (
                      <div className="h-4 w-2 bg-electric-400 animate-blink rounded-sm" />
                    )}
                  </div>

                  {/* Input */}
                  <div className="px-5 py-3 border-t border-electric-500/10 bg-navy-800">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                      <span className="text-electric-400 font-mono text-sm flex-shrink-0">›</span>
                      <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a command (try 'help')"
                        disabled={typing}
                        className="flex-1 bg-transparent text-ink font-mono text-sm outline-none placeholder-subtle disabled:opacity-50"
                        autoComplete="off"
                        spellCheck={false}
                      />
                      <button
                        type="submit"
                        disabled={typing || !input.trim()}
                        className="text-xs text-muted hover:text-electric-400 transition-colors disabled:opacity-30 font-mono"
                      >
                        ↵
                      </button>
                    </form>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <AnimatePresence mode="wait">
                    {formStatus === "success" ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card rounded-3xl p-10 text-center"
                      >
                        <div className="text-5xl mb-4">🚀</div>
                        <h3 className="font-heading font-bold text-xl text-ink mb-2">Message sent!</h3>
                        <p className="text-sm text-muted">I'll get back to you within 24 hours. Looking forward to chatting!</p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleFormSubmit}
                        className="glass-card rounded-3xl p-6 sm:p-8 space-y-5"
                      >
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs text-subtle mb-1.5 font-mono">Name</label>
                            <input
                              required
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              placeholder="Your name"
                              className="w-full bg-navy-700 border border-electric-500/15 rounded-xl px-4 py-3 text-sm text-ink placeholder-subtle outline-none focus:border-electric-500/40 focus:ring-1 focus:ring-electric-500/20 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-subtle mb-1.5 font-mono">Email</label>
                            <input
                              required
                              type="email"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              placeholder="your@email.com"
                              className="w-full bg-navy-700 border border-electric-500/15 rounded-xl px-4 py-3 text-sm text-ink placeholder-subtle outline-none focus:border-electric-500/40 focus:ring-1 focus:ring-electric-500/20 transition-all"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs text-subtle mb-1.5 font-mono">Message</label>
                          <textarea
                            required
                            rows={5}
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder="Tell me about your project, idea, or just say hello..."
                            className="w-full bg-navy-700 border border-electric-500/15 rounded-xl px-4 py-3 text-sm text-ink placeholder-subtle outline-none focus:border-electric-500/40 focus:ring-1 focus:ring-electric-500/20 transition-all resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={formStatus === "loading"}
                          className="w-full group relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:shadow-electric disabled:opacity-70"
                        >
                          <span className="absolute inset-0 bg-gradient-to-r from-electric-700 to-electric-500 group-hover:scale-105 transition-transform duration-300" />
                          <span className="relative z-10 flex items-center gap-2">
                            {formStatus === "loading" ? (
                              <>
                                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Sending...
                              </>
                            ) : (
                              <>
                                Send Message
                                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                              </>
                            )}
                          </span>
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
