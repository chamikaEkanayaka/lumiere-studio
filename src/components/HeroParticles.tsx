"use client";

/** Subtle floating gold specks — deterministic positions to avoid SSR mismatch */
const BASE = [
  { x: 8, y: 12, s: 2, d: 0, dur: 14 },
  { x: 18, y: 78, s: 1.5, d: 1.2, dur: 18 },
  { x: 92, y: 22, s: 2.5, d: 0.4, dur: 16 },
  { x: 72, y: 88, s: 1.5, d: 2.1, dur: 20 },
  { x: 45, y: 8, s: 2, d: 0.8, dur: 15 },
  { x: 55, y: 45, s: 1, d: 1.5, dur: 22 },
  { x: 28, y: 38, s: 2, d: 2.8, dur: 17 },
  { x: 65, y: 62, s: 1.5, d: 0.2, dur: 19 },
  { x: 12, y: 52, s: 1.5, d: 1.8, dur: 21 },
  { x: 88, y: 58, s: 2, d: 2.4, dur: 16 },
  { x: 38, y: 72, s: 1, d: 0.6, dur: 23 },
  { x: 82, y: 35, s: 2, d: 1.1, dur: 18 },
  { x: 5, y: 28, s: 1.5, d: 2.6, dur: 20 },
  { x: 52, y: 18, s: 1.5, d: 1.4, dur: 17 },
  { x: 33, y: 92, s: 2, d: 0.9, dur: 15 },
  { x: 95, y: 72, s: 1, d: 2.2, dur: 24 },
  { x: 22, y: 65, s: 1.5, d: 0.5, dur: 19 },
  { x: 58, y: 28, s: 1, d: 1.7, dur: 22 },
  { x: 75, y: 12, s: 2, d: 2.9, dur: 16 },
  { x: 42, y: 55, s: 1.5, d: 1.0, dur: 18 },
  { x: 15, y: 88, s: 1, d: 2.5, dur: 21 },
  { x: 68, y: 78, s: 2, d: 0.7, dur: 17 },
  { x: 48, y: 95, s: 1.5, d: 1.6, dur: 20 },
  { x: 85, y: 48, s: 1, d: 2.0, dur: 23 },
  { x: 25, y: 22, s: 2, d: 0.3, dur: 14 },
  { x: 60, y: 85, s: 1.5, d: 1.9, dur: 19 },
  { x: 35, y: 48, s: 1, d: 2.7, dur: 25 },
  { x: 78, y: 22, s: 1.5, d: 1.3, dur: 18 },
  { x: 50, y: 68, s: 2, d: 0.1, dur: 16 },
  { x: 8, y: 42, s: 1.5, d: 2.3, dur: 22 },
  { x: 90, y: 92, s: 1, d: 1.2, dur: 20 },
  { x: 62, y: 5, s: 2, d: 0.8, dur: 15 },
];

export function HeroParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {BASE.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#d4af37]/[0.35] shadow-[0_0_6px_rgba(212,175,55,0.25)] will-change-transform"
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
