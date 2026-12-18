import Link from "next/link";
import { copy } from "@/content/pt";
import { images } from "@/content/images";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { OpenLeadButton } from "./OpenLeadButton";

export function Manifesto() {
  const [lead, ...rest] = copy.home.manifesto;
  return (
    <section className="py-28 md:py-44">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="font-serif text-3xl leading-snug text-paper md:text-5xl md:leading-[1.2]">
            {lead}
          </p>
        </Reveal>
        <div className="space-y-8 md:col-span-4 md:col-start-9 md:pt-4">
          {rest.map((paragraph, i) => (
            <Reveal key={i} delay={0.1 * i}>
              <p className="text-sand-soft">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Essences() {
  const t = copy.home.essences;
  const srcs = [images.essenceLugar, images.essenceOficio];
  return (
    <section className="bg-ink-2 py-28 md:py-40">
      <div className="container-x">
        <Reveal>
          <h2 className="max-w-[18ch] text-4xl md:text-6xl">{t.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
          {t.items.map((item, i) => (
            <Reveal key={item.title} delay={0.12 * i}>
              <article className="group">
                <Photo
                  src={srcs[i]}
                  alt={item.title}
                  className="aspect-[4/5] md:aspect-[5/6] md:scale-[1.08]"
                />
                <h3 className="mt-8 text-3xl md:text-4xl">{item.title}</h3>
                <p className="mt-4 max-w-[38ch] text-sand-soft">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  const items = copy.home.pillars;
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <ol className="grid gap-16 md:grid-cols-3 md:gap-10">
          {items.map((item, i) => (
            <li key={item.key}>
              <Reveal delay={0.1 * i}>
                <div className="group">
                  <Photo
                    src={images.pillars[item.key]}
                    alt={item.title}
                    className="aspect-[3/4] scale-[1.1]"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <p className="eyebrow mt-8">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-3xl md:text-4xl">{item.title}</h3>
                  <p className="mt-4 max-w-[30ch] text-sand-soft">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ForWho() {
  const t = copy.home.forWho;
  return (
    <section className="relative overflow-hidden border-y border-edge bg-ink-2 py-32 md:py-48">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[20ch] text-4xl md:text-7xl">{t.title}</h2>
          <p className="mx-auto mt-8 max-w-[28ch] font-serif text-2xl italic text-sand md:text-3xl">
            {t.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PiecesGrid() {
  const t = copy.home.pieces;
  const items = copy.products.items;
  return (
    <section className="py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="max-w-[16ch] text-4xl md:text-6xl">{t.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-sand-soft">{t.support}</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-6">
          {items.map((item, i) => (
            <li key={item.slug}>
              <Reveal delay={0.06 * (i % 4)}>
                <Link href={`/pecas#${item.slug}`} className="group block">
                  <Photo
                    src={images.categories[item.slug] ?? null}
                    alt={item.title}
                    className="aspect-[4/5]"
                    sizes="(min-width: 768px) 25vw, 50vw"
                  />
                  <h3 className="mt-5 text-2xl md:text-3xl">{item.title}</h3>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-16 text-center">
          <Link href="/pecas" className="btn btn-ghost">
            {copy.buttons.seeAllPieces}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  const t = copy.home.process;
  return (
    <section className="bg-ink-2 py-28 md:py-40">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="max-w-[12ch] text-4xl md:sticky md:top-32 md:text-6xl">{t.title}</h2>
        </Reveal>
        <ol className="md:col-span-7 md:col-start-6">
          {t.steps.map((step, i) => (
            <li key={step.title} className="border-t border-edge py-8 first:border-t-0 first:pt-0">
              <Reveal>
                <div className="flex gap-6 md:gap-10">
                  <span className="font-serif text-3xl text-sand-dim md:text-4xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl md:text-3xl">{step.title}</h3>
                    <p className="mt-2 max-w-[40ch] text-sand-soft">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  const t = copy.home.faq;
  return (
    <section className="py-28 md:py-40">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="max-w-[12ch] text-4xl md:text-5xl">{t.title}</h2>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          {t.items.map((item) => (
            <details key={item.q} className="group border-b border-edge py-6">
              <summary className="flex items-center justify-between gap-6 font-serif text-2xl text-paper">
                <span>{item.q}</span>
                <svg
                  className="faq-plus h-5 w-5 shrink-0 text-sand transition-transform duration-300"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden
                >
                  <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </summary>
              <p className="mt-4 max-w-[52ch] text-sand-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-edge bg-ink-2 py-32 md:py-48">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[18ch] text-4xl md:text-7xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-[40ch] text-sand-soft">{text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
