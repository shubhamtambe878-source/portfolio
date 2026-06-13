import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Shubham Tambe — Full-Stack Developer & Frontend Engineer",
  description:
    "Full-stack developer & frontend engineer crafting fast, pixel-perfect web experiences — from intuitive UI to robust backends.",
  keywords: [
    "full stack developer",
    "frontend engineer",
    "react developer",
    "next.js developer",
    "UI developer",
    "web developer",
    "TypeScript",
    "Shubham Tambe",
  ],
  authors: [{ name: "Shubham Tambe" }],
  openGraph: {
    title: "Shubham Tambe — Building Digital Experiences That Feel Different",
    description:
      "Full-stack developer & frontend engineer crafting fast, pixel-perfect web experiences.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Tambe — Full-Stack Developer",
    description: "Crafting fast, pixel-perfect web experiences from UI to backend.",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-space">
        <SmoothScroll>
          <LoadingScreen />
          <div className="noise-overlay" aria-hidden="true" />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
