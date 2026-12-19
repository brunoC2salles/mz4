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

/** Ficha técnica, com frases que já estão no site. */
const FICHA = [
  { rotulo: "Madeira", valor: "Nativa e sustentável" },
  { rotulo: "Feitio", valor: "À mão, do primeiro traço ao último acabamento" },
  { rotulo: "Produção", valor: "Sob encomenda" },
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

/** Margem lateral igual à do container, para o texto alinhar com o resto do site. */
const MARGEM = "px-6 md:px-[max(1.5rem,calc((100vw-76rem)/2))]";

function Eyebrow({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <p className="eyebrow rv">
      <span className="text-ring">({num(i)})</span> {children}
    </p>
  );
}

/** Linha de cota a lápis: traço fino com as duas marcas de ponta, como num projeto de marcenaria. */
function Cota({ vertical = false, className = "" }: { vertical?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`cota ${vertical ? "cota-v" : "cota-h"} ${className}`}>
      <i />
      <i />
    </div>
  );
}

/** Marca de esquadro, usada como separador na faixa de categorias. */
function Marca() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-[0.32em] w-[0.32em] shrink-0 text-ring" fill="none">
      <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Foto em meia tela: ocupa metade da largura, colada na borda, e desliza com a rolagem. */
function Meia({ src, alt, lado, className = "" }: { src: string; alt: string; lado: "esq" | "dir"; className?: string }) {
  return (
    <div className={`meia meia-${lado} relative overflow-hidden ${className}`}>
      <div className="solta absolute inset-x-0 -inset-y-[10%]">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

export function Home() {
  const root = useRef<HTMLDivElement>(null);
  const cats = copy.products.items;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        /* ABERTURA ao carregar: a cadeira acende no escuro, o título sobe e a cota se traça. */
        const titulo = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        gsap.set(".veil", { opacity: 1 });
        gsap
          .timeline({ delay: 0.1 })
          .fromTo(
            ".hero .solta",
            { filter: "brightness(0)", scale: 1.18 },
            { filter: "brightness(0.95)", scale: 1.04, duration: 2.6, ease: "power2.out" },
            0,
          )
          .from(titulo.lines, { yPercent: 110, duration: 1.5, ease: "expo.out", stagger: 0.12 }, 0.35)
          .from(".hero .cota", { scaleX: 0, duration: 1.6, ease: "power3.inOut" }, 0.8)
          .from(".hero-foot > *", { y: 24, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.1 }, 1.1);

        gsap
          .timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
          .to(".hero-copy", { yPercent: -14, opacity: 0.25, ease: "none" }, 0)
          .to(".hero .solta", { yPercent: 9, filter: "brightness(0.35)", ease: "none" }, 0);

        /* Fotos em meia tela: deslizam junto com a página, com zoom leve, e acendem ao chegar. */
        gsap.utils.toArray<HTMLElement>(".meia").forEach((node) => {
          const solta = node.querySelector(".solta");
          if (!solta || node.closest(".hero")) return;
          gsap.fromTo(
            solta,
            { yPercent: -7, scale: 1.14 },
            { yPercent: 7, scale: 1, ease: "none", scrollTrigger: { trigger: node, start: "top bottom", end: "bottom top", scrub: true } },
          );
          gsap.fromTo(
            solta,
            { filter: "brightness(0.12)" },
            { filter: "brightness(0.95)", ease: "none", scrollTrigger: { trigger: node, start: "top 92%", end: "top 30%", scrub: 0.5 } },
          );
        });

        /* Faixa de categorias: corre na horizontal no ritmo da rolagem. */
        const faixa = el.querySelector<HTMLElement>(".faixa-trilho");
        if (faixa) {
          gsap.fromTo(
            faixa,
            { xPercent: 0 },
            { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".faixa", start: "top bottom", end: "bottom top", scrub: 0.6 } },
          );
        }

        /* Palavra gigante: a madeira corre por dentro das letras e acende. */
        gsap.fromTo(
          ".palavra",
          { "--py": "0%", scale: 0.94 },
          { "--py": "100%", scale: 1, ease: "none", scrollTrigger: { trigger: ".palavra", start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.fromTo(
          ".palavra",
          { filter: "brightness(0.25)" },
          { filter: "brightness(1.1)", ease: "none", scrollTrigger: { trigger: ".palavra", start: "top 95%", end: "center 55%", scrub: 0.5 } },
        );

        /* Cotas a lápis se traçam enquanto a seção chega. */
        gsap.utils.toArray<HTMLElement>(".cota").forEach((node) => {
          if (node.closest(".hero")) return;
          const vertical = node.classList.contains("cota-v");
          gsap.fromTo(
            node,
            vertical ? { scaleY: 0 } : { scaleX: 0 },
            {
              ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
              ease: "none",
              scrollTrigger: { trigger: node.parentElement, start: "top 85%", end: "top 25%", scrub: 0.5 },
            },
          );
        });

        /* Réguas dos números: as marcas aparecem da esquerda para a direita. */
        gsap.utils.toArray<HTMLElement>(".regua").forEach((node) => {
          gsap.fromTo(
            node,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: node, start: "top 92%", end: "top 55%", scrub: 0.5 } },
          );
        });

        /* Todo bloco de texto se revela acompanhando a rolagem (e volta a sumir se subir). */
        gsap.utils.toArray<HTMLElement>(".rv").forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: node, start: "top 96%", end: "top 68%", scrub: 0.4 } },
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

        /* Linhas da ficha técnica se desenham. */
        gsap.utils.toArray<HTMLElement>(".draw").forEach((node) => {
          gsap.fromTo(
            node,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { trigger: node, start: "top 95%", end: "top 70%", scrub: 0.4 } },
          );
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

        /* COLEÇÃO: a tela fica parada e a peça troca junto com o nome. */
        const nomes = gsap.utils.toArray<HTMLElement>(".col-nome");
        const fotos = gsap.utils.toArray<HTMLElement>(".col-foto");
        if (nomes.length) {
          const apagado = window.innerWidth >= 768 ? 0.18 : 0;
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
              refreshPriority: 2,
            },
          });
          nomes.forEach((_, i) => {
            if (i === 0) return;
            tl.to(nomes[i - 1], { opacity: apagado, duration: 0.3 }, i - 1)
              .to(nomes[i], { opacity: 1, duration: 0.3 }, i - 1)
              .to(fotos[i - 1], { autoAlpha: 0, duration: 0.3 }, i - 1)
              .fromTo(fotos[i], { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.3 }, i - 1);
          });
        }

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
              refreshPriority: 1,
            },
          });
        }
      }, el);

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    const aoCarregar = () => ScrollTrigger.refresh();
    window.addEventListener("load", aoCarregar);

    return () => {
      cancelled = true;
      window.removeEventListener("load", aoCarregar);
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={root} className="home">
      {/* Abertura: texto de um lado, cadeira em meia tela do outro */}
      <section className="hero relative grid min-h-[100svh] md:grid-cols-2">
        <Meia
          src="/images/produtos/cadeiras-2.jpg"
          alt="Cadeira esculpida em madeira nativa"
          lado="dir"
          className="h-[58svh] md:order-2 md:h-[100svh]"
        />
        <div className={`hero-copy relative -mt-16 flex flex-col justify-end pb-12 md:order-1 md:mt-0 md:justify-center md:pb-0 ${MARGEM} md:pr-12`}>
          <h1 className="hero-title veil text-[13.5vw] md:text-[min(6.8vw,7rem)]">
            <span className="block">Mobiliário</span>
            <span className="block whitespace-nowrap">com essência.</span>
          </h1>
          <Cota className="relative mt-10 w-full md:mt-12" />
          <div className="hero-foot mt-8 flex flex-col gap-8">
            <p className="max-w-[36ch] text-sand-soft">{h.hero.support}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/pecas" className="btn btn-primary">
                {copy.buttons.seePieces}
              </Link>
              <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de categorias que corre com a rolagem */}
      <section className="faixa overflow-hidden border-y border-edge py-6 md:py-8" aria-label="Categorias">
        <div className="faixa-trilho flex w-max items-center whitespace-nowrap font-serif text-[clamp(2.2rem,6vw,5.4rem)] font-light leading-none tracking-[-0.02em] text-paper">
          {[0, 1].map((copia) => (
            <div key={copia} className="flex items-center" aria-hidden={copia === 1}>
              {cats.map((c) => (
                <span key={c.slug} className="flex items-center">
                  <span className="px-[0.45em]">{c.title}</span>
                  <Marca />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Palavra gigante com a madeira por dentro das letras */}
      <section className="overflow-hidden py-14 md:py-20" aria-hidden>
        <p className="palavra mx-auto w-fit whitespace-nowrap font-serif leading-[0.86]">Essência</p>
      </section>

      {/* A madeira: foto à esquerda, texto e ficha técnica à direita */}
      <section className="relative grid items-center md:grid-cols-2">
        <div className="relative">
          <Meia src="/images/detalhes/tabua.jpg" alt="Veio aberto de uma peça em madeira nativa" lado="esq" className="h-[62svh] md:h-[96svh]" />
          <Cota vertical className="absolute right-4 top-[12%] h-[76%] md:right-6" />
        </div>
        <div className={`relative -mt-10 pb-6 md:mt-0 md:pb-0 md:pl-14 ${MARGEM} md:pl-14`}>
          <Eyebrow i={0}>A madeira</Eyebrow>
          <h2 className="rv-lines mt-6 text-[11vw] md:whitespace-nowrap md:text-[min(4.5vw,4.6rem)]">{h.essences.items[0].title}</h2>
          <p className="rv mt-6 max-w-[38ch] text-lg text-sand-soft">{h.essences.items[0].text}</p>
          <dl className="ficha mt-12">
            {FICHA.map((f) => (
              <div key={f.rotulo}>
                <div className="draw h-px origin-left bg-paper/20" />
                <div className="rv grid grid-cols-[7.5rem_1fr] gap-4 py-4">
                  <dt className="eyebrow pt-1">{f.rotulo}</dt>
                  <dd className="text-paper">{f.valor}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Manifesto: 2 linhas no computador, 3 no celular */}
      <section className="py-24 md:py-32">
        <div className="container-x text-center font-serif font-light leading-[1.18] tracking-[-0.025em] text-paper">
          <p className="manifesto text-[5.6vw] md:hidden">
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

      {/* O ofício: texto à esquerda, foto à direita */}
      <section className="relative grid items-center md:grid-cols-2">
        <div className="relative md:order-2">
          <Meia src="/images/detalhes/veio-cadeira.jpg" alt="Encosto de uma cadeira esculpida à mão, com o veio aparente" lado="dir" className="h-[62svh] md:h-[96svh]" />
          <Cota className="absolute bottom-6 left-[12%] w-[76%]" />
        </div>
        <div className={`relative -mt-10 pb-6 md:order-1 md:mt-0 md:pb-0 md:pr-14 ${MARGEM} md:pr-14`}>
          <Eyebrow i={1}>O ofício</Eyebrow>
          <h2 className="rv-lines mt-6 text-[11vw] md:whitespace-nowrap md:text-[min(4.5vw,4.6rem)]">{h.essences.items[1].title}</h2>
          <p className="rv mt-6 max-w-[38ch] text-lg text-sand-soft">{h.essences.items[1].text}</p>
          <Cota className="relative mt-12 w-full max-w-[28rem]" />
        </div>
      </section>

      {/* O ateliê em números, sobre réguas */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <Eyebrow i={2}>O ateliê</Eyebrow>
          <dl className="mt-12 grid gap-14 md:mt-16 md:grid-cols-3 md:gap-10">
            {FATOS.map((f) => (
              <div key={f.rotulo}>
                <div className="regua" aria-hidden />
                <dd
                  className="conta rv mt-8 font-serif text-[clamp(4rem,10vw,9rem)] font-light leading-[0.9] tracking-[-0.04em] text-paper"
                  data-alvo={f.alvo}
                >
                  <span>{f.alvo}</span>
                  {f.sufixo}
                </dd>
                <dt className="rv mt-5 max-w-[20ch] text-lg text-sand-soft">{f.rotulo}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Para quem */}
      <section className="pb-24 md:pb-32">
        <div className="container-x text-center">
          <h2 className="rv-lines mx-auto text-[10.5vw] md:whitespace-nowrap md:text-[min(5.6vw,5.6rem)]">
            <span className="block md:inline">Para quem quer </span>
            <span className="block md:inline">uma mobília única</span>
          </h2>
          <p className="rv mx-auto mt-8 text-xl text-sand-soft md:whitespace-nowrap md:text-2xl">{h.forWho.text}</p>
        </div>
      </section>

      {/* A coleção: lista à esquerda, peça em meia tela à direita */}
      <section className="colecao">
        <div className="colecao-palco grid h-[100svh] overflow-hidden md:grid-cols-2">
          <div className="relative h-[44svh] md:order-2 md:h-full">
            {cats.map((c) => {
              const capa = CAPA[c.slug];
              return (
                <div key={c.slug} className="col-foto meia meia-dir absolute inset-0">
                  {capa ? (
                    <Image src={capa} alt={c.title} fill loading="eager" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="eyebrow">Sob encomenda</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className={`flex flex-col justify-center pb-8 md:order-1 md:pb-0 ${MARGEM} md:pr-12`}>
            <p className="eyebrow">
              <span className="text-ring">(03)</span> A coleção
            </p>
            <ul className="col-list mt-5 md:mt-10">
              {cats.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/pecas#${c.slug}`}
                    className="col-nome block py-0.5 font-serif text-[clamp(1.9rem,min(3vw,5.2svh),2.5rem)] font-light leading-[1.15] tracking-[-0.02em] text-paper transition-colors hover:text-ring"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/pecas" className="btn btn-ghost mt-8 self-start md:mt-10">
              {copy.buttons.seeAllPieces}
            </Link>
          </div>
        </div>
      </section>

      {/* A encomenda */}
      <section className="etapas">
        <div className="etapas-palco flex h-[100svh] flex-col justify-center overflow-hidden">
          <div className="container-x">
            <p className="eyebrow">
              <span className="text-ring">(04)</span> A encomenda
            </p>
            <h2 className="mt-6 text-[10.5vw] md:whitespace-nowrap md:text-[min(6vw,6rem)]">{h.process.title}</h2>
          </div>
          <div className="etapas-trilho mt-12 flex w-max gap-5 px-6 md:mt-16 md:gap-8 md:pl-[max(1.5rem,calc((100vw-76rem)/2))]">
            {h.process.steps.map((step, i) => (
              <article
                key={step.title}
                className="flex w-[76vw] flex-col gap-14 border-t border-edge pt-7 sm:w-[46vw] md:w-[25vw] md:gap-20 md:pt-9"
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
          <div className="md:col-span-12">
            <Eyebrow i={4}>Dúvidas</Eyebrow>
            <h2 className="rv-lines mt-6 text-[11vw] md:whitespace-nowrap md:text-[min(6vw,6rem)]">{h.faq.title}</h2>
          </div>
          <div className="md:col-span-8 md:col-start-5">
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
      <section className="py-24 md:py-32">
        <div className="container-x text-center">
          <Cota className="relative mx-auto mb-14 w-[min(100%,34rem)]" />
          <h2 className="rv-lines mx-auto text-[10.5vw] md:whitespace-nowrap md:text-[min(5.6vw,5.6rem)]">
            <span className="block md:inline">Conte o que o </span>
            <span className="block whitespace-nowrap md:inline">seu espaço pede</span>
          </h2>
          <p className="rv mx-auto mt-8 max-w-[34ch] text-lg text-sand-soft">{h.closing.text}</p>
          <div className="rv mt-10">
            <OpenLeadButton className="btn btn-primary">{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </div>
      </section>
    </div>
  );
}
