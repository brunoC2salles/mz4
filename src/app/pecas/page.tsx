import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { details, productPhotos } from "@/content/images";
import { site } from "@/lib/site";
import { Carousel } from "@/components/Carousel";
import { DetailImage } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Closing } from "@/components/Sections";

const t = copy.products;

export const metadata: Metadata = {
  title: t.seo.title,
  description: t.seo.description,
  alternates: { canonical: `${site.url}/pecas` },
};

export default function PecasPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-56">
        <DetailImage
          src={details.tabuaPerto.src}
          alt=""
          fade="left"
          priority
          className="absolute inset-y-0 right-0 hidden w-[45vw] opacity-60 md:block"
          sizes="45vw"
        />
        <div className="container-x relative">
          <h1 className="text-[clamp(1.9rem,5vw,4.4rem)]">{t.h1}</h1>
          <p className="mt-8 max-w-[46ch] text-lg text-sand-soft">{t.h2}</p>
          <nav aria-label="Categorias" className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
            {t.items.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="text-xs uppercase tracking-[0.2em] text-sand-dim transition-colors hover:text-sand"
              >
                {item.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {t.items.map((item) => {
        const photos = productPhotos[item.slug] ?? [];
        return (
          <section key={item.slug} id={item.slug} className="scroll-mt-24 py-16 md:py-24">
            <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
              <Reveal className="md:col-span-4">
                <h2 className="text-[clamp(1.3rem,2.4vw,2.2rem)]">{item.title}</h2>
                <p className="mt-5 max-w-[34ch] text-sand-soft">{item.text}</p>
              </Reveal>
              {photos.length ? (
                <Reveal delay={0.1} className="-mr-6 md:col-span-8 md:-mr-[max(1.5rem,calc((100vw-76rem)/2))]">
                  <Carousel photos={photos} label={item.title} />
                </Reveal>
              ) : null}
            </div>
          </section>
        );
      })}

      <Closing title={t.cta.title} text={t.cta.text} />
    </>
  );
}
