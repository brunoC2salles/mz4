import { metaPagina } from "@/lib/seo";
import { PaginaHome } from "@/components/PaginaHome";

export const metadata = metaPagina("home", "en");

export default function Page() {
  return <PaginaHome lang="en" />;
}
