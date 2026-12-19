import type { Metadata, Viewport } from "next";
import { Fraunces, Questrial } from "next/font/google";
import "./globals.css";
import { LeadProvider } from "@/components/LeadProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollFx } from "@/components/ScrollFx";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import { copy } from "@/content/pt";

const titulo = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-titulo",
  display: "swap",
});

const texto = Questrial({
  subsets: ["latin"],
  weight: "400",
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
  themeColor: "#ebe4d8",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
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
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LeadProvider>
          <div aria-hidden className="wood-bg">
            <div className="wood-bg-layer" />
          </div>
          <Header />
          <SmoothScroll>
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
          <ScrollFx />
        </LeadProvider>
      </body>
    </html>
  );
}
