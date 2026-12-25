import { metaPagina } from "@/lib/seo";
import { COPIAS } from "@/content/idiomas";
import { LegalPage } from "@/components/LegalPage";

export const metadata = metaPagina("cookies", "pt");

const t = COPIAS.pt.cookies;

export default function Page() {
  return <LegalPage h1={t.h1} updated={t.updated} sections={t.sections} />;
}
