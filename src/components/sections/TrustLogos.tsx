"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { EASE_OUT } from "@/lib/motion";

const brands: { name: string; color: string; className?: string }[] = [
  { name: "Google", color: "#4285F4" },
  { name: "adobe", color: "#ED1C24" },
  { name: "stripe", color: "#635BFF" },
  { name: "aws", color: "#FF9900" },
  { name: "Shopify", color: "#95BF47" },
  { name: "Dropbox", color: "#0061FF" },
];

export function TrustLogos() {
  return (
    <section className="relative border-y border-ink/5 bg-white/40 py-14">
      <div className="container-px">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted"
        >
          Trusted by industry-leading brands
        </motion.p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-12 gap-y-7 sm:gap-x-16">
          {brands.map((brand, i) => (
            <motion.span
              key={brand.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE_OUT }}
              data-cursor-hover
              style={{ ["--c" as keyof CSSProperties]: brand.color } as CSSProperties}
              className="cursor-default font-heading text-2xl font-bold text-ink/35 grayscale transition-all duration-300 hover:scale-105 hover:text-[color:var(--c)] hover:grayscale-0 sm:text-[1.7rem]"
            >
              {brand.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
