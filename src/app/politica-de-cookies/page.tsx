import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

const t = copy.cookies;

export const metadata: Metadata = {
  title: t.seo.title,
  description: t.seo.description,
  alternates: { canonical: `${site.url}/politica-de-cookies` },
};

export default function CookiesPage() {
  return <LegalPage h1={t.h1} updated={t.updated} sections={t.sections} />;
}
