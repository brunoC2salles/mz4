"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLead } from "./LeadProvider";
import { semViuva } from "./semViuva";
import { useIdioma } from "./idioma";

/**
 * Peças por categoria: cada lista interna são as fotos de uma mesma peça,
 * que aparecem em carrossel num só cartão. Ambientes ilustrativos.
 * REAIS lista as fotos feitas no próprio local, que não levam o aviso.
 */
const FOTOS: Record<string, string[][]> = {
  poltronas: [["poltrona-tronco-na-sala"], ["poltrona-no-hall", "poltrona-na-biblioteca"]],
  aparadores: [],
  bancos: [["banco-na-varanda"], ["banco-no-lobby"], ["banco-no-banho"]],
  "mesas-de-jantar": [["mesa-de-jantar-borda-natural"], ["mesa-de-jantar-preta"], ["mesa-de-jantar-com-cadeiras"], ["mesa-de-jantar-vazada"]],
  "mesas-de-centro": [["mesa-de-centro-na-sala"], ["mesa-de-centro-no-estar"], ["mesa-de-centro-real"]],
  "mesas-laterais": [["mesa-lateral-na-leitura"]],
  espelhos: [
    ["espelho-sobre-tronco"],
    ["espelho-organico-aparador", "espelho-organico-frente", "espelho-organico-detalhe"],
    ["espelho-lavabo-bancada", "espelho-lavabo-lateral", "espelho-lavabo-detalhe"],
  ],
  "pecas-de-mesa": [["champanheira-piscina"], ["peca-de-mesa-na-cozinha"]],
  "objetos-decorativos": [["objeto-tronco-com-hera"]],
  esculturas: [],
};
const REAIS = ["mesa-de-centro-real", "champanheira-piscina", "espelho-organico-aparador", "espelho-organico-frente", "espelho-organico-detalhe", "espelho-lavabo-bancada", "espelho-lavabo-lateral", "espelho-lavabo-detalhe"];

type Peca = { fotos: string[]; slug: string; categoria: string; texto: string };

const EASE = [0.23, 1, 0.32, 1] as const;

