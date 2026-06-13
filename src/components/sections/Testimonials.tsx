"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT } from "@/lib/motion";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  gradient: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "PixelCraft didn't just redesign our website — they reimagined our entire digital presence. Conversions jumped 47% in the first quarter. Genuinely the best agency we've worked with.",
    name: "Sarah Chen",
    role: "CEO, Lumen Finance",
    initials: "SC",
    gradient: "linear-gradient(135deg, #7C3AED, #4F46E5)",
  },
  {
    quote:
      "The level of craft is unreal. Every interaction feels considered, every pixel intentional. Our users constantly tell us how premium the product feels now.",
    name: "Marcus Riley",
    role: "Founder, Atlas Studio",
    initials: "MR",
    gradient: "linear-gradient(135deg, #A855F7, #EC4899)",
  },
  {
    quote:
      "Fast, collaborative and obsessed with quality. They hit every deadline and the final result outperformed every benchmark we set. Couldn't recommend them more.",
    name: "Elena Novak",
    role: "VP Product, Nova Commerce",
    initials: "EN",
    gradient: "linear-gradient(135deg, #6366F1, #06B6D4)",
  },
  {
    quote:
      "Working with PixelCraft felt like adding a world-class design and engineering team overnight. They elevated our brand far beyond what we imagined.",
    name: "David Okafor",
    role: "CMO, Vertex Labs",
    initials: "DO",
    gradient: "linear-gradient(135deg, #F59E0B, #EF4444)",
  },
];

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const paginate = useCallback(
    (d: number) => setState(([i]) => [(i + d + count) % count, d]),
    [count]
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paused, paginate]);

  const active = testimonials[index];

  return (
    <section id="testimonials" className="section-py relative overflow-hidden bg-white/40">
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-primary/8 blur-[130px]" />

      <div className="container-px relative">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Loved by <span className="text-gradient">ambitious teams</span>
            </>
          }
          description="Don’t take our word for it — here’s what our partners say about building with us."
        />

        <div
          className="relative mx-auto mt-14 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-premium backdrop-blur-xl sm:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-primary/10" />

            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <div className="relative mt-6 min-h-[10rem]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.blockquote
                  key={index}
                  custom={dir}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="font-heading text-xl font-medium leading-relaxed tracking-tight text-ink sm:text-2xl"
                >
                  “{active.quote}”
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-4"
                >
                  <span
                    className="grid h-12 w-12 place-items-center rounded-full font-heading text-sm font-bold text-white"
                    style={{ background: active.gradient }}
                  >
                    {active.initials}
                  </span>
                  <div>
                    <p className="font-heading font-bold tracking-tight text-ink">{active.name}</p>
                    <p className="text-sm text-muted">{active.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => paginate(-1)}
                  data-cursor-hover
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/8 bg-white text-ink transition-colors hover:border-primary/30 hover:text-primary-700"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => paginate(1)}
                  data-cursor-hover
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full bg-primary-gradient text-white shadow-glow transition-transform hover:scale-105"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* dots */}
          <div className="mt-7 flex items-center justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setState([i, i > index ? 1 : -1])}
                data-cursor-hover
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-7 bg-primary" : "w-2 bg-ink/15 hover:bg-ink/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
