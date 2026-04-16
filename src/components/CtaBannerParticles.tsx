"use client";

/** Floating gold specks for CTA — different layout than hero for variety */
const CTA_PARTICLES = [
  { x: 14, y: 18, s: 2, d: 0.4, dur: 15 },
  { x: 88, y: 24, s: 1.5, d: 1.1, dur: 19 },
  { x: 32, y: 72, s: 2, d: 2.0, dur: 17 },
  { x: 66, y: 58, s: 1, d: 0.2, dur: 22 },
  { x: 48, y: 12, s: 2.5, d: 1.7, dur: 14 },
  { x: 8, y: 48, s: 1.5, d: 2.5, dur: 20 },
  { x: 76, y: 82, s: 2, d: 0.8, dur: 16 },
  { x: 54, y: 38, s: 1, d: 1.4, dur: 24 },
  { x: 22, y: 88, s: 1.5, d: 2.2, dur: 18 },
  { x: 92, y: 62, s: 2, d: 0.6, dur: 21 },
  { x: 40, y: 52, s: 1.5, d: 1.9, dur: 15 },
  { x: 70, y: 28, s: 1, d: 2.8, dur: 23 },
  { x: 58, y: 92, s: 2, d: 0.1, dur: 17 },
  { x: 18, y: 32, s: 1.5, d: 1.2, dur: 20 },
  { x: 84, y: 44, s: 2, d: 2.6, dur: 16 },
  { x: 36, y: 8, s: 1.5, d: 0.9, dur: 22 },
  { x: 96, y: 18, s: 1, d: 1.5, dur: 25 },
  { x: 12, y: 68, s: 2, d: 2.1, dur: 14 },
  { x: 62, y: 78, s: 1.5, d: 0.5, dur: 19 },
  { x: 44, y: 68, s: 1, d: 2.4, dur: 21 },
  { x: 28, y: 42, s: 2, d: 1.0, dur: 18 },
  { x: 74, y: 12, s: 1.5, d: 1.8, dur: 16 },
  { x: 52, y: 88, s: 2, d: 0.3, dur: 20 },
  { x: 6, y: 82, s: 1.5, d: 2.7, dur: 17 },
];

export function CtaBannerParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {CTA_PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#d4af37]/[0.32] shadow-[0_0_8px_rgba(212,175,55,0.22)] will-change-transform"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s,
            height: p.s,
            animation: `heroParticleFloat ${p.dur}s ease-in-out ${p.d}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
