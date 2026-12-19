import { Reveal } from "./Reveal";
import { semViuva } from "./semViuva";

type Item = { label: string; text: string };
type Section = { title: string; paragraphs?: string[]; items?: Item[] };

/** Páginas legais: fundo preto, títulos em Big Shoulders e texto em Archivo, como o resto do site. */
export function LegalPage({
  h1,
  updated,
  sections,
}: {
  h1: string;
  updated: string;
  sections: Section[];
}) {
  return (
    <article className="noite min-h-[100svh] px-[4vw] pb-28 pt-36 md:pb-40 md:pt-44">
      <h1 className="rise max-w-[16ch] text-[clamp(3rem,8vw,8.4rem)] leading-[0.86]">{semViuva(h1)}</h1>
      <p className="rise mt-6 text-sm text-sand-dim" style={{ animationDelay: "120ms" }}>
        {updated}
      </p>
      <div className="mt-16 border-b-2 border-paper md:mt-24">
        {sections.map((section) => (
          <Reveal key={section.title} y={16}>
            <section className="grid gap-6 border-t-2 border-paper py-10 md:grid-cols-[1fr_1.6fr] md:gap-[5vw] md:py-14">
              <h2 className="text-[clamp(1.7rem,2.8vw,2.8rem)] leading-[0.95]">{semViuva(section.title)}</h2>
              <div className="max-w-[62ch]">
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-4 text-sand-soft first:mt-0">
                    {p}
                  </p>
                ))}
                {section.items ? (
                  <dl className="space-y-6">
                    {section.items.map((item) => (
                      <div key={item.label}>
                        <dt className="disp text-xl text-paper">{item.label}</dt>
                        <dd className="mt-2 text-sand-soft">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </article>
  );
}
