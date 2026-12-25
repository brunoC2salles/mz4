import Link from "next/link";
import { copy } from "@/content/pt";
import { addressLine, site, waLink } from "@/lib/site";

export function Footer() {
  const t = copy.footer;
  return (
    <footer className="rodape">
      <p className="marca" aria-hidden>
        {/* a marca na própria fonte do logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-mz4-claro.png" alt="" width={1014} height={318} className="marca-img" loading="lazy" />
      </p>
      <div className="colunas">
        <div>
          <h4>{copy.brand}</h4>
          <p className="suave">{copy.tagline}</p>
        </div>
        <div>
          <h4>{t.contact}</h4>
          <a href={waLink()} target="_blank" rel="noopener noreferrer">
            {site.whatsappDisplay}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div>
          <h4>{t.follow}</h4>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            {site.instagramHandle}
          </a>
        </div>
        <div>
          <h4>{t.legal}</h4>
          <Link href="/politica-de-cookies">{t.cookies}</Link>
          <Link href="/aviso-legal">{t.notice}</Link>
        </div>
      </div>
      <div className="legal">
        <span>
          {site.company} · CNPJ {site.cnpj}
        </span>
        <span>{addressLine}</span>
        <span>Peças reais do ateliê. Parte das fotos tem ambientação ilustrativa.</span>
        <span>© 2026 MZ4 Ateliê. {t.rights}</span>
      </div>
    </footer>
  );
}
