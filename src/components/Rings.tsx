"use client";

import { motion, useReducedMotion } from "motion/react";

/** Anéis de crescimento de um tronco, desenhados em linha fina. Decorativo. */
function ringPath(i: number): string {
  const cx = 500;
  const cy = 500;
  const base = 34 + i * 21;
  const steps = 160;
  let d = "";
  for (let k = 0; k <= steps; k++) {
    const a = (k / steps) * Math.PI * 2;
    const wobble =
      1 +
      0.045 * Math.sin(3 * a + i * 0.7) +
      0.028 * Math.sin(5 * a + i * 1.3) +
      0.014 * Math.sin(9 * a + i * 0.4);
    const r = base * wobble * (1 + i * 0.004);
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a) * 0.88;
    d += `${k === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return `${d}Z`;
}

const RINGS = Array.from({ length: 22 }, (_, i) => ringPath(i));

export function Rings({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="none"
      aria-hidden
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <g className="rings-drift" style={{ transformOrigin: "500px 500px" }}>
        {RINGS.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            suppressHydrationWarning
            stroke="#dccaa9"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.1 + (i % 4) * 0.045 }}
            transition={{ duration: 2.6, delay: i * 0.08, ease: "easeOut" }}
          />
        ))}
      </g>
    </svg>
  );
}
