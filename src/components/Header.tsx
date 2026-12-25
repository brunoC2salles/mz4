"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { COOKIE_IDIOMA, HTML_LANG, IDIOMAS, mesmaPagina } from "@/lib/rotas";
import { useLead } from "./LeadProvider";
import { useIdioma } from "./idioma";

export function Header() {
  const { lang, copy, rota } = useIdioma();
  const t = copy.header;
  const pathname = usePathname();
  const { openLead } = useLead();
  const [open, setOpen] = useState(false);
  const [claro, setClaro] = useState(false);
  /* Na abertura da home o MZ4 grande já é a marca: o logo do cabeçalho some */
  const [naAbertura, setNaAbertura] = useState(pathname === rota("home"));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  useEffect(() => {
    /* Sobre painéis claros (carvalho) o logo e o menu ficam escuros */
    const onScroll = () => {
      const pilha = document.elementsFromPoint(window.innerWidth / 2, 40);
      const sob = pilha.find((n) => !n.closest("header"));
      setClaro(Boolean(sob?.closest('[data-tom="claro"]')));
      setNaAbertura(Boolean(sob?.closest(".abertura")));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const items = [
    { label: t.home, href: rota("home") },
    { label: t.pieces, href: rota("pecas") },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
          claro && !open ? "text-tinta" : "text-paper"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6 md:px-[4vw]">
          <Link
            href={rota("home")}
            aria-label={copy.brand}
            className="block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-mz4-claro.png"
              alt={copy.brand}
              width={1014}
              height={318}
              className="h-7 w-auto transition-[filter,opacity] duration-300 md:h-8"
              style={{
                filter: claro && !open ? "brightness(0.12)" : "none",
                opacity: naAbertura && !open ? 0 : 1,
              }}
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            className="relative flex h-11 w-11 items-center justify-center"
          >
            <span
              className={`absolute h-px w-7 bg-current transition-transform duration-500 ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute h-px w-7 bg-current transition-transform duration-500 ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-ink px-6 md:px-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label={copy.ui.nav} className="container-x">
              <ul className="space-y-5 md:space-y-7">
                {items.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      className={`block disp text-5xl leading-[0.95] transition-colors md:text-8xl ${
                        pathname === item.href ? "text-carvalho" : "text-paper hover:text-carvalho"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openLead();
                    }}
                    className="block max-w-[18ch] text-left disp text-5xl leading-[0.95] text-paper transition-colors hover:text-carvalho md:max-w-none md:text-8xl"
                  >
                    {t.specialist}
                  </button>
                </motion.li>
              </ul>

              <motion.div
                className="mt-14 flex items-center gap-6 border-t border-edge pt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <span className="eyebrow">{t.language}</span>
                <ul className="flex items-center gap-5 text-sm tracking-[0.2em]">
                  {IDIOMAS.map((codigo) => (
                    <li key={codigo}>
                      {/* link comum (não Link): a página recarrega já com a escolha gravada */}
                      <a
                        href={mesmaPagina(pathname, codigo)}
                        hrefLang={HTML_LANG[codigo]}
                        aria-current={codigo === lang ? "true" : undefined}
                        onClick={() => {
                          document.cookie = `${COOKIE_IDIOMA}=${codigo}; path=/; max-age=31536000; samesite=lax`;
                        }}
                        className={`inline-flex min-h-11 items-center uppercase transition-colors ${
                          codigo === lang ? "text-sand" : "text-sand-dim hover:text-paper"
                        }`}
                      >
                        {codigo}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
