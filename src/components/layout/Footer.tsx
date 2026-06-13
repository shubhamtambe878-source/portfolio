"use client";

import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-electric-500/10 bg-space py-8">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-electric-500/40 to-transparent" />

      <div className="container-px">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-heading font-bold text-ink">
              {siteConfig.name}<span className="text-electric-400">.</span>
            </span>
            <p className="text-xs text-subtle mt-0.5">Building AI beyond expectations.</p>
          </div>

          <div className="flex items-center gap-5">
            {[
              { label: "GitHub", href: siteConfig.github },
              { label: "Email", href: `mailto:${siteConfig.email}` },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-sm text-subtle hover:text-electric-400 transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          <p className="text-xs text-subtle">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
