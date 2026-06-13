"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, type PointerEvent } from "react";
import { TrendingUp, Globe, Sparkles, ArrowUpRight, Gauge } from "lucide-react";

type Mode = "idle" | "hover" | "drag" | "inertia";

/**
 * Interactive 3D product card.
 * - Mouse hover tilts it toward the cursor.
 * - Click + drag spins it freely in any direction with release-inertia.
 * - When idle it floats and gently rotates on its own.
 * Built with CSS preserve-3d so layered elements get true parallax depth, and
 * the card flips to reveal a branded back face.
 */
export function Hero3DCard() {
  const wrapRef = useRef<HTMLDivElement>(null);

  // Spring-smoothed transforms that the DOM actually reads
  const mvRX = useMotionValue(0);
  const mvRY = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rx = useSpring(mvRX, { stiffness: 140, damping: 18, mass: 0.7 });
  const ry = useSpring(mvRY, { stiffness: 140, damping: 18, mass: 0.7 });
  const ty = useSpring(mvY, { stiffness: 90, damping: 20 });

  // Glare/shine that shifts as the card turns
  const shineX = useTransform(ry, [-40, 40], ["80%", "20%"]);
  const shineY = useTransform(rx, [-40, 40], ["20%", "80%"]);
  const glare = useTransform(
    [shineX, shineY],
    ([sx, sy]: string[]) =>
      `radial-gradient(420px circle at ${sx} ${sy}, rgba(255,255,255,0.55), transparent 60%)`
  );

  // Animation state (kept in refs to avoid re-renders)
  const baseX = useRef(0);
  const baseY = useRef(0);
  const hoverX = useRef(0);
  const hoverY = useRef(0);
  const velX = useRef(0);
  const velY = useRef(0);
  const mode = useRef<Mode>("idle");
  const last = useRef<{ x: number; y: number } | null>(null);
  const time = useRef(0);

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      time.current += dt;

      if (mode.current === "inertia") {
        baseX.current += velX.current * dt;
        baseY.current += velY.current * dt;
        velX.current *= 0.93;
        velY.current *= 0.93;
        if (Math.abs(velX.current) < 3 && Math.abs(velY.current) < 3) {
          mode.current = "idle";
        }
      }

      const autonomous = mode.current === "idle" || mode.current === "inertia";
      const offX = autonomous ? Math.sin(time.current * 0.6) * 4 : hoverX.current;
      const offY = autonomous ? Math.cos(time.current * 0.5) * 5 : hoverY.current;

      mvRX.set(baseX.current + offX);
      mvRY.set(baseY.current + offY);
      mvY.set(Math.sin(time.current * 0.9) * 10);

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mvRX, mvRY, mvY]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (mode.current === "drag") {
      const l = last.current;
      if (l) {
        const dx = e.clientX - l.x;
        const dy = e.clientY - l.y;
        baseY.current += dx * 0.4;
        baseX.current -= dy * 0.4;
        velY.current = (dx * 0.4) / 0.016;
        velX.current = (-dy * 0.4) / 0.016;
      }
      last.current = { x: e.clientX, y: e.clientY };
      return;
    }

    if (e.pointerType !== "mouse") return;
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    hoverX.current = -ny * 12;
    hoverY.current = nx * 16;
    mode.current = "hover";
  };

  const onPointerLeave = () => {
    if (mode.current !== "drag") mode.current = "idle";
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return; // keep page scroll smooth on touch
    mode.current = "drag";
    last.current = { x: e.clientX, y: e.clientY };
    velX.current = 0;
    velY.current = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (mode.current === "drag") {
      mode.current = "inertia";
      last.current = null;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    }
  };

  return (
    <div className="relative w-full select-none">
      <div
        ref={wrapRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        data-cursor-hover
        className="perspective-1600 relative mx-auto aspect-[4/5] w-full max-w-[420px] cursor-grab touch-pan-y active:cursor-grabbing sm:aspect-[5/5]"
      >
        <motion.div
          style={{ rotateX: rx, rotateY: ry, y: ty }}
          className="preserve-3d relative h-full w-full"
        >
          {/* ---- Depth layer behind the main card ---- */}
          <div
            className="absolute inset-0 rounded-[2rem] bg-primary-gradient opacity-70 blur-[2px]"
            style={{ transform: "translateZ(-70px) translate(22px, 30px)" }}
          />

          {/* ---- FRONT FACE ---- */}
          <div className="backface-hidden preserve-3d absolute inset-0">
            {/* Main dashboard card */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-float"
              style={{ transform: "translateZ(0px)" }}
            >
              {/* moving glare */}
              <motion.div
                className="pointer-events-none absolute inset-0 z-20"
                style={{ background: glare }}
              />

              {/* browser chrome */}
              <div className="flex items-center gap-2 border-b border-ink/5 px-5 py-4">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                <div className="ml-3 flex flex-1 items-center gap-2 rounded-full bg-background px-3 py-1.5">
                  <Globe className="h-3.5 w-3.5 text-muted" />
                  <span className="text-[11px] font-medium text-muted">pixelcraft.studio</span>
                </div>
              </div>

              {/* body */}
              <div className="space-y-5 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest text-muted">
                      Performance
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-bold tracking-tight text-ink">
                      Website Ranking
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Live
                  </span>
                </div>

                {/* bar chart */}
                <div className="flex h-28 items-end gap-2 rounded-2xl bg-background/70 p-4">
                  {[42, 58, 49, 71, 64, 88, 96].map((h, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className="w-full rounded-md bg-primary-gradient"
                        style={{ height: `${h}%`, opacity: 0.55 + i * 0.06 }}
                      />
                    </div>
                  ))}
                </div>

                {/* stat chips */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-ink/5 bg-white p-3.5">
                    <p className="text-[11px] text-muted">Visitors</p>
                    <p className="mt-0.5 font-heading text-lg font-bold text-ink">48.2k</p>
                    <p className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-600">
                      <TrendingUp className="h-3 w-3" /> +18.4%
                    </p>
                  </div>
                  <div className="rounded-2xl border border-ink/5 bg-white p-3.5">
                    <p className="text-[11px] text-muted">Conversion</p>
                    <p className="mt-0.5 font-heading text-lg font-bold text-ink">6.4%</p>
                    <p className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-600">
                      <TrendingUp className="h-3 w-3" /> +2.1%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* floating accent — growth badge */}
            <div
              className="absolute -right-5 top-16 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-float backdrop-blur"
              style={{ transform: "translateZ(85px)" }}
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold leading-none text-ink">+120%</p>
                  <p className="mt-1 text-[10px] font-medium text-muted">Traffic growth</p>
                </div>
              </div>
            </div>

            {/* floating accent — score */}
            <div
              className="absolute -left-6 bottom-24 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-float backdrop-blur"
              style={{ transform: "translateZ(60px)" }}
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-50 text-primary-600">
                  <Gauge className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold leading-none text-ink">98</p>
                  <p className="mt-1 text-[10px] font-medium text-muted">SEO score</p>
                </div>
              </div>
            </div>

            {/* floating accent — sparkle chip */}
            <div
              className="absolute -bottom-3 right-10 inline-flex items-center gap-1.5 rounded-full bg-primary-gradient px-3 py-1.5 text-[11px] font-semibold text-white shadow-glow"
              style={{ transform: "translateZ(105px)" }}
            >
              <Sparkles className="h-3.5 w-3.5" /> Award-winning
            </div>
          </div>

          {/* ---- BACK FACE ---- */}
          <div
            className="backface-hidden absolute inset-0 grid place-items-center overflow-hidden rounded-[2rem] bg-primary-gradient text-white shadow-float"
            style={{ transform: "rotateY(180deg)" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
            <div className="relative flex flex-col items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-3xl bg-white/15 backdrop-blur">
                <span className="font-heading text-3xl font-bold">P</span>
              </span>
              <span className="font-heading text-2xl font-bold tracking-tight">PixelCraft</span>
              <span className="inline-flex items-center gap-1 text-sm text-white/80">
                Digital Studio <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="mt-6 text-center text-xs font-medium text-muted">
        Drag to rotate · hover to tilt
      </p>
    </div>
  );
}
