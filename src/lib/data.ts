export const siteConfig = {
  name: "Shubham Tambe",
  tagline: "Building Digital Experiences That Feel Different",
  subTagline:
    "Full-stack developer & frontend engineer crafting fast, pixel-perfect web experiences — from intuitive UI to robust backends.",
  email: "shubhamtambe@example.com",
  github: "https://github.com/shubhamtambe878-source",
  location: "India",
  availableForWork: true,
  roles: [
    "Full-Stack Developer",
    "Frontend Engineer",
    "UI/UX Developer",
    "React Specialist",
    "Creative Technologist",
  ],
};

export type NavLink = { label: string; id: string };

export const navLinks: NavLink[] = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Lab", id: "lab" },
  { label: "Contact", id: "contact" },
];

export const skills = {
  "Frontend Development": [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Framer Motion",
    "Three.js",
    "UI/UX Design",
  ],
  "Backend & APIs": [
    "Node.js",
    "Python",
    "FastAPI",
    "REST APIs",
    "System Design",
    "API Integrations",
  ],
  "Data & Cloud": [
    "SQL",
    "MongoDB",
    "Vercel",
    "Render",
    "Git",
    "GitHub",
    "Cloud Deployment",
  ],
  "AI & Tools": [
    "LLMs",
    "RAG Systems",
    "LangChain",
    "AI Agents",
    "Machine Learning",
    "Automation",
  ],
};

export const projects = [
  {
    id: "pixelcraft",
    title: "PixelCraft Agency",
    category: "Full Stack · UI/UX",
    description:
      "A premium digital agency landing page built to convert. Parallax animations, immersive 3D sections, and a conversion-optimized layout that delivered 47% higher engagement.",
    longDescription:
      "PixelCraft is a full-stack agency platform showcasing web development, UI/UX design, and branding. Built with cinematic scroll animations, React Three Fiber 3D elements, Framer Motion reveals, and a performance-optimized architecture holding 60fps across devices.",
    tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind"],
    liveUrl: "https://pixelcraft-hazel.vercel.app/",
    thumbnail: "/projects/pixelcraft.jpg",
    gradient: "from-violet-600/20 via-purple-500/10 to-blue-600/20",
    accentColor: "#8B5CF6",
    icon: "⬡",
    year: "2025",
    highlights: ["3D scroll animations", "47% higher engagement", "Framer Motion reveals", "R3F hero"],
  },
  {
    id: "bluechat",
    title: "BlueChat",
    category: "Full Stack · Web App",
    description:
      "A sleek, real-time chat application with authentication, a clean modern interface, and a premium user experience designed for seamless conversations.",
    longDescription:
      "BlueChat is a full-stack chat application featuring secure authentication, real-time messaging, conversation history, and a polished, distraction-free interface. Built front-to-back with a focus on UX, fast interactions, and clean component architecture.",
    tags: ["React", "Node.js", "Auth", "Real-time"],
    liveUrl: "https://bluechat-pearl.vercel.app/",
    thumbnail: "/projects/bluechat.jpg",
    gradient: "from-blue-600/20 via-cyan-500/10 to-electric-700/20",
    accentColor: "#3B82F6",
    icon: "◈",
    year: "2025",
    highlights: ["Real-time messaging", "Auth & sessions", "Clean modern UI", "Responsive"],
  },
  {
    id: "nocturne",
    title: "Nocturne",
    category: "Frontend · Experience",
    description:
      "An ultra-luxury automotive showcase curating five hypercars for an invitation-only clientele. Cinematic dark aesthetics, bespoke typography, and immersive scroll storytelling.",
    longDescription:
      "Nocturne is a frontend-driven luxury experience positioning five curated hypercars to a global clientele. The build leans on cinematic dark visuals, atmospheric imagery, scroll-based reveals, and refined typography to craft a 'curator' rather than dealer identity.",
    tags: ["Next.js", "Tailwind", "Scroll FX", "Dark UI"],
    liveUrl: "https://nocturne-sage.vercel.app/",
    thumbnail: "/projects/nocturne.jpg",
    gradient: "from-slate-700/20 via-zinc-600/10 to-neutral-800/20",
    accentColor: "#94A3B8",
    icon: "◆",
    year: "2025",
    highlights: ["Cinematic dark UI", "Scroll storytelling", "Bespoke typography", "Premium polish"],
  },
];

export const achievements = [
  { value: 10, suffix: "+", label: "Projects Shipped", description: "From concept to deployment" },
  { value: 5, suffix: "+", label: "Hackathons", description: "Built & shipped in 48hrs" },
  { value: 3, suffix: "+", label: "Live Products", description: "Used by real people" },
  { value: 1000, suffix: "+", label: "Hours Coding", description: "Building, learning, iterating" },
];

export const experiments = [
  {
    title: "Interactive 3D Portfolio",
    description: "A scroll-driven 3D web experience built with React Three Fiber, GSAP, and custom shaders.",
    tag: "Frontend / 3D",
    status: "Shipped",
    color: "#3B82F6",
  },
  {
    title: "Real-time Dashboard",
    description: "A live analytics dashboard with WebSocket streams, charts, and a responsive component system.",
    tag: "Full Stack",
    status: "Live",
    color: "#F97316",
  },
  {
    title: "Component Design System",
    description: "A reusable React + Tailwind component library with motion primitives and theming support.",
    tag: "UI Engineering",
    status: "Beta",
    color: "#8B5CF6",
  },
  {
    title: "RAG Document Q&A",
    description: "Chat with any PDF using a retrieval pipeline that embeds documents into vector space.",
    tag: "AI / RAG",
    status: "Prototype",
    color: "#10B981",
  },
  {
    title: "Auth & Payments Starter",
    description: "A production-ready Next.js starter with auth, Stripe payments, and a clean dashboard shell.",
    tag: "Full Stack",
    status: "Concept",
    color: "#EC4899",
  },
  {
    title: "Animated UI Playground",
    description: "A collection of micro-interactions, magnetic buttons, and motion experiments in Framer Motion.",
    tag: "Frontend",
    status: "Concept",
    color: "#F59E0B",
  },
];

export const techStack = [
  "React", "Next.js", "TypeScript", "Tailwind", "Node.js",
  "JavaScript", "Framer Motion", "Three.js", "FastAPI", "MongoDB",
  "Vercel", "Git", "Python", "REST APIs", "GSAP",
];
