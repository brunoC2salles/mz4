import type { Metadata } from "next";
import { copy } from "@/content/pt";
import { categoryPiece } from "@/content/images";
import { site } from "@/lib/site";
import { PieceImage } from "@/components/Photo";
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
      <section className="pb-16 pt-40 md:pb-24 md:pt-56">
        <div className="container-x">
          <h1 className="text-[clamp(1.9rem,5vw,4.4rem)]">{t.h1}</h1>
          <p className="mt-8 max-w-[46ch] text-lg text-sand-soft">{t.h2}</p>
        </div>
      </section>

      {t.items.map((item, i) => {
        const piece = categoryPiece[item.slug];
        const flip = i % 2 === 1;
        return (
          <section key={item.slug} id={item.slug} className="scroll-mt-24 py-16 md:py-24">
            <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-16">
              {piece ? (
                <Reveal className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                  <div className="mx-auto flex aspect-[5/4] max-w-xl items-center justify-center">
                    <PieceImage piece={piece} className="w-[85%]" sizes="(min-width: 768px) 42vw, 85vw" />
                  </div>
                </Reveal>
              ) : null}
              <Reveal
                delay={0.1}
                className={
                  piece
                    ? `md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`
                    : "md:col-span-6 md:col-start-4 md:text-center"
                }
              >
                <h2 className="text-[clamp(1.4rem,2.6vw,2.4rem)]">{item.title}</h2>
                <p className={`mt-5 max-w-[36ch] text-sand-soft ${piece ? "" : "md:mx-auto"}`}>
                  {item.text}
                </p>
              </Reveal>
            </div>
          </section>
        );
      })}

      <Closing title={t.cta.title} text={t.cta.text} />
    </>
  );
}
