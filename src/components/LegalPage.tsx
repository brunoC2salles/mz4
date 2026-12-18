import { Reveal } from "./Reveal";

type Item = { label: string; text: string };
type Section = { title: string; paragraphs?: string[]; items?: Item[] };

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
    <article className="pb-28 pt-40 md:pb-40 md:pt-52">
      <div className="container-x max-w-3xl">
        <h1 className="text-[clamp(1.5rem,3.6vw,2.8rem)]">{h1}</h1>
        <p className="mt-4 text-sm text-sand-dim">{updated}</p>
        <div className="mt-14 space-y-12">
          {sections.map((section) => (
            <Reveal key={section.title} y={16}>
              <section>
                <h2 className="text-sm md:text-base">{section.title}</h2>
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-4 text-sand-soft">
                    {p}
                  </p>
                ))}
                {section.items ? (
                  <dl className="mt-4 space-y-4">
                    {section.items.map((item) => (
                      <div key={item.label}>
                        <dt className="text-paper">{item.label}</dt>
                        <dd className="mt-1 text-sand-soft">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}
