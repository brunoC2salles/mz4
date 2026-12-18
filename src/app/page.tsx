import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { site } from "@/lib/site";
import { Hero } from "@/components/Hero";
import { TreeStory } from "@/components/TreeStory";
import {
  Closing,
  Essences,
  Faq,
  ForWho,
  Manifesto,
  PiecesList,
  Pillars,
  Process,
} from "@/components/Sections";

export const metadata: Metadata = {
  title: copy.home.seo.title,
  description: copy.home.seo.description,
  alternates: { canonical: site.url },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: copy.home.faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Manifesto />
      <TreeStory />
      <Essences />
      <Pillars />
      <ForWho />
      <PiecesList />
      <Process />
      <Faq />
      <Closing title={copy.home.closing.title} text={copy.home.closing.text} />
    </>
  );
}
