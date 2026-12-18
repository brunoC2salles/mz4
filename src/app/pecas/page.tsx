import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { productPhotos } from "@/content/images";
import { site } from "@/lib/site";
import { Plate } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Rings } from "@/components/Rings";
import { OpenLeadButton } from "@/components/OpenLeadButton";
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
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48">
        <Rings
          count={18}
          seed={17}
          className="absolute -right-[45%] -top-[10%] aspect-square w-[140vw] opacity-45 md:-right-[12%] md:-top-[40%] md:w-[58vw]"
        />
        <div className="container-x relative">
          <h1 className="rise max-w-[16ch] text-[clamp(1.6rem,4.4vw,4rem)] leading-[1.1]">
            Peças
            <br />
            <span className="whitespace-nowrap">que pertencem.</span>
          </h1>
          <p className="rise mt-8 max-w-[46ch] text-lg text-sand-soft" style={{ animationDelay: "240ms" }}>
            {t.h2}
          </p>
          <nav
            aria-label="Categorias"
            className="rise mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-edge pt-6"
            style={{ animationDelay: "330ms" }}
          >
            {t.items.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="text-[0.7rem] uppercase tracking-[0.2em] text-sand-soft transition-colors hover:text-paper"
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
          <section key={item.slug} id={item.slug} className="scroll-mt-24 border-t border-edge py-16 md:py-24">
            <div className="container-x grid gap-10 md:grid-cols-12 md:gap-10">
              <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
                <Reveal>
                  <h2 className="text-[clamp(1.2rem,2.2vw,2rem)]">{item.title}</h2>
                  <p className="mt-5 max-w-[34ch] text-sand-soft">{item.text}</p>
                  <OpenLeadButton className="mt-8 border-b border-paper/40 pb-1 text-[0.7rem] uppercase tracking-[0.2em] text-paper transition-colors hover:border-paper">
                    {copy.buttons.specialist}
                  </OpenLeadButton>
                </Reveal>
              </div>
              {photos.length ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-4 md:col-span-8 md:grid-cols-3 md:gap-6">
                  {photos.map((photo, i) => (
                    <Reveal key={photo.src} delay={0.05 * (i % 3)}>
                      <Plate
                        src={photo.src}
                        alt={`${item.title}, foto ${i + 1} de ${photos.length}`}
                        ratio="4 / 5"
                        sizes="(min-width: 768px) 20vw, 45vw"
                      />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        );
      })}

      <Closing title={t.cta.title} text={t.cta.text} />
    </>
  );
}
