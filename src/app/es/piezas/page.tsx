import { metaPagina } from "@/lib/seo";
import { Pecas } from "@/components/Pecas";

export const metadata = metaPagina("pecas", "es");

export default function Page() {
  return <Pecas />;
}
