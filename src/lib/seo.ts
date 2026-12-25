import type { Metadata } from "next";
import { COPIAS } from "@/content/idiomas";
import { ROTAS, type Idioma, type Pagina } from "@/lib/rotas";
import { site } from "@/lib/site";

const CHAVE = { home: "home", pecas: "products", legal: "legal", cookies: "cookies" } as const;
const OG_LOCALE: Record<Idioma, string> = { pt: "pt_BR", en: "en_US", es: "es_ES" };

export function endereco(pagina: Pagina, lang: Idioma): string {
  const caminho = ROTAS[pagina][lang];
  return caminho === "/" ? site.url : `${site.url}${caminho}`;
}

/** Endereços da página nos três idiomas, para o Google mostrar a versão certa. */
export function alternativas(pagina: Pagina) {
  return {
    "pt-BR": endereco(pagina, "pt"),
    en: endereco(pagina, "en"),
    es: endereco(pagina, "es"),
    "x-default": endereco(pagina, "pt"),
  };
}

export function metaPagina(pagina: Pagina, lang: Idioma): Metadata {
  const { title, description } = COPIAS[lang][CHAVE[pagina]].seo;
  const url = endereco(pagina, lang);
  const imagem = { url: `${site.url}/opengraph-image.jpg`, width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternativas(pagina) },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      siteName: site.name,
      title,
      description,
      url,
      images: [imagem],
    },
    twitter: { card: "summary_large_image", title, description, images: [imagem.url] },
  };
}
