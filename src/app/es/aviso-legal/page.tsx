import { metaPagina } from "@/lib/seo";
import { COPIAS } from "@/content/idiomas";
import { LegalPage } from "@/components/LegalPage";

export const metadata = metaPagina("legal", "es");

const t = COPIAS.es.legal;

export default function Page() {
  return <LegalPage h1={t.h1} updated={t.updated} sections={t.sections} />;
}
