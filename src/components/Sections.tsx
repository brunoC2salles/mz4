import Link from "next/link";
import { copy } from "@/content/pt";
import { categoryPiece, details, pieces } from "@/content/images";
import { DetailImage, PieceImage } from "./Photo";
import { Reveal } from "./Reveal";
import { OpenLeadButton } from "./OpenLeadButton";

export function Manifesto() {
  const [lead, ...rest] = copy.home.manifesto;
  return (
    <section className="relative py-28 md:py-40">
      <DetailImage
        src={details.raiz.src}
        alt={details.raiz.alt}
        fade="left"
        className="absolute inset-y-0 right-0 hidden w-[42vw] opacity-80 md:block"
        sizes="42vw"
      />
      <div className="container-x relative">
        <Reveal>
          <p className="max-w-[26ch] text-2xl leading-snug text-paper md:text-[2.1rem] md:leading-[1.35]">
            {lead}
          </p>
        </Reveal>
        <div className="mt-14 grid max-w-2xl gap-8 md:grid-cols-2">
          {rest.map((paragraph, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <p className="text-sand-soft">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <DetailImage
        src={details.raiz.src}
        alt=""
        fade="soft"
        className="mt-14 aspect-[4/3] md:hidden"
      />
    </section>
  );
}

export function Essences() {
  const t = copy.home.essences;
  const imgs = [details.tabua, details.banqueta];
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <h2 className="max-w-[20ch] text-[clamp(1.5rem,2.8vw,2.6rem)]">{t.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10">
          {t.items.map((item, i) => (
            <Reveal key={item.title} delay={0.12 * i} className={i === 1 ? "md:mt-28" : ""}>
              <article>
                <DetailImage
                  src={imgs[i].src}
                  alt={imgs[i].alt}
                  className="aspect-[5/4] -mx-6 md:mx-0"
                />
                <h3 className="mt-6 text-lg md:text-xl">{item.title}</h3>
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
    <section className="py-20 md:py-28">
      <div className="container-x">
        <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
          {items.map((item, i) => (
            <li key={item.key}>
              <Reveal delay={0.1 * i}>
                <div className="rule mb-8" />
                <h3 className="text-base md:text-lg">{item.title}</h3>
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
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="container-x grid items-center gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <h2 className="max-w-[16ch] text-[clamp(1.7rem,3.6vw,3.4rem)]">{t.title}</h2>
          <p className="mt-8 max-w-[30ch] text-xl text-sand md:text-2xl">{t.text}</p>
        </Reveal>
        <Reveal delay={0.15} className="mx-auto w-[70%] md:col-span-4 md:col-start-9 md:w-full">
          <PieceImage piece={pieces.cadeira} sizes="(min-width: 768px) 30vw, 70vw" />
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
            <h2 className="max-w-[18ch] text-[clamp(1.5rem,2.8vw,2.6rem)]">{t.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-sand-soft">{t.support}</p>
          </Reveal>
        </div>
        <ul className="mt-20 grid grid-cols-2 gap-x-6 gap-y-16 md:grid-cols-4 md:gap-x-10 md:gap-y-24">
          {items.map((item, i) => {
            const piece = categoryPiece[item.slug];
            return (
              <li key={item.slug}>
                <Reveal delay={0.06 * (i % 4)}>
                  <Link href={`/pecas#${item.slug}`} className="group flex h-full flex-col">
                    <div className="flex aspect-square items-end justify-center px-2">
                      {piece ? (
                        <PieceImage
                          piece={piece}
                          className="w-full max-h-full"
                          sizes="(min-width: 768px) 22vw, 45vw"
                        />
                      ) : (
                        <span className="mb-6 block h-px w-1/2 bg-edge" aria-hidden />
                      )}
                    </div>
                    <h3 className="mt-6 text-center text-sm md:text-base">{item.title}</h3>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <Reveal className="mt-20 text-center">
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
    <section className="relative py-28 md:py-40">
      <DetailImage
        src={details.pranchas.src}
        alt={details.pranchas.alt}
        fade="right"
        className="absolute inset-y-0 left-0 hidden w-[30vw] opacity-70 md:block"
        sizes="30vw"
      />
      <div className="container-x relative grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-4 md:col-start-2">
          <h2 className="max-w-[12ch] text-[clamp(1.5rem,2.8vw,2.6rem)] md:sticky md:top-32">
            {t.title}
          </h2>
        </Reveal>
        <ol className="md:col-span-6 md:col-start-7">
          {t.steps.map((step, i) => (
            <li key={step.title} className="py-7">
              <Reveal>
                <div className="flex gap-6">
                  <span className="pt-1 font-serif text-xs text-sand-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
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
    <section className="py-24 md:py-36">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="max-w-[12ch] text-[clamp(1.4rem,2.4vw,2.2rem)]">{t.title}</h2>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          {t.items.map((item) => (
            <details key={item.q} className="group border-b border-edge py-6">
              <summary className="flex items-center justify-between gap-6 text-lg text-paper">
                <span>{item.q}</span>
                <svg
                  className="faq-plus h-4 w-4 shrink-0 text-sand transition-transform duration-300"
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

export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="container-x grid items-center gap-12 md:grid-cols-12">
        <Reveal className="mx-auto w-[60%] md:col-span-3 md:w-full">
          <PieceImage piece={pieces.mesaLateral} sizes="(min-width: 768px) 22vw, 60vw" />
        </Reveal>
        <Reveal delay={0.1} className="text-center md:col-span-7 md:col-start-5 md:text-left">
          <h2 className="mx-auto max-w-[18ch] text-[clamp(1.6rem,3.2vw,3rem)] md:mx-0">{title}</h2>
          <p className="mx-auto mt-6 max-w-[40ch] text-sand-soft md:mx-0">{text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
