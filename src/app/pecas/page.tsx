import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { site } from "@/lib/site";
import { Pecas } from "@/components/Pecas";

const t = copy.products;

export const metadata: Metadata = {
  title: t.seo.title,
  description: t.seo.description,
  alternates: { canonical: `${site.url}/pecas` },
};

export default function PecasPage() {
  return <Pecas />;
}
