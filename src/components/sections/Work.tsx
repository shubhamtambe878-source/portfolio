"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT } from "@/lib/motion";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
  accent: string;
};

const projects: Project[] = [
  {
    title: "Lumen Finance",
    category: "Fintech · Web App",
    description:
      "A real-time analytics dashboard that turned a complex finance platform into an intuitive daily ritual.",
    tags: ["Product Design", "Next.js", "Data Viz"],
    gradient: "linear-gradient(135deg, #7C3AED, #4F46E5)",
    accent: "#A5B4FC",
  },
  {
    title: "Atlas Studio",
    category: "Creative · Branding",
    description:
      "A bold visual identity and immersive website for an award-winning architecture practice.",
    tags: ["Brand Identity", "WebGL", "Art Direction"],
    gradient: "linear-gradient(135deg, #A855F7, #EC4899)",
    accent: "#FBCFE8",
  },
  {
    title: "Nova Commerce",
    category: "Retail · E-commerce",
    description:
      "A headless storefront that lifted conversion by 47% with buttery interactions and instant loads.",
    tags: ["Shopify", "Headless", "Performance"],
    gradient: "linear-gradient(135deg, #6366F1, #06B6D4)",
    accent: "#A5F3FC",
  },
];

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: project.gradient }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_55%)]" />
      {/* abstract floating UI mock */}
      <div className="absolute inset-0 grid place-items-center p-8">
        <div className="w-full max-w-[15rem] rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-md transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-16 rounded-full bg-white/70" />
            <div className="h-5 w-5 rounded-full" style={{ background: project.accent }} />
          </div>
          <div className="mt-4 flex h-20 items-end gap-1.5">
            {[40, 65, 52, 80, 60, 92].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-white/60"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-2 w-full rounded-full bg-white/40" />
            <div className="h-2 w-2/3 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="section-py relative overflow-hidden bg-white/40">
      <div className="container-px relative">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Selected Projects"
            title={
              <>
                Work we’re <span className="text-gradient">proud of</span>
              </>
            }
            description="A glimpse into recent collaborations — each one engineered to look effortless and perform relentlessly."
          />
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE_OUT }}
              whileHover={{ y: -8 }}
              data-cursor-hover
              className="group relative overflow-hidden rounded-[1.75rem] border border-ink/5 bg-white shadow-soft transition-shadow duration-500 hover:shadow-premium"
            >
              {/* visual */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <ProjectVisual project={project} />

                {/* hover overlay */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-ink/10 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-soft">
                    View case study
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* corner badge */}
                <div className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-soft backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>

              {/* content */}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                  {project.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink/8 bg-background px-3 py-1 text-xs font-medium text-ink/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
