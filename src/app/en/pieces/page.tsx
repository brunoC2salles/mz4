import { metaPagina } from "@/lib/seo";
import { Pecas } from "@/components/Pecas";

export const metadata = metaPagina("pecas", "en");

export default function Page() {
  return <Pecas />;
}
