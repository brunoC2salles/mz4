import { metaPagina } from "@/lib/seo";
import { PaginaHome } from "@/components/PaginaHome";

export const metadata = metaPagina("home", "pt");

export default function Page() {
  return <PaginaHome lang="pt" />;
}
