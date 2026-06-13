"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Target, PenTool, Code2, Rocket, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: Search,
    title: "Discovery",
    description:
      "We dig deep into your goals, users and market to define exactly what success looks like.",
  },
  {
    icon: Target,
    title: "Strategy",
    description:
      "A clear roadmap, architecture and creative direction aligned to measurable outcomes.",
  },
  {
    icon: PenTool,
    title: "Design",
    description:
      "Pixel-perfect interfaces and interactive prototypes crafted around real user behaviour.",
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "Robust, scalable engineering with performance, accessibility and SEO built in from day one.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description:
      "We ship, monitor and iterate — then help you keep growing long after go-live.",
  },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const stepEls = gsap.utils.toArray<HTMLElement>("[data-step]");

      // Progress line fills as the section scrolls through view
      if (fillRef.current) {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          }
        );
      }

      stepEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 48,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 55%",
          onToggle: (self) => el.setAttribute("data-active", String(self.isActive)),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="section-py relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-secondary/10 blur-[120px]" />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="How We Work"
          title={
            <>
              A process built for <span className="text-gradient">momentum</span>
            </>
          }
          description="Five deliberate stages that take you from ambitious idea to a launched product — with zero guesswork in between."
        />

        <div ref={containerRef} className="relative mx-auto mt-16 max-w-3xl">
          {/* track */}
          <div className="absolute bottom-0 left-[1.4rem] top-2 w-[2px] -translate-x-1/2 bg-ink/10 sm:left-7" />
          <div
            ref={fillRef}
            className="absolute bottom-0 left-[1.4rem] top-2 w-[2px] -translate-x-1/2 origin-top bg-primary-gradient sm:left-7"
          />

          <div className="space-y-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  data-step
                  data-active="false"
                  className="group/step relative grid grid-cols-[auto_1fr] items-start gap-5 pl-1 sm:gap-8"
                >
                  {/* node */}
                  <div className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-ink/10 bg-white text-primary-600 shadow-soft transition-all duration-500 group-data-[active=true]/step:scale-110 group-data-[active=true]/step:border-transparent group-data-[active=true]/step:bg-primary-gradient group-data-[active=true]/step:text-white sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  {/* card */}
                  <div className="rounded-2xl border border-ink/5 bg-white/60 p-6 shadow-soft backdrop-blur-md transition-all duration-500 group-data-[active=true]/step:border-primary/20 group-data-[active=true]/step:shadow-premium">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-xs font-bold uppercase tracking-widest text-primary-600">
                        Step 0{i + 1}
                      </span>
                      <span className="h-px flex-1 bg-ink/5" />
                    </div>
                    <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
