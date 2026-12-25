"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { COPIAS } from "@/content/idiomas";
import { HTML_LANG, ROTAS, idiomaDe, type Pagina } from "@/lib/rotas";

/** Textos e endereços no idioma da página atual. */
export function useIdioma() {
  const lang = idiomaDe(usePathname());
  return { lang, copy: COPIAS[lang], rota: (p: Pagina) => ROTAS[p][lang] };
}

/** Marca o idioma do conteúdo já no HTML, sem mudar o layout. */
export function IdiomaRaiz({ children }: { children: ReactNode }) {
  const { lang } = useIdioma();
  return (
    <div lang={HTML_LANG[lang]} style={{ display: "contents" }}>
      {children}
    </div>
  );
}
