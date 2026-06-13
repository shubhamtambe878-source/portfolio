import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: "#030712",
        navy: {
          DEFAULT: "#0A0F1E",
          800: "#0D1421",
          700: "#111827",
          600: "#1F2937",
          500: "#374151",
        },
        electric: {
          DEFAULT: "#3B82F6",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        torch: {
          DEFAULT: "#F97316",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
        },
        ink: "#F8FAFC",
        muted: "#94A3B8",
        subtle: "#64748B",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "Consolas", "monospace"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        tighter: "-0.03em",
        tight: "-0.02em",
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(to right, rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.06) 1px, transparent 1px)",
        "electric-gradient": "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
        "orange-gradient": "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(59,130,246,0.2) 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(249,115,22,0.04) 100%)",
        "skill-glow":
          "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        electric:
          "0 0 20px rgba(59,130,246,0.5), 0 0 60px rgba(59,130,246,0.2), 0 0 100px rgba(59,130,246,0.05)",
        "electric-sm": "0 0 10px rgba(59,130,246,0.4), 0 0 30px rgba(59,130,246,0.15)",
        "electric-lg":
          "0 0 40px rgba(59,130,246,0.6), 0 0 80px rgba(59,130,246,0.25), 0 0 140px rgba(59,130,246,0.08)",
        torch: "0 0 20px rgba(249,115,22,0.5), 0 0 60px rgba(249,115,22,0.2)",
        "torch-sm": "0 0 10px rgba(249,115,22,0.4)",
        card: "0 4px 24px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)",
        "card-hover":
          "0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(59,130,246,0.2), 0 1px 1px rgba(59,130,246,0.1)",
        portrait:
          "0 40px 120px rgba(0,0,0,0.7), 0 0 60px rgba(59,130,246,0.2)",
        float:
          "0 30px 80px -20px rgba(0,0,0,0.8), 0 12px 30px -10px rgba(59,130,246,0.15)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-r": {
          "0%, 100%": { transform: "translateY(0px) rotate(3deg)" },
          "50%": { transform: "translateY(-10px) rotate(3deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "spin-reverse": { to: { transform: "rotate(-360deg)" } },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
        "orbit-1": {
          from: { transform: "rotate(0deg) translateX(130px) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(130px) rotate(-360deg)" },
        },
        "orbit-2": {
          from: { transform: "rotate(120deg) translateX(100px) rotate(-120deg)" },
          to: { transform: "rotate(480deg) translateX(100px) rotate(-480deg)" },
        },
        "orbit-3": {
          from: { transform: "rotate(240deg) translateX(160px) rotate(-240deg)" },
          to: { transform: "rotate(600deg) translateX(160px) rotate(-600deg)" },
        },
        scanner: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
        "noise-move": {
          "0%, 100%": { transform: "translate(0,0)" },
          "20%": { transform: "translate(-1px, 1px)" },
          "40%": { transform: "translate(1px, -1px)" },
          "60%": { transform: "translate(-1px, -1px)" },
          "80%": { transform: "translate(1px, 1px)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-r": "float-r 8s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 2s infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        "spin-reverse": "spin-reverse 18s linear infinite",
        marquee: "marquee 35s linear infinite",
        "gradient-x": "gradient-x 6s ease infinite",
        blink: "blink 1s step-end infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
        shimmer: "shimmer 2.5s infinite",
        "orbit-1": "orbit-1 12s linear infinite",
        "orbit-2": "orbit-2 18s linear infinite",
        "orbit-3": "orbit-3 24s linear infinite",
        scanner: "scanner 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
