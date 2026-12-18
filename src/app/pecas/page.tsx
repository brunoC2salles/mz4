import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { images } from "@/content/images";
import { site } from "@/lib/site";
import { Photo } from "@/components/Photo";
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
      <section className="pb-20 pt-40 md:pb-32 md:pt-56">
        <div className="container-x">
          <h1 className="text-[clamp(3rem,9vw,7.5rem)]">{t.h1}</h1>
          <p className="mt-8 max-w-[44ch] text-lg text-sand-soft md:text-xl">{t.h2}</p>
        </div>
      </section>

      {t.items.map((item, i) => (
        <section
          key={item.slug}
          id={item.slug}
          className="scroll-mt-24 border-t border-edge py-20 md:py-28"
        >
          <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-16">
            <Reveal
              className={`md:col-span-6 ${i % 2 === 1 ? "md:order-2 md:col-start-7" : ""}`}
            >
              <div className="group">
                <Photo
                  src={images.categories[item.slug] ?? null}
                  alt={item.title}
                  className="aspect-[4/3]"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : "md:col-start-8"}`}
            >
              <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 text-4xl md:text-6xl">{item.title}</h2>
              <p className="mt-5 max-w-[34ch] text-sand-soft">{item.text}</p>
            </Reveal>
          </div>
        </section>
      ))}

      <Closing title={t.cta.title} text={t.cta.text} />
    </>
  );
}
