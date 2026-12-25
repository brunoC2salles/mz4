import { metaPagina } from "@/lib/seo";
import { PaginaHome } from "@/components/PaginaHome";

export const metadata = metaPagina("home", "es");

export default function Page() {
  return <PaginaHome lang="es" />;
}
