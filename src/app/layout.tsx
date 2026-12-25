import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders } from "next/font/google";
import "./globals.css";
import { LeadProvider } from "@/components/LeadProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollFx } from "@/components/ScrollFx";
import { IdiomaRaiz } from "@/components/idioma";
import { site } from "@/lib/site";
import { copy } from "@/content/pt";

const display = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  /* "block": o título gigante não aparece por um instante numa fonte reserva, mais larga */
  display: "block",
});

const texto = Archivo({
  subsets: ["latin"],
  variable: "--font-texto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: copy.home.seo.title,
  description: copy.home.seo.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: copy.home.seo.title,
    description: copy.home.seo.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: copy.home.seo.title,
    description: copy.home.seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080605",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  logo: `${site.url}/logo-mz4-claro.png`,
  image: `${site.url}/opengraph-image.jpg`,
  areaServed: ["BR", "PT", "ES"],
  name: site.name,
  legalName: site.company,
  url: site.url,
  email: site.email,
  telephone: site.whatsappDisplay,
  sameAs: [site.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
  description: copy.home.seo.description,
  slogan: copy.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable}`} suppressHydrationWarning>
      <body>
        {/* idioma da página no <html> antes de qualquer leitura (EN e ES) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var i=location.pathname.split("/")[1];if(i==="en"||i==="es")document.documentElement.lang=i`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <IdiomaRaiz>
          <LeadProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <ScrollFx />
          </LeadProvider>
        </IdiomaRaiz>
      </body>
    </html>
  );
}
