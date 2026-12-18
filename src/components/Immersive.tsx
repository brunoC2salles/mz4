"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy } from "@/content/pt";
import { buildRings } from "./Rings";
import { OpenLeadButton } from "./OpenLeadButton";

gsap.registerPlugin(ScrollTrigger);

const h = copy.home;

/** Corte de tronco: anéis em traço marrom, sem animação própria (a página anima). */
function Trunk({ count, seed, className = "" }: { count: number; seed: number; className?: string }) {
  const { paths, box } = buildRings(count, seed);
  return (
    <svg viewBox={box} fill="none" aria-hidden className={`pointer-events-none ${className}`}>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          className="trunk-ring"
          pathLength={1}
          stroke="var(--color-ring)"
          strokeOpacity={0.3 + (i % 3) * 0.2}
          strokeWidth={i % 5 === 4 ? 1.6 : 1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Divide um texto em palavras, cada uma num span para animar no scroll. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className={`inline-block ${className}`}>
          {w}&nbsp;
        </span>
      ))}
    </>
  );
}

export function Immersive() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".im-word", { opacity: 1 });
        gsap.set(".im-pillar", { opacity: 1, gridRowStart: "auto" });
        return;
      }

      /* 1. Abertura: os anéis se desenham e o título sobe linha a linha. */
      gsap.fromTo(
        ".im-hero .trunk-ring",
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 2.6, ease: "power3.out", stagger: 0.05 },
      );
      gsap.from(".im-hero-line", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12, delay: 0.2 });
      gsap.from(".im-hero-sub", { opacity: 0, y: 16, duration: 1, ease: "power3.out", delay: 0.7 });

      /* Rolar = entrar no tronco: os anéis crescem até sair da tela e o título se dissolve. */
      gsap
        .timeline({
          scrollTrigger: { trigger: ".im-hero", start: "top top", end: "+=110%", scrub: 0.6, pin: true },
        })
        .to(".im-hero-trunk", { scale: 3.2, rotate: 14, ease: "none" }, 0)
        .to(".im-hero-title", { yPercent: -30, opacity: 0, ease: "none" }, 0)
        .to(".im-hero-sub", { opacity: 0, ease: "none" }, 0);

      /* 2. Manifesto: as palavras acendem conforme a leitura. */
      gsap.fromTo(
        ".im-manifesto .im-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: { trigger: ".im-manifesto", start: "top top", end: "+=140%", scrub: 0.5, pin: true },
        },
      );

      /* 3. A madeira: a foto se abre a partir de uma fresta. */
      gsap
        .timeline({
          scrollTrigger: { trigger: ".im-wood", start: "top top", end: "+=130%", scrub: 0.6, pin: true },
        })
        .fromTo(".im-wood-frame", { clipPath: "inset(42% 38% 42% 38%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
        .fromTo(".im-wood-img", { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
        .fromTo(".im-wood-text", { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.15, ease: "none" }, 0.55);

      /* 4. Pilares: uma palavra de cada vez, com o tronco girando ao fundo. */
      const pillars = gsap.utils.toArray<HTMLElement>(".im-pillar");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".im-pillars",
          start: "top top",
          end: `+=${pillars.length * 80}%`,
          scrub: 0.6,
          pin: true,
        },
      });
      tl.to(".im-pillars-trunk", { rotate: 50, scale: 1.15, ease: "none", duration: pillars.length }, 0);
      pillars.forEach((el, i) => {
        if (i > 0) tl.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4 }, i - 0.2);
        if (i < pillars.length - 1) tl.to(el, { opacity: 0, y: -60, duration: 0.4 }, i + 0.6);
      });

      /* 5. Frase central: cada linha sobe por trás de uma máscara. */
      gsap.from(".im-forwho-line", {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".im-forwho", start: "top 70%" },
      });

      /* 6. Categorias: os nomes deslizam de lados alternados. */
      gsap.utils.toArray<HTMLElement>(".im-cat").forEach((el, i) => {
        gsap.fromTo(
          el,
          { xPercent: i % 2 ? 12 : -12, opacity: 0.15 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.5 },
          },
        );
      });

      /* 7. Encomenda: as etapas passam na horizontal. */
      const track = document.querySelector<HTMLElement>(".im-steps-track");
      if (track) {
        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: ".im-steps",
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      }

      /* 8. Fechamento: o tronco volta ao tamanho de um corte. */
      gsap.fromTo(
        ".im-close-trunk",
        { scale: 2.4, rotate: -20, opacity: 0.3 },
        {
          scale: 1,
          rotate: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: ".im-close", start: "top bottom", end: "center center", scrub: 0.6 },
        },
      );
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  const [lead] = h.manifesto;

  return (
    <div ref={root}>
      {/* 1. Abertura */}
      <section className="im-hero relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="im-hero-trunk absolute left-1/2 top-1/2 aspect-square w-[150vmax] -translate-x-1/2 -translate-y-1/2 md:w-[110vmax]">
          <Trunk count={34} seed={11} className="h-full w-full" />
        </div>
        <div className="relative px-6 text-center">
          <h1 className="im-hero-title text-[clamp(1.6rem,7.4vw,7rem)] leading-[1.05]">
            <span className="block overflow-hidden">
              <span className="im-hero-line block">Mobiliário</span>
            </span>
            <span className="block overflow-hidden">
              <span className="im-hero-line block whitespace-nowrap">com essência.</span>
            </span>
          </h1>
          <p className="im-hero-sub mx-auto mt-8 max-w-[34ch] text-base text-sand-soft md:text-lg">{h.hero.support}</p>
        </div>
      </section>

      {/* 2. Manifesto */}
      <section className="im-manifesto flex h-[100svh] items-center">
        <div className="container-x">
          <p className="mx-auto max-w-[26ch] text-center text-[clamp(1.5rem,3.6vw,3.2rem)] leading-[1.3] text-paper">
            <Words text={lead} className="im-word" />
          </p>
        </div>
      </section>

      {/* 3. A madeira */}
      <section className="im-wood relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="im-wood-frame relative aspect-square w-[min(86vw,74svh)] overflow-hidden">
          <Image
            src="/images/produtos/pecas-de-mesa-1.jpg"
            alt="Veio de uma peça em madeira nativa"
            fill
            sizes="(min-width: 768px) 74vh, 86vw"
            className="im-wood-img object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-8 md:inset-y-0 md:bottom-auto">
          <div className="container-x flex h-full flex-col justify-end gap-4 md:flex-row md:items-center md:justify-between">
            {h.essences.items.map((item) => (
              <div key={item.title} className="im-wood-text max-w-[16rem] bg-ink/85 p-4 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-0">
                <h2 className="text-sm md:text-base">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-sand-soft md:text-base">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pilares */}
      <section className="im-pillars relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="im-pillars-trunk absolute left-1/2 top-1/2 aspect-square w-[130vmin] -translate-x-1/2 -translate-y-1/2 opacity-60">
          <Trunk count={22} seed={5} className="h-full w-full" />
        </div>
        <div className="relative grid w-full place-items-center px-6">
          {h.pillars.map((p, i) => (
            <div
              key={p.key}
              className="im-pillar col-start-1 row-start-1 text-center"
              style={i > 0 ? { opacity: 0 } : undefined}
            >
              <h2 className="text-[clamp(2rem,8vw,7.5rem)] leading-none">{p.title}</h2>
              <p className="mx-auto mt-8 max-w-[30ch] text-lg text-sand-soft md:text-xl">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Para quem */}
      <section className="im-forwho flex min-h-[80svh] items-center py-24">
        <div className="container-x text-center">
          <h2 className="mx-auto text-[clamp(1.5rem,4.4vw,4.2rem)] leading-[1.15]">
            <span className="block overflow-hidden">
              <span className="im-forwho-line block">Para quem quer</span>
            </span>
            <span className="block overflow-hidden">
              <span className="im-forwho-line block">uma mobília única</span>
            </span>
          </h2>
          <p className="mt-8 text-xl text-sand-soft md:text-2xl">{h.forWho.text}</p>
        </div>
      </section>

      {/* 6. Categorias */}
      <section className="overflow-hidden py-24 md:py-36">
        <div className="container-x">
          <p className="text-center text-[0.7rem] uppercase tracking-[0.3em] text-sand-dim">{h.pieces.title}</p>
          <ul className="mt-14 text-center">
            {copy.products.items.map((item) => (
              <li key={item.slug} className="im-cat">
                <Link
                  href={`/pecas#${item.slug}`}
                  className="block py-2 font-serif text-[clamp(1.3rem,5vw,4.4rem)] uppercase leading-[1.15] tracking-[0.06em] text-paper transition-colors duration-200 hover:text-ring"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-14 max-w-[36ch] text-center text-sand-soft">{h.pieces.support}</p>
          <div className="mt-8 text-center">
            <Link href="/pecas" className="btn btn-ghost">
              {copy.buttons.seeAllPieces}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Encomenda */}
      <section className="im-steps flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="container-x">
          <h2 className="text-[clamp(1.2rem,2.2vw,2rem)]">{h.process.title}</h2>
        </div>
        <div className="im-steps-track mt-12 flex w-max gap-6 pl-6 pr-[10vw] md:mt-16 md:gap-10 md:pl-[max(1.5rem,calc((100vw-76rem)/2))]">
          {h.process.steps.map((step, i) => (
            <article key={step.title} className="relative flex h-[46svh] w-[78vw] flex-col justify-between border border-edge p-8 md:w-[30vw] md:p-10">
              <span className="font-serif text-[clamp(3rem,7vw,6rem)] leading-none text-ring/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base md:text-lg">{step.title}</h3>
                <p className="mt-3 max-w-[30ch] text-sand-soft">{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Perguntas */}
      <section className="py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <h2 className="text-[clamp(1.2rem,2.2vw,2rem)] md:col-span-4">{h.faq.title}</h2>
          <div className="md:col-span-7 md:col-start-6">
            {h.faq.items.map((item) => (
              <details key={item.q} className="border-b border-edge py-6">
                <summary className="flex items-center justify-between gap-6 text-lg text-paper">
                  <span>{item.q}</span>
                  <svg className="faq-plus h-4 w-4 shrink-0 text-ring transition-transform duration-200" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </summary>
                <p className="mt-4 max-w-[52ch] text-sand-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Fechamento */}
      <section className="im-close relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <div className="im-close-trunk absolute left-1/2 top-1/2 aspect-square w-[120vmin] -translate-x-1/2 -translate-y-1/2">
          <Trunk count={18} seed={23} className="h-full w-full" />
        </div>
        <div className="relative px-6 text-center">
          <h2 className="mx-auto text-[clamp(1.4rem,3.6vw,3.4rem)] leading-[1.15]">
            <span className="block">Conte o que o</span>
            <span className="block whitespace-nowrap">seu espaço pede</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[36ch] text-sand-soft">{h.closing.text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </div>
      </section>
    </div>
  );
}
