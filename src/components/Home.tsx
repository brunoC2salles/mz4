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
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Números do ateliê, ditados pelo cliente. */
const FATOS = [
  { alvo: 200, sufixo: "+", rotulo: "Peças entregues" },
  { alvo: 12, sufixo: "", rotulo: "Anos fazendo móveis" },
  { alvo: 25, sufixo: "", rotulo: "Anos envolvidos com construção" },
];

/** Uma foto por categoria. Trocar o arquivo mantendo o nome atualiza o site. */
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
    <p className="eyebrow rv">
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

    document.fonts.ready.then(() => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        /* ABERTURA ao carregar: a cadeira acende no escuro e o título sobe linha a linha. */
        const titulo = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        gsap.set(".veil", { opacity: 1 });
        gsap
          .timeline({ delay: 0.1 })
          .fromTo(".hero-img", { filter: "brightness(0)", "--a": "0%", "--b": "18%" }, { filter: "brightness(0.85)", "--a": "48%", "--b": "100%", duration: 2.4, ease: "power2.out" }, 0)
          .from(titulo.lines, { yPercent: 110, duration: 1.5, ease: "expo.out", stagger: 0.12 }, 0.35)
          .from(".hero-line", { scaleX: 0, duration: 1.6, ease: "power3.inOut" }, 0.8)
          .from(".hero-foot > *", { y: 24, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.1 }, 1.1);

        /* ABERTURA ao rolar: o título sobe e a cadeira se aproxima e volta ao escuro. */
        gsap
          .timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
          .to(".hero-copy", { yPercent: -18, opacity: 0, ease: "none" }, 0)
          .to(".hero-img", { scale: 1.12, yPercent: 8, filter: "brightness(0.25)", ease: "none" }, 0);

        /* Todo bloco de texto se revela acompanhando a rolagem (e volta a sumir se subir). */
        gsap.utils.toArray<HTMLElement>(".rv").forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0, y: 46 },
            { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: node, start: "top 96%", end: "top 66%", scrub: 0.4 } },
          );
        });

        /* Títulos: cada linha sobe por trás de uma máscara, no ritmo da rolagem. */
        gsap.utils.toArray<HTMLElement>(".rv-lines").forEach((node) => {
          const s = SplitText.create(node, { type: "lines", mask: "lines" });
          gsap.fromTo(
            s.lines,
            { yPercent: 105 },
            { yPercent: 0, stagger: 0.15, ease: "none", scrollTrigger: { trigger: node, start: "top 95%", end: "top 62%", scrub: 0.4 } },
          );
        });

        /* Fotos: acendem e se abrem no escuro enquanto a seção chega. */
        gsap.utils.toArray<HTMLElement>(".lamp").forEach((node) => {
          const img = node.querySelector("img");
          gsap
            .timeline({ scrollTrigger: { trigger: node, start: "top 95%", end: "center 50%", scrub: 0.5 } })
            .fromTo(node, { "--a": "0%", "--b": "22%" }, { "--a": "50%", "--b": "100%", ease: "none" }, 0)
            .fromTo(img, { filter: "brightness(0.15)", scale: 1.25 }, { filter: "brightness(0.9)", scale: 1, ease: "none" }, 0);
        });

        /* Manifesto: as palavras acendem uma a uma, no ritmo da leitura. */
        gsap.utils.toArray<HTMLElement>(".manifesto").forEach((node) => {
          const s = SplitText.create(node, { type: "words" });
          gsap.fromTo(
            s.words,
            { opacity: 0.08 },
            { opacity: 1, stagger: 0.2, ease: "none", scrollTrigger: { trigger: node, start: "top 85%", end: "bottom 50%", scrub: 0.4 } },
          );
        });

        /* Linhas finas que se desenham com a rolagem. */
        gsap.utils.toArray<HTMLElement>(".draw").forEach((node) => {
          gsap.fromTo(
            node,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { trigger: node, start: "top 95%", end: "top 65%", scrub: 0.4 } },
          );
        });

        /* Números contam até o valor real quando aparecem. */
        gsap.utils.toArray<HTMLElement>(".conta").forEach((node) => {
          const alvo = Number(node.dataset.alvo ?? 0);
          const estado = { v: 0 };
          node.firstChild!.textContent = "0";
          gsap.to(estado, {
            v: alvo,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: { trigger: node, start: "top 90%", once: true },
            onUpdate: () => {
              node.firstChild!.textContent = String(Math.round(estado.v));
            },
          });
        });

        /* COLEÇÃO: a tela fica parada e a peça acende junto com o nome. */
        const mm = gsap.matchMedia();
        mm.add({ amplo: "(min-width: 768px)", estreito: "(max-width: 767px)" }, (c) => {
          const amplo = Boolean(c.conditions?.amplo);
          const nomes = gsap.utils.toArray<HTMLElement>(".col-nome");
          const fotos = gsap.utils.toArray<HTMLElement>(".col-foto");
          if (!nomes.length) return;
          const apagado = amplo ? 0.18 : 0;
          gsap.set(nomes, { opacity: apagado });
          gsap.set(nomes[0], { opacity: 1 });
          gsap.set(fotos, { autoAlpha: 0 });
          gsap.set(fotos[0], { autoAlpha: 1 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ".colecao",
              start: "top top",
              end: `+=${nomes.length * 60}%`,
              scrub: 0.5,
              pin: ".colecao-palco",
              anticipatePin: 1,
            },
          });
          nomes.forEach((_, i) => {
            if (i === 0) return;
            tl.to(nomes[i - 1], { opacity: apagado, duration: 0.3 }, i - 1)
              .to(nomes[i], { opacity: 1, duration: 0.3 }, i - 1)
              .to(fotos[i - 1], { autoAlpha: 0, filter: "brightness(0.2)", duration: 0.3 }, i - 1)
              .fromTo(fotos[i], { autoAlpha: 0, filter: "brightness(0.2)", scale: 1.08 }, { autoAlpha: 1, filter: "brightness(1)", scale: 1, duration: 0.3 }, i - 1);
          });
        });

        /* ENCOMENDA: as etapas passam na horizontal enquanto a página desce. */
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

  return (
    <div ref={root} className="home">
      {/* Abertura */}
      <section className="hero relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 md:pb-16">
        <div className="hero-img dissolve absolute right-[-22vw] top-[6svh] aspect-[569/1124] h-[78svh] opacity-60 sm:right-[-6vw] sm:opacity-80 md:right-[4vw] md:top-[7svh] md:h-[86svh] md:opacity-100">
          <Image
            src="/images/produtos/cadeiras-2.jpg"
            alt="Cadeira esculpida em madeira nativa"
            fill
            priority
            sizes="(min-width: 768px) 44svh, 60vw"
            className="object-cover"
          />
        </div>
        <div className="hero-copy container-x relative">
          <h1 className="hero-title veil text-[clamp(2.7rem,9vw,9rem)]">
            <span className="block">Mobiliário</span>
            <span className="block whitespace-nowrap">com essência.</span>
          </h1>
          <div className="hero-line mt-10 h-px origin-left bg-paper/25 md:mt-12" />
          <div className="hero-foot mt-8 grid gap-8 md:grid-cols-12 md:items-end">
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

      {/* A madeira */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="lamp dissolve relative aspect-[8/7] w-full md:absolute md:left-[-6vw] md:top-1/2 md:w-[58vw] md:max-w-[920px] md:-translate-y-1/2">
          <Image
            src="/images/detalhes/tabua.jpg"
            alt="Veio aberto de uma peça em madeira nativa"
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="container-x relative grid md:min-h-[78svh] md:grid-cols-12 md:items-center">
          <div className="-mt-10 md:col-span-4 md:col-start-9 md:mt-0">
            <Eyebrow i={0}>A madeira</Eyebrow>
            <h2 className="rv-lines mt-6 text-[clamp(1.8rem,3.4vw,3.2rem)]">{h.essences.items[0].title}</h2>
            <p className="rv mt-5 text-sand-soft">{h.essences.items[0].text}</p>
          </div>
        </div>
      </section>

      {/* Manifesto: 2 linhas no computador, 3 no celular */}
      <section className="py-20 md:py-28">
        <div className="container-x text-center font-serif font-light leading-[1.18] tracking-[-0.025em] text-paper">
          <p className="manifesto text-[4.9vw] md:hidden">
            <span className="block whitespace-nowrap">Toda peça começa em um lugar.</span>
            <span className="block whitespace-nowrap">Nosso trabalho é respeitar a forma</span>
            <span className="block whitespace-nowrap">que o tempo deu a ela.</span>
          </p>
          <p className="manifesto hidden text-[min(3.9vw,3.3rem)] md:block">
            <span className="block whitespace-nowrap">Toda peça começa em um lugar. Nosso trabalho</span>
            <span className="block whitespace-nowrap">é respeitar a forma que o tempo deu a ela.</span>
          </p>
        </div>
      </section>

      {/* O ofício */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="lamp dissolve relative mx-auto aspect-[720/1040] w-[86vw] max-w-[460px] md:absolute md:right-[2vw] md:top-1/2 md:w-[36vw] md:max-w-[560px] md:-translate-y-1/2">
          <Image
            src="/images/detalhes/raiz.jpg"
            alt="Detalhe de uma raiz esculpida à mão"
            fill
            sizes="(min-width: 768px) 36vw, 86vw"
            className="object-cover"
          />
        </div>
        <div className="container-x relative grid md:min-h-[82svh] md:grid-cols-12 md:items-center">
          <div className="-mt-10 md:col-span-5 md:mt-0">
            <Eyebrow i={1}>O ofício</Eyebrow>
            <h2 className="rv-lines mt-6 text-[clamp(1.8rem,3.4vw,3.2rem)]">{h.essences.items[1].title}</h2>
            <p className="rv mt-5 max-w-[34ch] text-sand-soft">{h.essences.items[1].text}</p>
          </div>
        </div>
      </section>

      {/* O ateliê em números */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Eyebrow i={2}>O ateliê</Eyebrow>
          <dl className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
            {FATOS.map((f) => (
              <div key={f.rotulo}>
                <div className="draw h-px origin-left bg-paper/20" />
                <dd
                  className="conta rv mt-7 font-serif text-[clamp(3.6rem,9vw,8rem)] font-light leading-[0.9] tracking-[-0.04em] text-paper"
                  data-alvo={f.alvo}
                >
                  <span>{f.alvo}</span>
                  {f.sufixo}
                </dd>
                <dt className="rv mt-5 max-w-[20ch] text-sand-soft">{f.rotulo}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Para quem */}
      <section className="py-20 md:py-28">
        <div className="container-x text-center">
          <h2 className="rv-lines mx-auto text-[clamp(1.9rem,5.4vw,5.4rem)]">
            <span className="block">Para quem quer</span>
            <span className="block">uma mobília única</span>
          </h2>
          <p className="rv mx-auto mt-8 max-w-[28ch] text-xl text-sand-soft md:text-2xl">{h.forWho.text}</p>
        </div>
      </section>

      {/* A coleção */}
      <section className="colecao">
        <div className="colecao-palco flex h-[100svh] items-center overflow-hidden py-20">
          <div className="container-x grid w-full gap-6 md:grid-cols-12 md:items-center md:gap-10">
            <div className="order-2 md:order-1 md:col-span-5">
              <p className="eyebrow">
                <span className="text-ring">(04)</span> A coleção
              </p>
              <ul className="col-list mt-5 md:mt-10">
                {cats.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/pecas#${c.slug}`}
                      className="col-nome block py-1 font-serif text-[clamp(1.7rem,4.4vw,2.7rem)] font-light leading-tight tracking-[-0.02em] text-paper transition-colors hover:text-ring md:py-1.5"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/pecas" className="btn btn-ghost mt-8 md:mt-12">
                {copy.buttons.seeAllPieces}
              </Link>
            </div>

            <div className="order-1 md:order-2 md:col-span-7">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] md:max-w-[580px]">
                {cats.map((c) => {
                  const capa = CAPA[c.slug];
                  return (
                    <div key={c.slug} className="col-foto dissolve absolute inset-0">
                      {capa ? (
                        <Image src={capa} alt={c.title} fill sizes="(min-width: 768px) 580px, 90vw" className="object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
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
            <p className="eyebrow">
              <span className="text-ring">(05)</span> A encomenda
            </p>
            <h2 className="mt-6 text-[clamp(1.8rem,3.4vw,3.2rem)]">{h.process.title}</h2>
          </div>
          <div className="etapas-trilho mt-12 flex w-max gap-5 px-6 md:mt-16 md:gap-8 md:pl-[max(1.5rem,calc((100vw-76rem)/2))]">
            {h.process.steps.map((step, i) => (
              <article
                key={step.title}
                className="flex h-[40svh] w-[76vw] flex-col justify-between border-t border-edge pt-7 sm:w-[46vw] md:h-[44svh] md:w-[25vw] md:pt-9"
              >
                <span className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] font-light leading-none tracking-[-0.03em] text-ring">
                  {num(i)}
                </span>
                <div>
                  <h3 className="text-lg md:text-xl">{step.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-sand-soft">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dúvidas */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow i={5}>Dúvidas</Eyebrow>
            <h2 className="rv-lines mt-6 text-[clamp(1.8rem,3.4vw,3.2rem)]">{h.faq.title}</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {h.faq.items.map((item) => (
              <details key={item.q} className="rv border-b border-edge py-6 first:border-t">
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

      {/* O convite */}
      <section className="py-24 md:py-36">
        <div className="container-x text-center">
          <h2 className="rv-lines mx-auto text-[clamp(1.8rem,4.6vw,4.4rem)]">
            <span className="block">Conte o que o</span>
            <span className="block whitespace-nowrap">seu espaço pede</span>
          </h2>
          <p className="rv mx-auto mt-8 max-w-[34ch] text-sand-soft">{h.closing.text}</p>
          <div className="rv mt-10">
            <OpenLeadButton className="btn btn-primary">{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </div>
      </section>
    </div>
  );
}
