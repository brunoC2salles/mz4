import Link from "next/link";
import { copy } from "@/content/pt";
import { addressLine, site, waLink } from "@/lib/site";

export function Footer() {
  const t = copy.footer;
  return (
    <footer className="border-t border-edge bg-ink-2">
      <div className="container-x grid gap-10 py-14 text-sm text-sand-soft md:grid-cols-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-mz4-branco.png"
            alt={copy.brand}
            width={1014}
            height={318}
            className="h-9 w-auto"
          />
          <p className="mt-3 max-w-[22ch] text-sand-dim">{copy.tagline}</p>
        </div>

        <div>
          <p className="eyebrow mb-4">{t.contact}</p>
          <ul className="space-y-2">
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-paper"
              >
                {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-paper">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">{t.follow}</p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-paper"
          >
            {site.instagramHandle}
          </a>
        </div>

        <div>
          <p className="eyebrow mb-4">{t.legal}</p>
          <ul className="space-y-2">
            <li>
              <Link href="/politica-de-cookies" className="transition-colors hover:text-paper">
                {t.cookies}
              </Link>
            </li>
            <li>
              <Link href="/aviso-legal" className="transition-colors hover:text-paper">
                {t.notice}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-edge">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-sand-dim md:flex-row md:items-center md:justify-between">
          <p>
            {site.company} · CNPJ {site.cnpj}
          </p>
          <p className="md:text-center">{addressLine}</p>
          <p>
            © 2026 MZ4 Ateliê. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
