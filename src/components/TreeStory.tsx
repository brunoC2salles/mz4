"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy } from "@/content/pt";

gsap.registerPlugin(ScrollTrigger);

/*
 * Do tronco à peça: ilustração em traço fino guiada pelo scroll.
 * 1. o tronco caído é desenhado; 2. é dividido em três partes;
 * 3. a parte do meio é escolhida e fica em pé; 4. a goiva entalha a cadeira;
 * 5. a peça fica pronta.
 */

// Gerador determinístico (mesmo desenho no servidor e no navegador).
function rng(seed: number) {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}

/** Linhas de casca: traços longos e ondulados ao longo de um trecho do tronco. */
function bark(x0: number, x1: number, seed: number, count: number) {
  const r = rng(seed);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const y = 322 + r() * 116;
    const s = x0 + 8 + r() * 40;
    const e = x1 - 8 - r() * 40;
    const w1 = (r() - 0.5) * 10;
    const w2 = (r() - 0.5) * 10;
    const m = (s + e) / 2;
    out.push(
      `M${s.toFixed(1)} ${y.toFixed(1)} C${(s + (m - s) * 0.5).toFixed(1)} ${(y + w1).toFixed(1)} ${(m + (e - m) * 0.5).toFixed(1)} ${(y + w2).toFixed(1)} ${e.toFixed(1)} ${(y + (r() - 0.5) * 6).toFixed(1)}`,
    );
  }
  return out;
}

const OUT_A =
  "M450 312 C360 306 260 318 175 300 C150 296 132 318 140 340 C120 360 118 400 138 420 C128 446 150 470 178 458 C260 450 360 452 450 448";
const OUT_B = "M450 312 C550 318 650 306 750 310 L750 450 C650 452 550 446 450 448 Z";
const OUT_C =
  "M750 310 C850 314 950 306 1030 318 C1060 330 1075 352 1068 380 C1080 398 1066 430 1040 440 C950 452 850 448 750 450";
const BRANCH = "M905 310 C910 288 920 272 934 262 C940 270 944 282 946 302";
const ROOTS = "M150 330 C132 322 118 330 108 322 M140 420 C124 432 112 428 100 438 M146 380 C126 384 112 378 98 384";

const BARK_A = bark(150, 450, 7, 9);
const BARK_B = bark(450, 750, 19, 9);
const BARK_C = bark(750, 1050, 31, 8);

/** Cadeira esculpida em perfil: encosto ondulado, assento e base em curva. */
const CHAIR =
  "M540 212 C548 200 572 198 584 206 C592 212 594 226 592 240 C588 290 590 340 596 368 C600 382 612 388 628 388 C650 388 668 386 678 394 C688 402 686 418 674 424 C652 434 632 438 624 452 C616 470 622 500 640 520 C654 536 676 540 686 548 C694 556 690 566 676 566 L552 566 C536 566 528 556 530 540 C534 470 528 330 530 260 C531 236 532 222 540 212 Z";
const GRAIN = [
  "M548 228 C546 300 548 360 566 398 C580 428 600 452 604 500 C606 530 610 550 620 566",
  "M562 224 C562 300 566 352 584 384 C600 410 636 412 664 404",
  "M576 232 C578 300 580 348 598 372",
  "M540 300 C540 380 548 440 560 480 C568 510 572 540 574 566",
  "M600 468 C612 500 630 520 664 544",
  "M556 280 C551 284 551 300 556 304 C561 300 561 284 556 280",
];

function Face({ x }: { x: number }) {
  const rings = [68, 56, 45, 35, 26, 18, 11, 5];
  return (
    <g className="ts-face" opacity={0}>
      <ellipse cx={x} cy={380} rx={16} ry={68} fill="#3a2a1d" />
      {rings.slice(1).map((ry, i) => (
        <ellipse key={ry} cx={x + (i % 2 ? 0.6 : -0.6)} cy={380 + (i % 3) - 1} rx={(ry / 68) * 16} ry={ry} strokeOpacity={0.75} />
      ))}
      <path d={`M${x} 316 L${x - 2} 352`} strokeOpacity={0.6} />
    </g>
  );
}

// Lascas de madeira ao redor do contorno da cadeira.
const CHIPS = Array.from({ length: 26 }, (_, i) => {
  const r = rng(101 + i * 7);
  const side = i % 3;
  const x = side === 0 ? 690 + r() * 40 : side === 1 ? 600 + r() * 90 : 500 + r() * 40;
  const y = 200 + r() * 370;
  return [x, y, Math.round(r() * 180), 0.6 + r() * 0.8] as const;
});

