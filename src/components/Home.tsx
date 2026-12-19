"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { copy } from "@/content/pt";
import { OpenLeadButton } from "./OpenLeadButton";

gsap.registerPlugin(ScrollTrigger, SplitText);

const h = copy.home;
const EASE = "expo.out";
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Números do ateliê, ditados pelo cliente. */
const FATOS = [
  { alvo: 200, sufixo: "+", rotulo: "Peças entregues" },
  { alvo: 12, sufixo: "", rotulo: "Anos fazendo móveis" },
  { alvo: 25, sufixo: "", rotulo: "Anos envolvidos com construção" },
];

/** Uma foto escolhida por categoria. Trocar o arquivo mantendo o nome atualiza o site. */
const CAPA: Record<string, string | null> = {
  poltronas: "/images/produtos/poltronas-1.jpg",
  cadeiras: "/images/produtos/cadeiras-1.jpg",
  bancos: "/images/produtos/bancos-3.jpg",
  "mesas-de-centro": "/images/produtos/mesas-de-centro-2.jpg",
  "mesas-laterais": "/images/produtos/mesas-laterais-4.jpg",
  "pecas-de-mesa": "/images/produtos/pecas-de-mesa-2.jpg",
  "objetos-decorativos": null,
  moveis: null,
};

function Eyebrow({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="text-ring">({num(i)})</span> {children}
    </p>
  );
}

