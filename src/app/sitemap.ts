import type { MetadataRoute } from "next";
import { alternativas, endereco } from "@/lib/seo";
import { IDIOMAS, PAGINAS } from "@/lib/rotas";

const PRIORIDADE = { home: 1, pecas: 0.9, legal: 0.2, cookies: 0.2 };

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGINAS.flatMap((p) =>
    IDIOMAS.map((lang) => ({
      url: endereco(p, lang),
      lastModified: now,
      priority: PRIORIDADE[p],
      alternates: { languages: alternativas(p) },
    })),
  );
}
