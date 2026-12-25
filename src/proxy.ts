import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_IDIOMA, ROTAS, ehIdioma, paginaDe, type Idioma } from "@/lib/rotas";

/** Primeiro idioma do navegador que o site tem; sem nenhum, fica em português. */
function idiomaDoNavegador(cabecalho: string | null): Idioma {
  const lista = (cabecalho ?? "")
    .split(",")
    .map((parte) => {
      const [codigo = "", ...resto] = parte.trim().split(";");
      const q = resto.find((r) => r.trim().startsWith("q="));
      return { lang: codigo.trim().toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { lang } of lista) if (ehIdioma(lang)) return lang;
  return "pt";
}

/** Os endereços em português abrem no idioma escolhido no menu ou, na falta dele, no do navegador. */
export function proxy(request: NextRequest) {
  const pagina = paginaDe(request.nextUrl.pathname);
  if (!pagina) return NextResponse.next();

  const escolhido = request.cookies.get(COOKIE_IDIOMA)?.value;
  const lang = ehIdioma(escolhido) ? escolhido : idiomaDoNavegador(request.headers.get("accept-language"));
  if (lang === "pt") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = ROTAS[pagina][lang];
  const resposta = NextResponse.redirect(url, 307);
  resposta.headers.set("Cache-Control", "private, no-store");
  resposta.headers.set("Vary", "Accept-Language, Cookie");
  return resposta;
}

export const config = {
  matcher: ["/", "/pecas", "/aviso-legal", "/politica-de-cookies"],
};
