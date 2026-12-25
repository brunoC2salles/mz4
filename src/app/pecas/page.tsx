import { metaPagina } from "@/lib/seo";
import { Pecas } from "@/components/Pecas";

export const metadata = metaPagina("pecas", "pt");

export default function Page() {
  return <Pecas />;
}
