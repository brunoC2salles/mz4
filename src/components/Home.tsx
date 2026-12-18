"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { copy } from "@/content/pt";
import { buildRings } from "./Rings";
import { OpenLeadButton } from "./OpenLeadButton";

gsap.registerPlugin(ScrollTrigger, SplitText);

const h = copy.home;
const n = (i: number) => `(${String(i + 1).padStart(2, "0")})`;
const VALUES = ["Respeito", "União", "Pertencimento"];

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
          strokeOpacity={0.28 + (i % 3) * 0.16}
          strokeWidth={i % 5 === 4 ? 1.5 : 1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-serif text-[0.68rem] uppercase tracking-[0.18em] text-ring">{children}</p>;
}

export function Home() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.static = "";
      return;
    }
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const ease = "expo.out";

        /* Abertura: letras sobem por trás da linha, depois o resto. */
        const title = SplitText.create(".hero-title", { type: "lines,chars", mask: "lines" });
        gsap.set(".hero-title", { opacity: 1 });
        gsap
          .timeline({ delay: 0.15 })
          .from(title.chars, { yPercent: 115, rotate: 4, duration: 1.3, ease, stagger: 0.028 })
          .from(".hero-meta > *", { y: 24, opacity: 0, duration: 1, ease, stagger: 0.08 }, "-=0.9")
          .from(".hero-rule", { scaleX: 0, duration: 1.4, ease: "power3.inOut" }, "-=1.3");

        /* Ao rolar, as duas linhas do título se afastam. */
        gsap
          .timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
          .to(".hero-l1", { xPercent: -10, ease: "none" }, 0)
          .to(".hero-l2", { xPercent: 10, ease: "none" }, 0)
          .to(".hero-title", { opacity: 0.15, ease: "none" }, 0);

        /* Manifesto: as palavras acendem conforme a leitura. */
        const lead = SplitText.create(".manifesto-lead", { type: "words" });
        gsap.fromTo(
          lead.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".manifesto-lead", start: "top 78%", end: "bottom 40%", scrub: true },
          },
        );

        /* Textos de apoio: linhas sobem por trás de uma máscara. */
        gsap.utils.toArray<HTMLElement>(".rise-lines").forEach((p) => {
          const s = SplitText.create(p, { type: "lines", mask: "lines" });
          gsap.from(s.lines, {
            yPercent: 105,
            duration: 1.1,
            ease,
            stagger: 0.06,
            scrollTrigger: { trigger: p, start: "top 88%" },
          });
        });

        /* Títulos: letras sobem quando entram na tela. */
        gsap.utils.toArray<HTMLElement>(".rise-chars").forEach((t) => {
          const s = SplitText.create(t, { type: "lines,chars", mask: "lines" });
          gsap.from(s.chars, {
            yPercent: 110,
            duration: 1.1,
            ease,
            stagger: 0.018,
            scrollTrigger: { trigger: t, start: "top 85%" },
          });
        });

        /* Linhas finas que se desenham. */
        gsap.utils.toArray<HTMLElement>(".draw-x").forEach((line) => {
          gsap.from(line, {
            scaleX: 0,
            duration: 1.4,
            ease: "power3.inOut",
            scrollTrigger: { trigger: line, start: "top 92%" },
          });
        });

        /* A madeira: a foto se abre e o veio desliza dentro da moldura. */
        gsap
          .timeline({ scrollTrigger: { trigger: ".wood", start: "top 85%", end: "center 45%", scrub: true } })
          .fromTo(".wood-frame", { clipPath: "inset(18% 22% 18% 22%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
          .fromTo(".wood-img", { scale: 1.35 }, { scale: 1, ease: "none" }, 0);

        /* Valores: duas faixas que correm em sentidos opostos com a rolagem. */
        gsap.fromTo(".band-a", { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".bands", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".band-b", { xPercent: -30 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".bands", start: "top bottom", end: "bottom top", scrub: true } });

        /* Pilares: colunas entram em sequência. */
        gsap.from(".pillar", {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease,
          stagger: 0.14,
          scrollTrigger: { trigger: ".pillars", start: "top 75%" },
        });

        /* Frase central: as letras giram para a posição com a rolagem. */
        const who = SplitText.create(".who-title", { type: "lines,chars", mask: "lines" });
        gsap.from(who.chars, {
          yPercent: 100,
          rotateX: -80,
          transformOrigin: "50% 100%",
          transformPerspective: 700,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: { trigger: ".who", start: "top 80%", end: "center 55%", scrub: true },
        });

        /* Índice de peças: cada linha entra quando chega. */
        ScrollTrigger.batch(".cat-row", {
          start: "top 92%",
          once: true,
          onEnter: (rows) => gsap.from(rows, { y: 40, opacity: 0, duration: 1, ease, stagger: 0.07 }),
        });

        /* Encomenda: a linha avança com a rolagem e as etapas acendem. */
        gsap.fromTo(".proc-line", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".proc", start: "top 70%", end: "bottom 70%", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".step").forEach((s) => {
          gsap.fromTo(s, { opacity: 0.2 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: s, start: "top 85%", end: "top 55%", scrub: true } });
        });

        /* Fechamento: os anéis se desenham enquanto a seção chega. */
        gsap.fromTo(
          ".close .trunk-ring",
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, stagger: 0.03, ease: "none", scrollTrigger: { trigger: ".close", start: "top 90%", end: "center 50%", scrub: true } },
        );
      }, el);
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const [lead, ...rest] = h.manifesto;

  return (
    <div ref={root} className="home">
      {/* Abertura */}
      <section className="hero relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-32 md:pb-14">
        <div data-speed="0.75" className="absolute -right-[30vw] -top-[20vh] aspect-square w-[120vw] opacity-60 md:-right-[12vw] md:-top-[28vh] md:w-[62vw]">
          <Trunk count={26} seed={11} className="h-full w-full" />
        </div>
        <div className="container-x relative">
          <h1 className="hero-title text-[clamp(1.9rem,8.3vw,9.4rem)] leading-[1.02] tracking-[0.04em]">
            <span className="hero-l1 block">Mobiliário</span>
            <span className="hero-l2 block whitespace-nowrap md:text-right">com essência.</span>
          </h1>
          <div className="hero-rule mt-10 h-px origin-left bg-paper/30 md:mt-14" />
          <div className="hero-meta mt-6 grid gap-6 md:grid-cols-12 md:items-end">
            <p className="max-w-[34ch] text-sand-soft md:col-span-5">{h.hero.support}</p>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:col-start-7 md:justify-end">
              <Link href="/pecas" className="btn btn-primary">
                {copy.buttons.seePieces}
              </Link>
              <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-28 md:py-44">
        <div className="container-x">
          <Label>{n(0)} Manifesto</Label>
          <p className="manifesto-lead mt-10 max-w-[28ch] text-[clamp(1.55rem,3.5vw,3.3rem)] leading-[1.25] text-paper">{lead}</p>
          <div className="mt-20 grid gap-10 md:grid-cols-3 md:gap-12">
            {rest.map((p, i) => (
              <div key={i}>
                <div className="draw-x h-px origin-left bg-paper/25" />
                <p className="rise-lines mt-6 text-sand-soft">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A madeira */}
      <section className="wood py-20 md:py-32">
        <div className="container-x grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="wood-frame relative aspect-square w-full max-w-[640px] overflow-hidden">
              <Image
                src="/images/produtos/pecas-de-mesa-1.jpg"
                alt="Veio de uma peça em madeira nativa, visto de perto"
                fill
                sizes="(min-width: 768px) 640px, 90vw"
                className="wood-img object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-5">
            <Label>{n(1)} A madeira</Label>
            <h2 className="rise-chars mt-8 text-[clamp(1.3rem,2.3vw,2.1rem)] leading-[1.2]">{h.essences.title}</h2>
            <div className="mt-12 space-y-10">
              {h.essences.items.map((item) => (
                <div key={item.title}>
                  <div className="draw-x h-px origin-left bg-paper/25" />
                  <h3 className="mt-6 text-sm md:text-base">{item.title}</h3>
                  <p className="rise-lines mt-3 text-sand-soft">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bands overflow-hidden py-16 md:py-24" aria-label="Respeito, união e pertencimento">
        {["band-a", "band-b"].map((cls) => (
          <div key={cls} aria-hidden className={`${cls} flex w-max items-center gap-[4vw] whitespace-nowrap py-2`}>
            {[0, 1, 2].flatMap((r) =>
              VALUES.map((v) => (
                <span key={`${r}-${v}`} className="flex items-center gap-[4vw]">
                  <span className="text-outline font-serif text-[clamp(2.6rem,9vw,9rem)] uppercase leading-none tracking-[0.04em]">{v}</span>
                  <Trunk count={5} seed={3} className="h-[3vw] w-[3vw] min-h-6 min-w-6" />
                </span>
              )),
            )}
          </div>
        ))}
      </section>

      {/* Pilares */}
      <section className="pillars py-20 md:py-28">
        <div className="container-x grid border-y border-edge md:grid-cols-3">
          {h.pillars.map((p, i) => (
            <article
              key={p.key}
              className={`pillar flex min-h-[44svh] flex-col justify-between gap-12 py-10 md:min-h-[60svh] md:px-8 md:py-12 ${
                i > 0 ? "border-t border-edge md:border-l md:border-t-0" : ""
              }`}
            >
              <p className="font-serif text-[clamp(2.4rem,4vw,4rem)] leading-none text-ring/80">{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h3 className="text-[clamp(1.2rem,1.9vw,1.8rem)]">{p.title}</h3>
                <p className="mt-4 max-w-[30ch] text-sand-soft">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Para quem */}
      <section className="who py-32 md:py-48">
        <div className="container-x text-center">
          <h2 className="who-title mx-auto text-[clamp(1.5rem,5vw,5rem)] leading-[1.12]">
            <span className="block">Para quem quer</span>
            <span className="block">uma mobília única</span>
          </h2>
          <p className="rise-lines mx-auto mt-10 max-w-[30ch] text-xl text-sand-soft md:text-2xl">{h.forWho.text}</p>
        </div>
      </section>

      {/* Peças */}
      <section className="py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <Label>{n(2)} Peças</Label>
              <h2 className="rise-chars mt-8 text-[clamp(1.3rem,2.3vw,2.1rem)] leading-[1.2]">{h.pieces.title}</h2>
            </div>
            <p className="rise-lines max-w-[34ch] text-sand-soft md:col-span-4 md:col-start-9">{h.pieces.support}</p>
          </div>
          <ul className="mt-16 border-b border-edge">
            {copy.products.items.map((item, i) => (
              <li key={item.slug} className="cat-row border-t border-edge">
                <Link href={`/pecas#${item.slug}`} className="roll-link grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[6rem_1fr_auto] md:py-8">
                  <span className="font-serif text-xs text-ring">{n(i)}</span>
                  <span className="roll font-serif text-[clamp(1.1rem,3.6vw,3.2rem)] uppercase leading-[1.15] tracking-[0.05em] text-paper">
                    <span className="roll-inner">
                      <span className="block">{item.title}</span>
                      <span className="block text-ring" aria-hidden>
                        {item.title}
                      </span>
                    </span>
                  </span>
                  <svg className="roll-arrow h-4 w-8 text-paper" viewBox="0 0 32 16" fill="none" aria-hidden>
                    <path d="M0 8h30M23 1l7 7-7 7" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Encomenda */}
      <section className="proc py-24 md:py-36">
        <div className="container-x">
          <Label>{n(3)} Encomenda</Label>
          <h2 className="rise-chars mt-8 text-[clamp(1.3rem,2.3vw,2.1rem)] leading-[1.2]">{h.process.title}</h2>
          <div className="relative mt-16 h-px bg-paper/15">
            <div className="proc-line absolute inset-0 origin-left bg-ring" />
          </div>
          <ol className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
            {h.process.steps.map((step, i) => (
              <li key={step.title} className="step">
                <p className="font-serif text-xs text-ring">{n(i)}</p>
                <h3 className="mt-5 text-sm md:text-base">{step.title}</h3>
                <p className="mt-3 max-w-[32ch] text-sand-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Perguntas */}
      <section className="py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Label>{n(4)} Dúvidas</Label>
            <h2 className="rise-chars mt-8 text-[clamp(1.3rem,2.3vw,2.1rem)] leading-[1.2]">{h.faq.title}</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {h.faq.items.map((item) => (
              <details key={item.q} className="border-b border-edge py-6 first:border-t">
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

      {/* Fechamento */}
      <section className="close relative flex min-h-[90svh] items-center justify-center overflow-hidden py-28">
        <div className="absolute left-1/2 top-1/2 aspect-square w-[130vw] -translate-x-1/2 -translate-y-1/2 md:w-[min(64rem,90vh)]">
          <Trunk count={20} seed={23} className="h-full w-full" />
        </div>
        <div className="relative px-6 text-center">
          <h2 className="rise-chars mx-auto text-[clamp(1.4rem,3.8vw,3.6rem)] leading-[1.15]">
            <span className="block">Conte o que o</span>
            <span className="block whitespace-nowrap">seu espaço pede</span>
          </h2>
          <p className="rise-lines mx-auto mt-6 max-w-[36ch] text-sand-soft">{h.closing.text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </div>
      </section>
    </div>
  );
}