export function Home() {
  const root = useRef<HTMLDivElement>(null);
  const cats = copy.products.items;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.static = "";
      return;
    }

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    // As fontes precisam estar prontas antes de quebrar o texto em linhas.
    document.fonts.ready.then(() => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        /* Abertura: as linhas do título sobem por trás de uma máscara. */
        const t = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        gsap.set(".veil", { opacity: 1 });
        gsap
          .timeline({ delay: 0.1 })
          .from(t.lines, { yPercent: 108, duration: 1.4, ease: EASE, stagger: 0.1 })
          .from(".hero-top > *", { y: 18, opacity: 0, duration: 1, ease: EASE, stagger: 0.08 }, 0.2)
          .from(".hero-foot", { y: 26, opacity: 0, duration: 1.1, ease: EASE }, "-=1")
          .from(".hero-line", { scaleX: 0, duration: 1.6, ease: "power3.inOut" }, "-=1.4");

        /* Ao rolar, a abertura se afasta devagar. */
        gsap.to(".hero-inner", {
          yPercent: -12,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });

        /* Títulos e parágrafos entram em linhas, quando chegam na tela. */
        gsap.utils.toArray<HTMLElement>(".lines").forEach((node) => {
          const s = SplitText.create(node, { type: "lines", mask: "lines" });
          gsap.from(s.lines, {
            yPercent: 105,
            duration: 1.15,
            ease: EASE,
            stagger: 0.08,
            scrollTrigger: { trigger: node, start: "top 88%" },
          });
        });

        /* Etiquetas e botões: só um deslize curto. */
        gsap.utils.toArray<HTMLElement>(".fade-up").forEach((node) => {
          gsap.from(node, {
            y: 22,
            opacity: 0,
            duration: 1,
            ease: EASE,
            scrollTrigger: { trigger: node, start: "top 92%" },
          });
        });

        /* Linhas finas que se desenham da esquerda para a direita. */
        gsap.utils.toArray<HTMLElement>(".draw").forEach((node) => {
          gsap.from(node, {
            scaleX: 0,
            duration: 1.5,
            ease: "power3.inOut",
            scrollTrigger: { trigger: node, start: "top 94%" },
          });
        });

        /* A madeira: a foto se abre de dentro para fora enquanto o veio se acomoda. */
        gsap
          .timeline({ scrollTrigger: { trigger: ".madeira", start: "top 80%", end: "center 45%", scrub: 0.6 } })
          .fromTo(".madeira-frame", { clipPath: "inset(16% 20% 16% 20%)" }, { clipPath: "inset(0%)", ease: "none" }, 0)
          .fromTo(".madeira-img", { scale: 1.3 }, { scale: 1, ease: "none" }, 0);

        /* O ofício: a foto sobe um pouco mais devagar que a página. */
        gsap.fromTo(
          ".oficio-img",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: ".oficio", start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        /* O manifesto acende palavra a palavra conforme a leitura. */
        const manifesto = SplitText.create(".manifesto-texto", { type: "words" });
        gsap.fromTo(
          manifesto.words,
          { opacity: 0.13 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: { trigger: ".manifesto-texto", start: "top 75%", end: "bottom 45%", scrub: true },
          },
        );

        /* Os números contam até o valor real. */
        gsap.utils.toArray<HTMLElement>(".conta").forEach((node) => {
          const alvo = Number(node.dataset.alvo ?? 0);
          const estado = { v: 0 };
          gsap.to(estado, {
            v: alvo,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: node, start: "top 96%", once: true },
            onUpdate: () => {
              node.firstChild!.textContent = String(Math.round(estado.v));
            },
          });
        });

        /* A coleção: a tela fica parada e a peça troca junto com o nome. */
        const mm = gsap.matchMedia();
        mm.add({ amplo: "(min-width: 768px)", estreito: "(max-width: 767px)" }, (contexto) => {
          const amplo = Boolean(contexto.conditions?.amplo);
          const nomes = gsap.utils.toArray<HTMLElement>(".col-nome");
          const fotos = gsap.utils.toArray<HTMLElement>(".col-foto");
          if (!nomes.length) return;
          const apagado = amplo ? 0.2 : 0;

          gsap.set(nomes, { opacity: apagado });
          gsap.set(nomes[0], { opacity: 1 });
          gsap.set(fotos, { autoAlpha: 0 });
          gsap.set(fotos[0], { autoAlpha: 1 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ".colecao",
              start: "top top",
              end: `+=${nomes.length * 62}%`,
              scrub: 0.5,
              pin: ".colecao-palco",
              anticipatePin: 1,
            },
          });
          nomes.forEach((_, i) => {
            if (i === 0) return;
            tl.to(nomes[i - 1], { opacity: apagado, duration: 0.3 }, i - 1)
              .to(nomes[i], { opacity: 1, duration: 0.3 }, i - 1)
              .to(fotos[i - 1], { autoAlpha: 0, duration: 0.3 }, i - 1)
              .fromTo(fotos[i], { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 0.3 }, i - 1);
          });
        });

        /* A encomenda passa na horizontal enquanto a página desce. */
        const trilho = el.querySelector<HTMLElement>(".etapas-trilho");
        if (trilho) {
          gsap.to(trilho, {
            x: () => -(trilho.scrollWidth - window.innerWidth + 24),
            ease: "none",
            scrollTrigger: {
              trigger: ".etapas",
              start: "top top",
              end: () => `+=${trilho.scrollWidth - window.innerWidth + 24}`,
              scrub: 0.5,
              pin: ".etapas-palco",
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      }, el);

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const [manifesto] = h.manifesto;

  return (
    <div ref={root} className="home">
      {/* Abertura */}
      <section className="hero flex min-h-[100svh] flex-col justify-between pb-10 pt-28 md:pt-32">
        <div className="hero-inner flex flex-1 flex-col justify-between">
          <div className="container-x hero-top flex items-start justify-between gap-6">
            <p className="eyebrow">{copy.brand}</p>
            <p className="eyebrow text-right">Santa Maria · RS</p>
          </div>

          <div className="container-x py-12">
            <h1 className="hero-title veil text-[clamp(2.6rem,9.5vw,9.5rem)]">
              <span className="block">Mobiliário</span>
              <span className="block whitespace-nowrap">com essência.</span>
            </h1>
          </div>

          <div className="container-x hero-foot">
            <div className="hero-line draw h-px origin-left bg-paper/20" />
            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
              <p className="max-w-[36ch] text-sand-soft md:col-span-5">{h.hero.support}</p>
              <div className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:col-start-7 md:justify-end">
                <Link href="/pecas" className="btn btn-primary">
                  {copy.buttons.seePieces}
                </Link>
                <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
              </div>
            </div>
          </div>
        </div>
        <div className="container-x mt-10 flex justify-center">
          <span className="scroll-cue" aria-hidden />
        </div>
      </section>

      {/* A madeira */}
      <section className="madeira py-24 md:py-40">
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-end md:gap-10">
          <figure className="md:col-span-7">
            <div className="madeira-frame relative aspect-square overflow-hidden">
              <Image
                src="/images/produtos/pecas-de-mesa-1.jpg"
                alt="Veio aberto de uma peça de mesa em madeira nativa"
                fill
                priority
                sizes="(min-width: 768px) 56vw, 92vw"
                className="madeira-img object-cover"
              />
            </div>
          </figure>
          <div className="md:col-span-4 md:col-start-9">
            <div className="fade-up">
              <Eyebrow i={0}>A madeira</Eyebrow>
            </div>
            <h2 className="lines mt-7 text-[clamp(1.5rem,3vw,2.7rem)]">{h.essences.items[0].title}</h2>
            <p className="lines mt-5 text-sand-soft">{h.essences.items[0].text}</p>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="flex min-h-[90svh] items-center py-24">
        <div className="container-x">
          <p className="manifesto-texto mx-auto max-w-[22ch] text-center font-serif text-[clamp(1.7rem,4.6vw,4.4rem)] font-light leading-[1.12] tracking-[-0.025em] text-paper">
            {manifesto}
          </p>
        </div>
      </section>

      {/* O ofício */}
      <section className="oficio py-24 md:py-40">
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-center md:gap-10">
          <div className="md:col-span-4 md:row-start-1">
            <div className="fade-up">
              <Eyebrow i={1}>O ofício</Eyebrow>
            </div>
            <h2 className="lines mt-7 text-[clamp(1.5rem,3vw,2.7rem)]">{h.essences.items[1].title}</h2>
            <p className="lines mt-5 text-sand-soft">{h.essences.items[1].text}</p>
          </div>
          <figure className="md:col-span-6 md:col-start-7 md:row-start-1">
            <div className="relative ml-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden">
              <div className="oficio-img absolute -inset-y-[7%] inset-x-0">
                <Image
                  src="/images/detalhes/raiz.jpg"
                  alt="Detalhe de uma raiz esculpida à mão"
                  fill
                  sizes="(min-width: 768px) 460px, 92vw"
                  className="object-cover"
                />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* Os números */}
      <section className="flex min-h-[90svh] items-center py-24">
        <div className="container-x w-full">
          <div className="fade-up">
            <Eyebrow i={2}>O ateliê</Eyebrow>
          </div>
          <dl className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
            {FATOS.map((f) => (
              <div key={f.rotulo}>
                <div className="draw h-px origin-left bg-paper/20" />
                <dd
                  className="conta mt-7 font-serif text-[clamp(3.4rem,9vw,8rem)] font-light leading-[0.9] tracking-[-0.04em] text-paper"
                  data-alvo={f.alvo}
                >
                  <span>{f.alvo}</span>
                  {f.sufixo}
                </dd>
                <dt className="mt-5 max-w-[20ch] text-sand-soft">{f.rotulo}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Para quem */}
      <section className="flex min-h-[90svh] items-center py-24">
        <div className="container-x text-center">
          <h2 className="lines mx-auto text-[clamp(1.7rem,5.4vw,5.4rem)]">
            <span className="block">Para quem quer</span>
            <span className="block">uma mobília única</span>
          </h2>
          <p className="lines mx-auto mt-10 max-w-[28ch] text-xl text-sand-soft md:text-2xl">{h.forWho.text}</p>
        </div>
      </section>

      {/* A coleção */}
      <section className="colecao">
        <div className="colecao-palco flex min-h-[100svh] items-center py-20">
          <div className="container-x grid w-full gap-10 md:grid-cols-12 md:items-center">
            <div className="order-2 md:order-1 md:col-span-5">
              <Eyebrow i={3}>A coleção</Eyebrow>
              <ul className="col-list mt-6 md:mt-10">
                {cats.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/pecas#${c.slug}`}
                      className="col-nome block py-1 font-serif text-[clamp(1.6rem,4.4vw,2.6rem)] font-light leading-tight tracking-[-0.02em] text-paper transition-colors hover:text-ring md:py-1.5"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-[32ch] text-sand-soft md:mt-12">{h.pieces.support}</p>
              <Link href="/pecas" className="btn btn-ghost mt-8">
                {copy.buttons.seeAllPieces}
              </Link>
            </div>

            <div className="order-1 md:order-2 md:col-span-6 md:col-start-7">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] md:max-w-[440px]">
                {cats.map((c) => {
                  const capa = CAPA[c.slug];
                  return (
                    <div key={c.slug} className="col-foto absolute inset-0 overflow-hidden">
                      {capa ? (
                        <Image
                          src={capa}
                          alt={c.title}
                          fill
                          sizes="(min-width: 768px) 440px, 80vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center border border-edge">
                          <span className="eyebrow">Sob encomenda</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A encomenda */}
      <section className="etapas">
        <div className="etapas-palco flex h-[100svh] flex-col justify-center overflow-hidden">
          <div className="container-x">
            <Eyebrow i={4}>A encomenda</Eyebrow>
            <h2 className="mt-7 text-[clamp(1.5rem,3vw,2.7rem)]">{h.process.title}</h2>
          </div>
          <div className="etapas-trilho mt-12 flex w-max gap-5 px-6 md:mt-16 md:gap-8 md:pl-[max(1.5rem,calc((100vw-76rem)/2))]">
            {h.process.steps.map((step, i) => (
              <article
                key={step.title}
                className="flex h-[42svh] w-[76vw] flex-col justify-between border-t border-edge pt-7 sm:w-[46vw] md:h-[46svh] md:w-[25vw] md:pt-9"
              >
                <span className="font-serif text-[clamp(2.6rem,5vw,4.4rem)] font-light leading-none tracking-[-0.03em] text-ring/70">
                  {num(i)}
                </span>
                <div>
                  <h3 className="text-base md:text-lg">{step.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-sand-soft">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dúvidas */}
      <section className="py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="fade-up">
              <Eyebrow i={5}>Dúvidas</Eyebrow>
            </div>
            <h2 className="lines mt-7 text-[clamp(1.5rem,3vw,2.7rem)]">{h.faq.title}</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {h.faq.items.map((item) => (
              <details key={item.q} className="border-b border-edge py-6 first:border-t">
                <summary className="flex items-center justify-between gap-6 text-lg text-paper">
                  <span>{item.q}</span>
                  <svg
                    className="faq-plus h-4 w-4 shrink-0 text-ring transition-transform duration-200"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden
                  >
                    <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </summary>
                <p className="mt-4 max-w-[52ch] text-sand-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* O convite */}
      <section className="flex min-h-[90svh] items-center py-24">
        <div className="container-x text-center">
          <h2 className="lines mx-auto text-[clamp(1.6rem,4.6vw,4.4rem)]">
            <span className="block">Conte o que o</span>
            <span className="block whitespace-nowrap">seu espaço pede</span>
          </h2>
          <p className="lines mx-auto mt-8 max-w-[34ch] text-sand-soft">{h.closing.text}</p>
          <div className="fade-up mt-12">
            <OpenLeadButton className="btn btn-primary">{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </div>
      </section>
    </div>
  );
}
