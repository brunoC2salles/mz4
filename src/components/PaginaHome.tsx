import { COPIAS } from "@/content/idiomas";
import type { Idioma } from "@/lib/rotas";
import { Home } from "./Home";

/** Página inicial com as perguntas frequentes marcadas para o Google. */
export function PaginaHome({ lang }: { lang: Idioma }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: COPIAS[lang].home.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Home />
    </>
  );
}
