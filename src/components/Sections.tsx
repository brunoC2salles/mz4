import Link from "next/link";
import { copy } from "@/content/pt";
import { details, productPhotos } from "@/content/images";
import { Plate } from "./Photo";
import { Reveal } from "./Reveal";
import { OpenLeadButton } from "./OpenLeadButton";
import { RingMark, Rings } from "./Rings";

const h2 = "text-[clamp(1.4rem,2.6vw,2.4rem)]";

export function Manifesto() {
  const [lead, ...rest] = copy.home.manifesto;
  return (
    <section className="border-t border-edge py-28 md:py-40">
      <div className="container-x">
        <Reveal className="text-center">
          <RingMark className="mx-auto h-10 w-10" />
          <p className="mx-auto mt-10 max-w-[30ch] text-2xl leading-snug text-paper md:text-[2rem] md:leading-[1.35]">
            {lead}
          </p>
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3 md:gap-12">
          {rest.map((paragraph, i) => (
            <Reveal key={i} delay={0.08 * i}>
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
  const imgs = [
    { src: details.veioCadeira.src, alt: details.veioCadeira.alt },
    { src: "/images/produtos/pecas-de-mesa-1.jpg", alt: "Peça de mesa em madeira nativa com o veio aparente" },
  ];
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <h2 className={`max-w-[20ch] ${h2}`}>{t.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-20 md:grid-cols-2 md:gap-16">
          {t.items.map((item, i) => (
            <Reveal key={item.title} delay={0.1 * i} className={i === 1 ? "md:mt-32" : ""}>
              <article>
                <Plate src={imgs[i].src} alt={imgs[i].alt} sizes="(min-width: 768px) 34vw, 88vw" className="max-w-[400px]" />
                <h3 className="mt-8 text-base md:text-lg">{item.title}</h3>
                <p className="mt-4 max-w-[40ch] text-sand-soft">{item.text}</p>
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
    <section className="border-y border-edge py-20 md:py-28">
      <div className="container-x">
        <ul className="grid gap-14 md:grid-cols-3 md:gap-10">
          {items.map((item, i) => (
            <li key={item.key}>
              <Reveal delay={0.1 * i}>
                <RingMark className="h-9 w-9" />
                <h3 className="mt-7 text-base md:text-lg">{item.title}</h3>
                <p className="mt-4 max-w-[32ch] text-sand-soft">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ForWho() {
  const t = copy.home.forWho;
  return (
    <section className="relative overflow-hidden py-36 md:py-52">
      <Rings
        count={22}
        seed={5}
        className="absolute left-1/2 top-1/2 aspect-square w-[150vw] -translate-x-1/2 -translate-y-1/2 opacity-40 md:w-[60rem]"
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(1.6rem,3.4vw,3.2rem)]">{t.title}</h2>
          <p className="mx-auto mt-8 max-w-[30ch] text-xl text-sand-soft md:text-2xl">{t.text}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function PiecesGrid() {
  const t = copy.home.pieces;
  const items = copy.products.items.filter((c) => productPhotos[c.slug]?.length).slice(0, 6);
  return (
    <section className="border-t border-edge py-24 md:py-36">
      <div className="container-x grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4 md:sticky md:top-32 md:self-start">
          <Reveal>
            <h2 className="text-[clamp(1.3rem,2.1vw,1.9rem)]">{t.title}</h2>
            <p className="mt-6 max-w-[30ch] text-sand-soft">{t.support}</p>
            <Link href="/pecas" className="btn btn-ghost mt-10">
              {copy.buttons.seeAllPieces}
            </Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:col-span-8 md:grid-cols-3 md:gap-x-6">
          {items.map((item, i) => {
            const photos = productPhotos[item.slug];
            return (
              <Reveal key={item.slug} delay={0.05 * (i % 3)}>
                <Link href={`/pecas#${item.slug}`} className="group block">
                  <Plate src={photos[0].src} alt={item.title} ratio="1 / 1" sizes="(min-width: 768px) 20vw, 45vw" />
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-[0.7rem] uppercase tracking-[0.2em] text-paper">{item.title}</span>
                    <span className="text-[0.65rem] text-sand-dim">{photos.length}</span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const t = copy.home.process;
  return (
    <section className="border-t border-edge py-24 md:py-36">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:sticky md:top-32 md:col-span-4 md:self-start">
          <Reveal>
            <h2 className="text-[clamp(1.3rem,2.1vw,1.9rem)]">{t.title}</h2>
          </Reveal>
        </div>
        <ol className="md:col-span-7 md:col-start-6">
          {t.steps.map((step, i) => (
            <li key={step.title} className="border-b border-edge py-7 first:pt-0">
              <Reveal delay={0.04 * i}>
                <div className="flex gap-6">
                  <span className="w-8 shrink-0 pt-1 font-serif text-xs text-ring">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-sm md:text-base">{step.title}</h3>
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
    <section className="border-t border-edge py-24 md:py-36">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <h2 className="max-w-[12ch] text-[clamp(1.3rem,2.2vw,2rem)]">{t.title}</h2>
          </Reveal>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {t.items.map((item, i) => (
            <Reveal key={item.q} delay={0.04 * i}>
              <details className="group border-b border-edge py-6">
                <summary className="flex items-center justify-between gap-6 text-lg text-paper">
                  <span>{item.q}</span>
                  <svg
                    className="faq-plus h-4 w-4 shrink-0 text-ring transition-transform duration-200"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden
                  >
                    <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </summary>
                <p className="mt-4 max-w-[52ch] text-sand-soft">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-hidden border-t border-edge py-36 md:py-52">
      <Rings
        count={16}
        seed={23}
        className="absolute left-1/2 top-1/2 aspect-square w-[140vw] -translate-x-1/2 -translate-y-1/2 opacity-45 md:w-[48rem]"
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(1.5rem,3vw,2.8rem)]">{title}</h2>
          <p className="mx-auto mt-6 max-w-[40ch] text-sand-soft">{text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
