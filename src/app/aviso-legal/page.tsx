import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

const t = copy.legal;

export const metadata: Metadata = {
  title: t.seo.title,
  description: t.seo.description,
  alternates: { canonical: `${site.url}/aviso-legal` },
};

export default function AvisoLegalPage() {
  return <LegalPage h1={t.h1} updated={t.updated} sections={t.sections} />;
}