function Seta({ lado }: { lado: "esq" | "dir" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={lado === "esq" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/** Cartão de uma peça: com mais de uma foto, vira carrossel (arrastar no celular, setas no computador). */
function Cartao({ peca, onAbrir }: { peca: Peca; onAbrir: (foto: number) => void }) {
  const { copy } = useIdioma();
  const ui = copy.ui;
  const trilho = useRef<HTMLDivElement>(null);
  const [foto, setFoto] = useState(0);
  const total = peca.fotos.length;

  function ir(n: number) {
    const el = trilho.current;
    if (!el) return;
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((n + total) % total) * el.clientWidth, behavior: calmo ? "auto" : "smooth" });
  }

  return (
    <div className="group">
      <div className="relative">
        <div
          ref={trilho}
          className="pecas-trilho"
          onScroll={(e) => setFoto(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {peca.fotos.map((arquivo, i) => (
            <button
              key={arquivo}
              type="button"
              onClick={() => onAbrir(i)}
              tabIndex={i === foto ? 0 : -1}
              className="pecas-foto relative aspect-[4/5] shrink-0 snap-start snap-always overflow-hidden"
              aria-label={`${ui.enlarge}: ${peca.categoria}${total > 1 ? ` (${i + 1}/${total})` : ""}`}
            >
              <Image
                src={`/images/produtos/${arquivo}.jpg`}
                alt={peca.categoria}
                fill
                sizes="(min-width: 1024px) 31vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
        {total > 1 && (
          <>
            <button type="button" onClick={() => ir(foto - 1)} className="pecas-seta pecas-seta-cartao left-3" aria-label={ui.previous}>
              <Seta lado="esq" />
            </button>
            <button type="button" onClick={() => ir(foto + 1)} className="pecas-seta pecas-seta-cartao right-3" aria-label={ui.next}>
              <Seta lado="dir" />
            </button>
          </>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-left text-[0.72rem] uppercase tracking-[0.22em] opacity-70">{peca.categoria}</span>
        {total > 1 && (
          <span className="flex shrink-0 gap-1.5" aria-hidden>
            {peca.fotos.map((arquivo, i) => (
              <span key={arquivo} className={`h-1.5 w-1.5 rounded-full bg-current transition-opacity ${i === foto ? "opacity-90" : "opacity-25"}`} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

export function Pecas() {
  const { openLead } = useLead();
  const { copy, rota } = useIdioma();
  const t = copy.products;
  const ui = copy.ui;
  const TODAS: Peca[] = useMemo(
    () =>
      t.items.flatMap((c) =>
        (FOTOS[c.slug] ?? []).map((fotos) => ({ fotos, slug: c.slug, categoria: c.title, texto: c.text })),
      ),
    [t],
  );
  const SEM_FOTO = t.items.filter((c) => !(FOTOS[c.slug] ?? []).length);
  const [filtro, setFiltro] = useState<string>("todas");
  const [aberta, setAberta] = useState<number | null>(null);

  /* /pecas#poltronas (links da home) já abre filtrado */
  useEffect(() => {
    const slug = window.location.hash.slice(1);
    if (t.items.some((c) => c.slug === slug)) setFiltro(slug);
  }, [t]);

  function escolher(slug: string) {
    setFiltro(slug);
    setAberta(null);
    window.history.replaceState(null, "", slug === "todas" ? rota("pecas") : `${rota("pecas")}#${slug}`);
  }

  const visiveis = useMemo(() => (filtro === "todas" ? TODAS : TODAS.filter((f) => f.slug === filtro)), [filtro, TODAS]);
  const semFotoVisiveis = filtro === "todas" ? SEM_FOTO : SEM_FOTO.filter((c) => c.slug === filtro);
  const categoria = t.items.find((c) => c.slug === filtro);

  /* Na foto ampliada, as setas passam pelas fotos da peça e seguem para a próxima peça */
  const sequencia = useMemo(
    () => visiveis.flatMap((peca, p) => peca.fotos.map((arquivo, n) => ({ peca, p, n, arquivo }))),
    [visiveis],
  );

  const fechar = useCallback(() => setAberta(null), []);
  const passar = useCallback(
    (d: number) => setAberta((i) => (i === null ? i : (i + d + sequencia.length) % sequencia.length)),
    [sequencia.length],
  );

  useEffect(() => {
    if (aberta === null) return;
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") passar(1);
      if (e.key === "ArrowLeft") passar(-1);
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.documentElement.style.overflow = antes;
      window.removeEventListener("keydown", tecla);
    };
  }, [aberta, fechar, passar]);

  const atual = aberta !== null ? (sequencia[aberta] ?? null) : null;

  return (
    <>
    <div data-tom="claro" className="pecas-pagina">
      <div className="px-6 pt-32 md:px-[4vw] md:pt-40">
        <h1 className="disp text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.9]">{semViuva(t.h1)}</h1>
        <p className="mt-6 max-w-[52ch] text-[clamp(1rem,1.3vw,1.2rem)] leading-relaxed opacity-80">{semViuva(t.h2)}</p>
      </div>

      {/* Filtro por categoria, preso abaixo do cabeçalho */}
      <nav aria-label={ui.categories} className="pecas-filtro">
        <div className="flex gap-2 overflow-x-auto px-6 pb-4 md:flex-wrap md:px-[4vw]">
          {[{ slug: "todas", title: ui.all }, ...t.items].map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => escolher(c.slug)}
              aria-pressed={filtro === c.slug}
              className={`pecas-chip ${filtro === c.slug ? "ativo" : ""}`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </nav>

      <div className="px-6 pb-24 pt-8 md:px-[4vw]">
        {categoria && (
          <p className="mb-8 max-w-[60ch] text-[clamp(1rem,1.2vw,1.15rem)] leading-relaxed opacity-80">
            {semViuva(categoria.text)}
          </p>
        )}

        {visiveis.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visiveis.map((f, i) => (
                <motion.li
                  key={f.fotos[0]}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <Cartao peca={f} onAbrir={(n) => setAberta(sequencia.findIndex((x) => x.p === i && x.n === n))} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        {semFotoVisiveis.length > 0 && (
          <section className={visiveis.length ? "mt-20" : ""}>
            {filtro === "todas" && <p className="rot">{ui.alsoToOrder}</p>}
            <div className="grid gap-4 md:grid-cols-2">
              {semFotoVisiveis.map((c) => (
                <div key={c.slug} className="pecas-encomenda">
                  <h2 className="disp text-[clamp(2rem,3.4vw,3rem)] leading-none">{c.title}</h2>
                  <p className="mt-4 max-w-[46ch] leading-relaxed opacity-80">{semViuva(c.text)}</p>
                  <p className="mt-2 text-sm opacity-60">{t.empty.text}</p>
                  <button type="button" onClick={openLead} className="btn btn-cheio mt-8">
                    {copy.buttons.specialist}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-20 flex flex-col items-start gap-6 border-t border-current/20 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.3rem)] leading-snug">
            {semViuva(ui.sawPiece)}
          </p>
          <button type="button" onClick={openLead} className="btn btn-cheio">
            {copy.buttons.specialist}
          </button>
        </div>
      </div>
    </div>

      {/* Foto ampliada (fora do bloco claro, para os botões ficarem na versão escura) */}
      <AnimatePresence>
        {atual && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-paper md:flex-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={atual.peca.categoria}
            onClick={fechar}
          >
            <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
              <motion.div
                key={atual.arquivo}
                className="absolute inset-4 md:inset-10"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <Image src={`/images/produtos/${atual.arquivo}.jpg`} alt={atual.peca.categoria} fill sizes="(min-width: 768px) 70vw, 100vw" className="object-contain" />
              </motion.div>
              {sequencia.length > 1 && (
                <>
                  <button type="button" onClick={() => passar(-1)} className="pecas-seta left-2 md:left-4" aria-label={ui.previous}>
                    <Seta lado="esq" />
                  </button>
                  <button type="button" onClick={() => passar(1)} className="pecas-seta right-2 md:right-4" aria-label={ui.next}>
                    <Seta lado="dir" />
                  </button>
                </>
              )}
            </div>
            <aside
              className="flex shrink-0 flex-col gap-4 border-t border-paper/15 p-6 md:w-[min(34vw,480px)] md:justify-center md:border-l md:border-t-0 md:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-[0.72rem] uppercase tracking-[0.22em] opacity-60">
                {atual.p + 1} / {visiveis.length}
              </p>
              <h2 className="disp text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{atual.peca.categoria}</h2>
              <p className="leading-relaxed opacity-80">{semViuva(atual.peca.texto)}</p>
              {atual.peca.fotos.length > 1 && (
                <div className="flex gap-2">
                  {atual.peca.fotos.map((arquivo, n) => (
                    <button
                      key={arquivo}
                      type="button"
                      onClick={() => setAberta((aberta ?? 0) - atual.n + n)}
                      aria-label={`${ui.enlarge}: ${n + 1}/${atual.peca.fotos.length}`}
                      aria-current={n === atual.n}
                      className={`relative h-16 w-[3.2rem] overflow-hidden transition-opacity ${n === atual.n ? "outline outline-1 outline-offset-2 outline-paper" : "opacity-50 hover:opacity-100"}`}
                    >
                      <Image src={`/images/produtos/${arquivo}.jpg`} alt="" fill sizes="64px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
              {!REAIS.includes(atual.arquivo) && <p className="text-sm opacity-60">{ui.illustrative}</p>}
              <button
                type="button"
                className="btn btn-cheio mt-2 self-start whitespace-nowrap px-5"
                onClick={() => {
                  fechar();
                  openLead();
                }}
              >
                {copy.buttons.specialist}
              </button>
            </aside>
            <button type="button" onClick={fechar} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center" aria-label={copy.form.close}>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
