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

const TRUNK_A = [
  "M450 312 C360 306 260 318 175 300 C150 296 132 318 140 340 C120 360 118 400 138 420 C128 446 150 470 178 458 C260 450 360 452 450 448",
  "M195 342 C265 336 335 346 432 338",
  "M210 410 C285 416 362 406 436 414",
  "M245 376 C300 372 362 381 424 374",
];
const TRUNK_B = [
  "M450 312 C550 318 650 306 750 310",
  "M450 448 C550 446 650 452 750 450",
  "M470 340 C540 344 620 334 730 342",
  "M466 408 C546 402 640 414 734 406",
  "M490 376 C560 380 640 370 712 378",
];
const TRUNK_C = [
  "M750 310 C850 314 950 306 1030 318 C1060 330 1075 352 1068 380 C1080 398 1066 430 1040 440 C950 452 850 448 750 450",
  "M905 310 C910 288 920 272 934 262 C940 270 944 282 946 302",
  "M772 342 C850 338 930 346 1010 340",
  "M768 410 C850 416 940 404 1020 414",
];
const CHAIR =
  "M532 214 Q532 204 544 204 L574 206 Q584 208 584 220 L582 372 Q582 384 596 384 L664 386 Q676 388 676 400 L676 420 Q676 430 666 432 L632 436 Q618 440 620 456 L632 536 Q634 548 648 548 L672 548 Q682 550 680 560 L540 560 Q530 560 530 548 L528 230 Q528 216 532 214 Z";
const GRAIN = [
  "M548 232 C552 300 545 360 560 420 C572 470 590 510 600 546",
  "M564 222 C568 290 566 346 590 398",
  "M600 398 C628 402 650 400 666 408",
  "M560 470 C588 482 600 512 606 546",
];

function Face({ x }: { x: number }) {
  return (
    <g className="ts-face" opacity={0}>
      <ellipse cx={x} cy={380} rx={16} ry={68} />
      <ellipse cx={x} cy={380} rx={11} ry={47} />
      <ellipse cx={x} cy={380} rx={7} ry={29} />
      <ellipse cx={x} cy={380} rx={3} ry={11} />
    </g>
  );
}

// Lascas de madeira: posições fixas ao redor do contorno da cadeira.
const CHIPS = [
  [690, 260, 30], [702, 330, -20], [694, 400, 60], [700, 470, 10], [694, 520, -40],
  [612, 300, 80], [640, 350, -10], [655, 470, 45], [700, 570, 0], [508, 300, -60],
  [500, 420, 20], [512, 520, -30], [600, 200, 50], [660, 230, -70],
];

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
      draw(".ts-trunk path");
      draw(".ts-chair");
      draw(".ts-grain path");
      gsap.set(q(".ts-chair, .ts-grain, .ts-fill"), { visibility: "visible" });

      gsap.set(q(".ts-cap"), { autoAlpha: 0, y: 24 });
      gsap.set(q(".ts-saw"), { scaleY: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".ts-tool"), { autoAlpha: 0, x: 720, y: 240, rotation: 35 });
      gsap.set(q(".ts-chip"), { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" });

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
      tl.to(q(".ts-trunk path"), { strokeDashoffset: 0, duration: 0.8, stagger: 0.02 }, 0);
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
        .to(q(".ts-b"), { rotation: -90, scale: 1.25, svgOrigin: "600 380", duration: 0.6 }, 2.2);
      cap(2, 2.1);
      // 4. a mão
      tl.to(q(".ts-b"), { opacity: 0.22, duration: 0.3 }, 3.05)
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
        .to(q(".ts-chip"), { autoAlpha: 1, scale: 1, duration: 0.15, stagger: 0.05 }, 3.15)
        .to(q(".ts-chip"), { autoAlpha: 0, y: 30, duration: 0.3, stagger: 0.04 }, 3.45);
      cap(3, 3.05);
      // 5. a peça
      tl.to(q(".ts-tool"), { autoAlpha: 0, duration: 0.15 }, 4)
        .to(q(".ts-b"), { opacity: 0, duration: 0.25 }, 4)
        .to(q(".ts-grain path"), { strokeDashoffset: 0, duration: 0.45, stagger: 0.05 }, 4.05)
        .to(q(".ts-fill"), { opacity: 1, duration: 0.4 }, 4.1)
        .to(q(".ts-shadow"), { opacity: 1, duration: 0.4 }, 4.1);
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
        <div className="relative order-1 flex flex-[1.3] items-center md:order-2 md:flex-1 md:self-stretch">
          <svg
            viewBox="110 180 990 420"
            className="ts-svg h-full max-h-[62svh] w-full md:max-h-none"
            fill="none"
            stroke="#dccaa9"
            strokeLinecap="round"
            strokeLinejoin="round"
            role="img"
            aria-label={t.svgLabel}
          >
            <ellipse className="ts-shadow" cx={606} cy={566} rx={120} ry={9} fill="#000" stroke="none" opacity={0} />
            <line className="ts-saw" x1={450} y1={272} x2={450} y2={488} strokeDasharray="6 8" />
            <line className="ts-saw" x1={750} y1={272} x2={750} y2={488} strokeDasharray="6 8" />
            <g className="ts-trunk">
              <g className="ts-a">
                {TRUNK_A.map((d) => <path key={d} d={d} />)}
                <Face x={450} />
              </g>
              <g className="ts-b">
                {TRUNK_B.map((d) => <path key={d} d={d} />)}
                <Face x={450} />
                <Face x={750} />
              </g>
              <g className="ts-c">
                {TRUNK_C.map((d) => <path key={d} d={d} />)}
                <Face x={750} />
              </g>
            </g>
            <path className="ts-fill" d={CHAIR} fill="#dccaa9" fillOpacity={0.1} stroke="none" opacity={0} />
            <path className="ts-chair" d={CHAIR} strokeWidth={2.6} />
            <g className="ts-grain" opacity={0.7}>
              {GRAIN.map((d) => <path key={d} d={d} />)}
            </g>
            {CHIPS.map(([x, y, r], i) => (
              <path
                key={i}
                className="ts-chip"
                d="M0 0 q5 -4 10 0"
                transform={`translate(${x} ${y}) rotate(${r})`}
              />
            ))}
            <g className="ts-tool" opacity={0}>
              <rect x={-6} y={-78} width={12} height={52} rx={6} fill="#1c130d" />
              <rect x={-5} y={-28} width={10} height={9} fill="#1c130d" />
              <path d="M-3 -19 L-3 16 Q0 24 3 16 L3 -19 Z" fill="#1c130d" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
