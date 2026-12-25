"use client";

import Link from "next/link";
import { addressLine, site, waLink } from "@/lib/site";
import { useIdioma } from "./idioma";

export function Footer() {
  const { copy, rota } = useIdioma();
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
          <a href={waLink(copy.whatsapp.first)} target="_blank" rel="noopener noreferrer">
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
          <Link href={rota("cookies")}>{t.cookies}</Link>
          <Link href={rota("legal")}>{t.notice}</Link>
        </div>
      </div>
      <div className="legal">
        <span>
          {site.company} · CNPJ {site.cnpj}
        </span>
        <span>{addressLine}</span>
        <span>{copy.ui.photosNote}</span>
        <span>© 2026 MZ4 Ateliê. {t.rights}</span>
      </div>
    </footer>
  );
}
