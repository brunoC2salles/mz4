"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Anéis de crescimento de um tronco em traço marrom fino. Decorativo.
 * O espaçamento entre anéis varia como na madeira real e o centro (medula) fica levemente deslocado.
 */
export function buildRings(count: number, seed: number): { paths: string[]; box: string } {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const rings: string[] = [];
  let radius = 14;
  for (let i = 0; i < count; i++) {
    radius += 9 + rand() * 16;
    const cx = 500 - i * 1.6;
    const cy = 500 + i * 1.1;
    const p1 = rand() * 6;
    const p2 = rand() * 6;
    const p3 = rand() * 6;
    const steps = 180;
    let d = "";
    for (let k = 0; k <= steps; k++) {
      const a = (k / steps) * Math.PI * 2;
      const wobble =
        1 + 0.05 * Math.sin(2 * a + p1) + 0.03 * Math.sin(5 * a + p2) + 0.012 * Math.sin(11 * a + p3);
      const r = radius * wobble;
      d += `${k === 0 ? "M" : "L"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a) * 0.9).toFixed(1)} `;
    }
    rings.push(`${d}Z`);
  }
  const half = radius * 1.12 + count * 1.6;
  return { paths: rings, box: `${(500 - half).toFixed(0)} ${(500 - half).toFixed(0)} ${(half * 2).toFixed(0)} ${(half * 2).toFixed(0)}` };
}

export function Rings({
  className = "",
  count = 18,
  seed = 7,
  draw = true,
}: {
  className?: string;
  count?: number;
  seed?: number;
  draw?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(false);
  const { paths: rings, box } = buildRings(count, seed);

  useEffect(() => {
    if (!draw || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [draw]);

  return (
    <svg
      ref={ref}
      viewBox={box}
      fill="none"
      aria-hidden
      className={`rings pointer-events-none ${className}`}
      data-draw={draw ? "" : undefined}
      data-in={inView ? "" : undefined}
    >
      {rings.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          stroke="var(--color-ring)"
          strokeOpacity={0.35 + (i % 3) * 0.18}
          strokeWidth={i % 5 === 4 ? 1.6 : 1}
          vectorEffect="non-scaling-stroke"
          style={{ ["--i" as string]: i }}
        />
      ))}
    </svg>
  );
}

/** Pequeno selo de anéis, usado como marcador ao lado de títulos e números. */
export function RingMark({ className = "h-6 w-6" }: { className?: string }) {
  return <Rings className={className} count={5} seed={3} draw={false} />;
}
