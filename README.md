# PixelCraft — Premium Agency Landing Page

An Awwwards-grade, fully responsive digital-agency landing page built with a modern
motion-first stack. Apple-level polish, Linear-level cleanliness, Stripe-level
professionalism.

## ✨ Highlights

- **Interactive 3D showcase card** — hover to tilt, click-and-drag to spin freely in
  any direction with release-inertia, idle floating + auto-rotation, layered parallax
  depth (CSS `preserve-3d`) and a branded flip-side back face.
- **WebGL ambience** — drifting, distorted glassy orbs (React Three Fiber + drei),
  lazy-loaded into its own chunk so the initial page stays light.
- **Lenis smooth scrolling** synced to the **GSAP** ticker, with a scroll-progress bar
  and a GSAP `ScrollTrigger` process timeline that draws its line and lights up steps
  as you scroll.
- **Framer Motion** everywhere — staggered reveals, magnetic buttons, animated
  counters, a glass testimonial carousel, floating-label contact form.
- **Premium details** — custom animated cursor, cursor-following glow, film-grain
  noise overlay, animated mesh-gradient blobs, particle field, premium loading screen.
- **Sticky glassmorphic navbar** with auto-highlighting active section and a full-screen
  mobile menu. Every link smooth-scrolls to its section.
- Mobile-first responsive from phones → ultrawide.

## 🧱 Tech Stack

| Concern        | Tool                              |
| -------------- | --------------------------------- |
| Framework      | Next.js 15 (App Router)           |
| Language       | TypeScript                        |
| Styling        | Tailwind CSS 3.4                   |
| Animation      | Framer Motion + GSAP/ScrollTrigger|
| 3D / WebGL     | Three.js · @react-three/fiber · drei |
| Smooth scroll  | Lenis (`lenis/react`)             |
| Icons          | lucide-react                      |
| Fonts          | Space Grotesk (display) · Inter (body) via `next/font` |

## 🚀 Getting started

```bash
npm install          # already done if node_modules exists
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

> The npm scripts set `NEXT_TELEMETRY_DISABLED=1` via `cross-env`. On this machine the
> default Next telemetry config write fails with an `EXDEV` (cross-device link) error
> because `%AppData%\Roaming` is redirected — disabling telemetry sidesteps it.

## 📁 Structure

```
src/
├── app/
│   ├── layout.tsx          # fonts, metadata, global chrome (cursor, loader, navbar…)
│   ├── page.tsx            # section composition
│   └── globals.css         # design tokens, glass utilities, Lenis CSS
├── components/
│   ├── providers/SmoothScroll.tsx   # Lenis + GSAP ticker sync
│   ├── layout/             # Navbar, Footer
│   ├── ui/                 # MagneticButton, CustomCursor, ScrollProgress,
│   │                       #   CursorGlow, NoiseOverlay, LoadingScreen, Reveal, …
│   ├── effects/            # GradientBlobs, Particles, GridPattern
│   └── sections/           # Hero, Hero3DCard, HeroScene, TrustLogos, Services,
│                           #   Work, Process, Stats, Testimonials, About, Contact
├── hooks/                  # useActiveSection, useScrollTo
└── lib/                    # data.ts, motion.ts, utils.ts
```

## 🎨 Design tokens

Background `#FAFAFC` · Primary `#7C3AED` · Secondary `#A855F7` · Text `#111827`
· Muted `#6B7280`. Defined in `tailwind.config.ts` and `globals.css`.

The contact form is front-end only (no backend) — submit shows an animated
loading → success state and resets.