export function TreeStory() {
  const t = copy.home.story;
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.static = "true";
      return;
    }

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const draw = (sel: string) =>
        q(sel).forEach((p) => {
          const len = (p as unknown as SVGGeometryElement).getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
      draw(".ts-line");
      draw(".ts-chair");
      draw(".ts-grain path");
      gsap.set(q(".ts-body"), { opacity: 0 });
      gsap.set(q(".ts-chair, .ts-grain path"), { autoAlpha: 0 });
      gsap.set(q(".ts-fill"), { visibility: "visible" });

      gsap.set(q(".ts-cap"), { autoAlpha: 0, y: 24 });
      gsap.set(q(".ts-saw"), { scaleY: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".ts-tool"), { autoAlpha: 0, x: 720, y: 240, rotation: 35 });
      gsap.set(q(".ts-chip"), { autoAlpha: 0, scale: 0.3, transformOrigin: "50% 50%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${window.innerHeight * (window.innerWidth < 768 ? 4 : 4.5)}`,
          pin: q(".ts-stage")[0],
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      const cap = (i: number, at: number) => {
        tl.to(q(".ts-cap")[i], { autoAlpha: 1, y: 0, duration: 0.25 }, at);
        if (i < 4) tl.to(q(".ts-cap")[i], { autoAlpha: 0, y: -24, duration: 0.2 }, at + 0.8);
      };

      // 1. o tronco
      tl.to(q(".ts-line"), { strokeDashoffset: 0, duration: 0.7, stagger: 0.008 }, 0)
        .to(q(".ts-body"), { opacity: 1, duration: 0.3 }, 0.55);
      cap(0, 0.05);
      // 2. o corte
      tl.to(q(".ts-saw"), { scaleY: 1, duration: 0.25 }, 1.05)
        .to(q(".ts-a"), { x: -70, duration: 0.5 }, 1.3)
        .to(q(".ts-c"), { x: 70, duration: 0.5 }, 1.3)
        .to(q(".ts-face"), { opacity: 1, duration: 0.3 }, 1.35)
        .to(q(".ts-saw"), { opacity: 0, duration: 0.2 }, 1.7);
      cap(1, 1.05);
      // 3. a escolha
      tl.to(q(".ts-a"), { x: -260, opacity: 0, duration: 0.5 }, 2.1)
        .to(q(".ts-c"), { x: 260, opacity: 0, duration: 0.5 }, 2.1)
        .to(q(".ts-b"), { rotation: -90, scale: 1.25, svgOrigin: "600 380", duration: 0.6 }, 2.2)
        .to(q(".ts-svg"), { attr: { viewBox: "380 170 450 430" }, duration: 0.7, ease: "power1.inOut" }, 2.15);
      cap(2, 2.1);
      // 4. a mão
      tl.to(q(".ts-b"), { opacity: 0.25, duration: 0.3 }, 3.05)
        .set(q(".ts-chair"), { autoAlpha: 1 }, 3.08)
        .to(q(".ts-chair"), { strokeDashoffset: 0, duration: 0.8 }, 3.1)
        .to(q(".ts-tool"), { autoAlpha: 1, duration: 0.1 }, 3.05)
        .to(q(".ts-tool"), {
          keyframes: [
            { x: 690, y: 250, rotation: 30 },
            { x: 680, y: 395, rotation: 55 },
            { x: 630, y: 445, rotation: 20 },
            { x: 684, y: 552, rotation: 70 },
            { x: 600, y: 380, rotation: -10 },
            { x: 560, y: 230, rotation: 15 },
          ],
          duration: 0.85,
        }, 3.1)
        .to(q(".ts-chip"), { autoAlpha: 1, scale: 1, duration: 0.12, stagger: 0.025 }, 3.12)
        .to(q(".ts-chip"), {
          autoAlpha: 0,
          x: (i: number) => (i % 2 ? 1 : -1) * (30 + (i % 5) * 12),
          y: (i: number) => 40 + (i % 4) * 18,
          rotation: (i: number) => (i % 2 ? 90 : -90),
          duration: 0.35,
          stagger: 0.02,
        }, 3.35);
      cap(3, 3.05);
      // 5. a peça
      tl.to(q(".ts-tool"), { autoAlpha: 0, duration: 0.15 }, 4)
        .to(q(".ts-b"), { opacity: 0, duration: 0.25 }, 4)
        .to(q(".ts-fill"), { opacity: 0.85, duration: 0.45 }, 4.05)
        .set(q(".ts-grain path"), { autoAlpha: 1 }, 4.08)
        .to(q(".ts-grain path"), { strokeDashoffset: 0, duration: 0.45, stagger: 0.05 }, 4.1)
        .to(q(".ts-glow"), { opacity: 1, duration: 0.5 }, 4.1)
        .to(q(".ts-shadow"), { opacity: 0.8, duration: 0.4 }, 4.1);
      cap(4, 4.05);
      tl.to({}, { duration: 0.4 });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="do-tronco-a-peca" aria-labelledby="ts-title" className="tree-story relative">
      <div className="ts-stage relative flex h-[100svh] flex-col overflow-hidden md:flex-row md:items-center">
        <div className="relative z-10 order-2 flex-1 px-6 pb-10 md:order-1 md:w-[38%] md:flex-none md:pb-0 md:pl-[max(2.5rem,calc((100vw-76rem)/2))] md:pr-8">
          <h2 id="ts-title" className="sr-only">
            {t.title}
          </h2>
          <ol className="ts-caps relative min-h-[9.5rem] md:min-h-[14rem]">
            {t.steps.map((s, i) => (
              <li key={s.title} className="ts-cap absolute inset-x-0 top-0">
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} / 05</p>
                <h3 className="mt-4 text-[clamp(1.2rem,2.4vw,2.2rem)]">{s.title}</h3>
                <p className="mt-4 max-w-[30ch] text-sand-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative order-1 flex flex-[1.3] items-center px-2 md:order-2 md:flex-1 md:self-stretch md:pr-[4vw]">
          <svg
            viewBox="110 170 990 440"
            className="ts-svg h-full max-h-[62svh] w-full md:max-h-[78svh]"
            fill="none"
            stroke="#dccaa9"
            strokeLinecap="round"
            strokeLinejoin="round"
            role="img"
            aria-label={t.svgLabel}
          >
            <defs>
              <linearGradient id="ts-wood" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8a5a34" />
                <stop offset="0.55" stopColor="#5a3820" />
                <stop offset="1" stopColor="#2e1d12" />
              </linearGradient>
              <radialGradient id="ts-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#dccaa9" stopOpacity="0.22" />
                <stop offset="1" stopColor="#dccaa9" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle className="ts-glow" cx={606} cy={390} r={260} fill="url(#ts-glow)" stroke="none" opacity={0} />
            <ellipse className="ts-shadow" cx={608} cy={570} rx={110} ry={8} fill="#000" stroke="none" opacity={0} />
            <line className="ts-saw" x1={450} y1={272} x2={450} y2={488} strokeDasharray="6 8" />
            <line className="ts-saw" x1={750} y1={272} x2={750} y2={488} strokeDasharray="6 8" />
            <g className="ts-trunk">
              <g className="ts-a">
                <path d={`${OUT_A} L450 312 Z`} fill="#2a1d14" stroke="none" className="ts-body" />
                <path d={OUT_A} className="ts-line" />
                <path d={ROOTS} className="ts-line" />
                {BARK_A.map((d) => <path key={d} d={d} className="ts-line ts-bark" />)}
                <Face x={450} />
              </g>
              <g className="ts-b">
                <path d={OUT_B} fill="#2a1d14" stroke="none" className="ts-body" />
                <path d="M450 312 C550 318 650 306 750 310" className="ts-line" />
                <path d="M450 448 C550 446 650 452 750 450" className="ts-line" />
                {BARK_B.map((d) => <path key={d} d={d} className="ts-line ts-bark" />)}
                <Face x={450} />
                <Face x={750} />
              </g>
              <g className="ts-c">
                <path d={`${OUT_C} L750 310 Z`} fill="#2a1d14" stroke="none" className="ts-body" />
                <path d={OUT_C} className="ts-line" />
                <path d={BRANCH} className="ts-line" />
                {BARK_C.map((d) => <path key={d} d={d} className="ts-line ts-bark" />)}
                <Face x={750} />
              </g>
            </g>
            <path className="ts-fill" d={CHAIR} fill="url(#ts-wood)" stroke="none" opacity={0} />
            <g className="ts-grain">
              {GRAIN.map((d) => <path key={d} d={d} />)}
            </g>
            <path className="ts-chair" d={CHAIR} />
            {CHIPS.map(([x, y, rot, sc], i) => (
              <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${sc.toFixed(2)})`}>
                <path className="ts-chip" d="M0 0 q6 -5 12 0 q-6 2 -12 0" fill="#dccaa9" fillOpacity={0.5} />
              </g>
            ))}
            <g className="ts-tool" opacity={0}>
              <rect x={-7} y={-86} width={14} height={58} rx={7} fill="#6b4a2f" stroke="#dccaa9" />
              <rect x={-5} y={-30} width={10} height={9} fill="#1c130d" />
              <path d="M-3.5 -21 L-3.5 16 Q0 26 3.5 16 L3.5 -21 Z" fill="#c9b597" stroke="#dccaa9" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
