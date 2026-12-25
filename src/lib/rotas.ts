/** Idiomas do site e o endereço de cada página em cada um deles. */
export const IDIOMAS = ["pt", "en", "es"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export type Pagina = "home" | "pecas" | "legal" | "cookies";

export const ROTAS: Record<Pagina, Record<Idioma, string>> = {
  home: { pt: "/", en: "/en", es: "/es" },
  pecas: { pt: "/pecas", en: "/en/pieces", es: "/es/piezas" },
  legal: { pt: "/aviso-legal", en: "/en/legal-notice", es: "/es/aviso-legal" },
  cookies: { pt: "/politica-de-cookies", en: "/en/cookie-policy", es: "/es/politica-de-cookies" },
};
export const PAGINAS = Object.keys(ROTAS) as Pagina[];

/** Código do idioma nas etiquetas do HTML e do Google. */
export const HTML_LANG: Record<Idioma, string> = { pt: "pt-BR", en: "en", es: "es" };

/** Cookie que guarda o idioma escolhido no menu. */
export const COOKIE_IDIOMA = "idioma";

export function ehIdioma(v: string | undefined): v is Idioma {
  return v === "pt" || v === "en" || v === "es";
}

export function idiomaDe(caminho: string): Idioma {
  const parte = caminho.split("/")[1];
  return parte === "en" || parte === "es" ? parte : "pt";
}

export function paginaDe(caminho: string): Pagina | undefined {
  const lang = idiomaDe(caminho);
  return PAGINAS.find((p) => ROTAS[p][lang] === caminho);
}

/** A mesma página em outro idioma (ou o início, se ela não existir). */
export function mesmaPagina(caminho: string, lang: Idioma): string {
  return ROTAS[paginaDe(caminho) ?? "home"][lang];
}
