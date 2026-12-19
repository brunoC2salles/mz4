"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy } from "@/content/pt";
import { OpenLeadButton } from "./OpenLeadButton";
import { animarPilha } from "./pilha";
import { semViuva } from "./semViuva";

gsap.registerPlugin(ScrollTrigger);

const t = copy.products;

/**
 * Fotos por categoria na página de peças (no máximo 4 por painel).
 * Mesas laterais: só as fotos 3 e 4. Trocar o arquivo mantendo o nome atualiza o site.
 */
const FOTOS: Record<string, string[]> = {
  poltronas: ["poltronas-1", "poltronas-2", "poltronas-3", "poltronas-4"],
  cadeiras: ["cadeiras-1", "cadeiras-2", "cadeiras-3"],
  bancos: ["bancos-1", "bancos-2", "bancos-3", "bancos-4"],
  "mesas-de-centro": ["mesas-de-centro-1", "mesas-de-centro-2", "mesas-de-centro-3"],
  "mesas-laterais": ["mesas-laterais-3", "mesas-laterais-4"],
  "pecas-de-mesa": ["pecas-de-mesa-1", "pecas-de-mesa-2"],
  "objetos-decorativos": [],
  moveis: [],
};

const CORES = ["carvalho", "noite", "nogueira"] as const;
const dois = (n: number) => String(n).padStart(2, "0");

export function Pecas() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let ctx: gsap.Context | undefined;
    let cancelado = false;
    document.fonts.ready.then(() => {
      if (cancelado) return;
      ctx = gsap.context(() => {
        gsap.from(".p-abertura .titulo .nw", { yPercent: 105, duration: 1.3, ease: "expo.out", stagger: 0.12 });
        gsap.from(".p-abertura .p-sub > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.5 });
        animarPilha(el);
      }, el);
      ScrollTrigger.refresh();
      if (window.location.hash) {
        document.querySelector(window.location.hash)?.scrollIntoView();
      }
    });
    return () => {
      cancelado = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={root}>
      <section className="painel noite p-abertura sem-entrada">
        <div className="dentro">
          <h1 className="titulo">
            <span className="mascara">
              <span className="nw">Peças que</span>
            </span>
            <span className="mascara">
              <span className="nw">pertencem.</span>
            </span>
          </h1>
          <div className="p-sub">
            <p className="suave">{semViuva(t.h2)}</p>
            <nav className="indice disp" aria-label="Categorias">
              {t.items.map((c) => (
                <a key={c.slug} href={`#${c.slug}`} className="nw">
                  {c.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>
      <div className="pausa" aria-hidden />

      {t.items.map((c, i) => {
        const fotos = FOTOS[c.slug] ?? [];
        const cor = CORES[i % CORES.length];
        return (
          <Fragment key={c.slug}>
            <section id={c.slug} className={`painel ${cor}`} data-tom={cor === "carvalho" ? "claro" : undefined}>
              <div className="dentro">
                <div className="cat">
                  <div className="texto">
                    <div>
                      <p className="conta">
                        {dois(i + 1)} / {dois(t.items.length)}
                      </p>
                      <h2>{semViuva(c.title)}</h2>
                      <p>{semViuva(c.text)}</p>
                    </div>
                    <OpenLeadButton className="link">
                      {copy.buttons.specialist} <span aria-hidden="true">&rarr;</span>
                    </OpenLeadButton>
                  </div>
                  {fotos.length ? (
                    <div className={`grade n${fotos.length}`}>
                      {fotos.map((f, j) => (
                        <figure key={f}>
                          <Image
                            src={`/images/produtos/${f}.jpg`}
                            alt={`${c.title}, foto ${j + 1}`}
                            fill
                            sizes="(min-width: 768px) 30vw, 50vw"
                            className="object-cover"
                          />
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <div className="vazia">
                      <b className="disp">{t.empty.title}</b>
                      <p>{semViuva(t.empty.text)}</p>
                      <OpenLeadButton className="btn">{copy.buttons.specialist}</OpenLeadButton>
                    </div>
                  )}
                </div>
              </div>
            </section>
            <div className="pausa" aria-hidden />
          </Fragment>
        );
      })}

      <section className="painel nogueira">
        <div className="dentro fim">
          <h2>
            <span className="nw">Vamos conversar</span>
            <br />
            <span className="nw">sobre a sua peça</span>
          </h2>
          <p className="suave">{semViuva(t.cta.text)}</p>
          <OpenLeadButton className="btn btn-cheio">{copy.buttons.specialist}</OpenLeadButton>
        </div>
      </section>
      <div className="pausa" aria-hidden />
    </div>
  );
}
