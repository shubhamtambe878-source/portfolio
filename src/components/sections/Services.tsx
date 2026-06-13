"use client";

import { motion } from "framer-motion";
import { Code2, PenTool, Palette, Sparkles, ArrowUpRight, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridPattern } from "@/components/effects/GridPattern";
import { EASE_OUT } from "@/lib/motion";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites engineered for speed, scale and conversion.",
    features: ["Next.js & React", "Headless CMS", "Core Web Vitals"],
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that provide effortless and memorable user experiences.",
    features: ["Design systems", "Prototyping", "User research"],
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Distinctive brand identities that capture your essence and stand out in a crowded market.",
    features: ["Visual identity", "Logo & marks", "Brand guidelines"],
  },
  {
    icon: Sparkles,
    title: "AI Solutions",
    description:
      "Data-driven, intelligent products and automations that give your business a competitive edge.",
    features: ["LLM integration", "Automation", "Smart search"],
  },
];

export function Services() {
  return (
    <section id="services" className="section-py relative overflow-hidden">
      <GridPattern className="opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="container-px relative">
        <SectionHeading
          eyebrow="What We Build"
          title={
            <>
              Services crafted to <span className="text-gradient">grow brands</span>
            </>
          }
          description="From first pixel to final deploy, we cover the full spectrum of digital craft — each discipline executed to an obsessive standard."
        />

        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
                }}
                whileHover={{ y: -10 }}
                data-cursor-hover
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/60 p-7 shadow-soft backdrop-blur-xl transition-shadow duration-500 hover:shadow-glow"
              >
                {/* hover gradient wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary-50/0 via-primary-50/0 to-primary-100/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {/* top-right index */}
                <span className="absolute right-6 top-6 font-heading text-sm font-medium text-ink/15">
                  0{i + 1}
                </span>

                <div className="relative">
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-primary-gradient text-white shadow-glow transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="font-heading text-xl font-bold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-ink/70">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 max-lg:opacity-100">
                    Learn more
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
