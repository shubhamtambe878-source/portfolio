"use client";

/**
 * Full-screen film-grain / noise texture overlay for a premium tactile finish.
 * Implemented with an inline SVG feTurbulence data URI (no network request).
 */
const noise =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>
        <feColorMatrix type='saturate' values='0'/>
      </filter>
      <rect width='100%' height='100%' filter='url(#n)'/>
    </svg>`
  );

export function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[150] opacity-[0.035] mix-blend-soft-light"
      style={{ backgroundImage: `url("${noise}")`, backgroundSize: "160px 160px" }}
    />
  );
}
