"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy } from "@/content/pt";
import { OpenLeadButton } from "./OpenLeadButton";
import { animarPilha, scrub } from "./pilha";
import { semViuva } from "./semViuva";

gsap.registerPlugin(ScrollTrigger);

const h = copy.home;

/** Frases que aparecem entre as fatias da tábua (todas já presentes no texto do site). */
const FRASES = ["Madeira nativa", "Feita à mão", "Sob encomenda", "Para durar por gerações"];

/** Números do ateliê, ditados pelo cliente. */
const SECUNDARIOS: { alvo: number; rotulo: string; antes?: string; conta: boolean }[] = [
  { alvo: 2019, antes: "Desde", rotulo: "Fazendo móveis", conta: false },
  { alvo: 36, rotulo: "Anos envolvidos com construção", conta: true },
];

export function Home() {
  const root = useRef<HTMLDivElement>(null);
  const cats = copy.products.items;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let ctx: gsap.Context | undefined;
    let cancelado = false;

    document.fonts.ready.then(() => {
      if (cancelado) return;
      ctx = gsap.context(() => {
        /* ABERTURA: o título sobe e a tábua se estende; rolando, ela se abre em fatias */
        const tabua = el.querySelector<HTMLElement>(".tabua")!;
        const fatias = gsap.utils.toArray<HTMLElement>(".fatia", tabua);
        const fendas = gsap.utils.toArray<HTMLElement>(".fenda", tabua);

        /* o MZ4 só aparece com a fonte certa já carregada (nunca na fonte reserva, mais larga) */
        gsap.set(".titulo-marca", { visibility: "visible" });
        gsap.from(".titulo-marca .nw", { yPercent: 105, duration: 1.3, ease: "expo.out", stagger: 0.12 });
        gsap.from(tabua, { scaleX: 0, duration: 1.6, ease: "expo.inOut", transformOrigin: "left center", delay: 0.2 });

        /* As fatias se afastam só o quanto cabe na tela, e a tábua vai para o centro:
           as quatro frases ficam inteiras, também no celular */
        /* Medidas pela própria tela da abertura (não pela rolagem atual): a tábua aberta fica
           centrada no espaço abaixo do cabeçalho e as fatias não passam por cima dele */
        const palco = el.querySelector<HTMLElement>(".abertura .palco")!;
        const TOPO = 96;
        const alt = tabua.offsetHeight;
        const area = palco.clientHeight - TOPO;
        const abre = Math.max(36, Math.min(0.14 * palco.clientHeight, (area * 0.9 - alt) / 4));
        const centro = TOPO + area / 2 - (tabua.offsetTop + alt / 2);
        const tl = gsap.timeline({ scrollTrigger: scrub(".abertura", "top top", "bottom bottom", 0.8) });
        tl.to(".titulo-marca", { yPercent: -18, opacity: 0.12, duration: 0.3 }, 0)
          .to(tabua, { y: centro, duration: 0.5, ease: "power2.inOut" }, 0.05);
        fatias.forEach((f, i) =>
          tl.to(f, { y: (i - 2) * abre, rotate: (i - 2) * 0.6, duration: 0.5, ease: "power2.inOut" }, 0.05),
        );
        /* as frases andam junto com as fatias (ficam sempre no meio da fresta) e acendem em sequência */
        fendas.forEach((d, i) => {
          tl.to(d, { y: (i - 1.5) * abre, duration: 0.5, ease: "power2.inOut" }, 0.05);
          tl.to(d, { opacity: 1, duration: 0.2 }, 0.3 + i * 0.05);
        });
        tl.to(fatias, { xPercent: (i: number) => (i % 2 ? 130 : -130), duration: 0.35, ease: "power2.in", stagger: 0.02 }, 0.75)
          .set(fatias, { autoAlpha: 0 }, 1.0)
          .to(fendas, { opacity: 0, duration: 0.2 }, 0.82)
          /* depois da tábua, o MZ4 dá lugar à frase "Mobiliário com essência." */
          .to(".titulo-marca", { opacity: 0, duration: 0.1 }, 0.9)
          .set(".titulo-frase", { opacity: 1 }, 1.0)
          .fromTo(".titulo-frase .nw", { yPercent: 105 }, { yPercent: 0, duration: 0.3, stagger: 0.08, ease: "power3.out" }, 1.0)
          .set(tabua, { y: 0 }, 1.0)
          .to(".base", { opacity: 1, duration: 0.3 }, 1.05)
          /* a abertura fica completa na tela por um instante antes do manifesto chegar */
          .to({}, { duration: 0.4 });
        gsap.to(".faixa > div", { xPercent: -50, ease: "none", repeat: -1, duration: 24 });

        animarPilha(el);

        /* Manifesto: as palavras sobem e acendem até o painel encostar no topo */
        gsap.fromTo(
          ".manifesto .w",
          { yPercent: 60, opacity: 0.08 },
          { yPercent: 0, opacity: 1, stagger: 0.04, ease: "none", scrollTrigger: scrub(".manifesto", "top 95%", "top 45%") },
        );

        /* Linha do tempo do pedido: o fio de luz desce e cada etapa acende */
        gsap.to(".pedido .fio", { scaleY: 1, ease: "none", scrollTrigger: scrub(".pedido ol", "top 70%", "bottom 55%") });
        gsap.utils.toArray<HTMLElement>(".pedido li").forEach((li) =>
          ScrollTrigger.create({
            trigger: li,
            start: "top 62%",
            onEnter: () => li.classList.add("on"),
            onLeaveBack: () => li.classList.remove("on"),
          }),
        );
      }, el);
      ScrollTrigger.refresh();
    });

    return () => {
      cancelado = true;
      ctx?.revert();
    };
  }, []);

  const manifesto = h.manifesto[0].split(" ");

  return (
    <div ref={root} className="home">
      {/* a foto da tábua carrega junto com a página, para a tábua aparecer logo */}
      <link rel="preload" as="image" href="/images/detalhes/tabua.jpg" fetchPriority="high" />
      {/* Abertura */}
      <section className="abertura">
        <div className="palco">
          <div className="dentro">
            {/* Ao abrir: a marca. Depois da tábua: a frase, que é o título da página */}
            <p className="titulo titulo-marca" aria-hidden>
              <span className="mascara">
                <span className="nw">
                  {/* a marca na própria fonte do logo */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo-mz4-claro.png" alt="" width={1014} height={318} className="marca-img" fetchPriority="high" />
                </span>
              </span>
            </p>
            <h1 className="titulo titulo-frase">
              <span className="mascara">
                <span className="nw">Mobiliário</span>
              </span>
              <span className="mascara">
                <span className="nw">com essência.</span>
              </span>
            </h1>
            {/* A tábua já vem desenhada no HTML; a animação só move as fatias */}
            <div className="tabua" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="fatia" style={{ "--i": i } as CSSProperties} />
              ))}
              {FRASES.map((f, i) => (
                <div key={f} className="fenda disp" style={{ "--i": i } as CSSProperties}>
                  {f}
                </div>
              ))}
            </div>
            <div className="base">
              <div className="linha">
                <p className="suave">{semViuva(h.hero.support)}</p>
                <div className="flex flex-wrap gap-2.5">
                  <Link href="/pecas" className="btn btn-cheio">
                    {copy.buttons.seePieces}
                  </Link>
                  <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
                </div>
              </div>
              <div className="faixa disp" aria-hidden>
                <div>
                  {[...FRASES, ...FRASES].map((f, i) => (
                    <span key={i} className="flex gap-10">
                      <span>{f}</span>
                      <span>/</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="painel carvalho" data-tom="claro">
        <div className="dentro">
          <p className="rot">Manifesto</p>
          <p className="manifesto disp">
            {manifesto.map((w, i) => (
              <span key={i}>
                <span className="w">{w}</span>{" "}
              </span>
            ))}
          </p>
        </div>
      </section>
      <div className="pausa" aria-hidden />

      {/* Essências */}
      <section className="painel noite">
        <div className="dentro">
          <div className="duas">
            {[
              { rot: "A madeira", item: h.essences.items[0], src: "/images/detalhes/tabua.jpg", alt: "Veio de madeira nativa" },
              { rot: "O ofício", item: h.essences.items[1], src: "/images/detalhes/poltrona-sala-larga.jpg", alt: "Poltrona esculpida em madeira nativa, em uma sala de estar" },
            ].map(({ rot, item, src, alt }) => (
              <article key={rot}>
                <div>
                  <p className="rot">{rot}</p>
                  <h2>{semViuva(item.title)}</h2>
                </div>
                <div className="foto">
                  <Image src={src} alt={alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
                </div>
                <p className="suave">{semViuva(item.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="pausa" aria-hidden />

      {/* O ateliê: 200+ em destaque */}
      <section className="painel nogueira">
        <div className="dentro">
          <p className="rot">O ateliê</p>
          <dl className="atelie disp">
            <div className="principal">
              <dd data-n="200" data-s="+">
                200+
              </dd>
              <dt>Peças entregues</dt>
            </div>
            <div className="secundarios">
              {SECUNDARIOS.map((f) => (
                <div key={f.rotulo}>
                  {f.conta ? (
                    <dd data-n={f.alvo}>{f.alvo}</dd>
                  ) : (
                    <dd>
                      {f.antes && <small className="antes">{f.antes}</small>}
                      {f.alvo}
                    </dd>
                  )}
                  <dt>{f.rotulo}</dt>
                </div>
              ))}
              <Link href="/pecas" className="link">
                {copy.buttons.seePieces} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </dl>
        </div>
      </section>
      <div className="pausa" aria-hidden />

      {/* A coleção */}
      <section className="painel carvalho" data-tom="claro">
        <div className="dentro">
          <p className="rot">A coleção</p>
          <ul className="lista disp">
            {cats.map((c) => (
              <li key={c.slug}>
                <Link href={`/pecas#${c.slug}`}>
                  <span className="nw">{c.title}</span>
                  <small>Ver</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="pausa" aria-hidden />

      {/* Como funciona o pedido */}
      <section className="fluxo pedido">
        <p className="rot">O pedido</p>
        <h2>
          <span className="nw">Como funciona</span> <span className="nw">o pedido</span>
        </h2>
        <ol>
          <span className="fio" aria-hidden />
          {h.process.steps.map((step) => (
            <li key={step.title}>
              <i aria-hidden />
              <div>
                <h3>{semViuva(step.title)}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Perguntas frequentes */}
      <section className="fluxo faq-sec carvalho" data-tom="claro">
        <div className="faq">
          <div>
            <p className="rot">Dúvidas</p>
            <h2>
              <span className="nw">Perguntas</span>
              <br />
              <span className="nw">frequentes</span>
            </h2>
          </div>
          <div>
            {h.faq.items.map((item) => (
              <details key={item.q}>
                <summary className="disp">
                  <span>{semViuva(item.q)}</span>
                  <i aria-hidden />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Convite */}
      <section className="painel nogueira">
        <div className="dentro fim">
          <h2>
            <span className="nw">Conte o que o</span>
            <br />
            <span className="nw">seu espaço pede</span>
          </h2>
          <p className="suave">{semViuva(h.closing.text)}</p>
          <OpenLeadButton className="btn btn-cheio">{copy.buttons.specialist}</OpenLeadButton>
        </div>
      </section>
      <div className="pausa" aria-hidden />
    </div>
  );
}
