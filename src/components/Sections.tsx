import Link from "next/link";
import { copy } from "@/content/pt";
import { details } from "@/content/images";
import { DetailImage } from "./Photo";
import { Reveal } from "./Reveal";
import { OpenLeadButton } from "./OpenLeadButton";

const h2 = "text-[clamp(1.5rem,2.8vw,2.6rem)]";

export function Manifesto() {
  const [lead, ...rest] = copy.home.manifesto;
  return (
    <section className="relative py-28 md:py-44">
      <DetailImage
        src={details.raiz.src}
        alt={details.raiz.alt}
        fade="left"
        className="absolute inset-y-0 right-0 hidden w-[40vw] opacity-75 md:block"
        sizes="40vw"
      />
      <div className="container-x relative">
        <Reveal>
          <p className="max-w-[28ch] text-2xl leading-snug text-paper md:text-[2.1rem] md:leading-[1.35]">
            {lead}
          </p>
        </Reveal>
        <div className="mt-14 grid max-w-2xl gap-8 md:grid-cols-2">
          {rest.map((paragraph, i) => (
            <Reveal key={i} delay={0.1 * i}>
              <p className="text-sand-soft">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <DetailImage src={details.raiz.src} alt="" fade="soft" className="mt-14 aspect-[4/3] md:hidden" />
    </section>
  );
}

export function Essences() {
  const t = copy.home.essences;
  const imgs = [details.veioCadeira, details.tostado];
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <h2 className={`max-w-[20ch] ${h2}`}>{t.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-20 md:grid-cols-2 md:gap-12">
          {t.items.map((item, i) => (
            <Reveal key={item.title} delay={0.12 * i} className={i === 1 ? "md:mt-32" : ""}>
              <article>
                <DetailImage src={imgs[i].src} alt={imgs[i].alt} className="-mx-6 aspect-[5/4] md:-mx-10" />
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
    <section className="py-20 md:py-28">
      <div className="container-x">
        <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
          {items.map((item, i) => (
            <li key={item.key}>
              <Reveal delay={0.12 * i}>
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
    <section className="relative overflow-hidden py-32 md:py-48">
      <DetailImage
        src={details.tabuaPerto.src}
        alt={details.tabuaPerto.alt}
        fade="soft"
        className="absolute inset-0 opacity-40"
        sizes="100vw"
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(1.7rem,3.6vw,3.4rem)]">{t.title}</h2>
          <p className="mx-auto mt-8 max-w-[30ch] text-xl text-sand md:text-2xl">{t.text}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function PiecesList() {
  const t = copy.home.pieces;
  const items = copy.products.items;
  return (
    <section className="py-28 md:py-40">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <h2 className={`max-w-[14ch] ${h2}`}>{t.title}</h2>
            <p className="mt-6 max-w-[30ch] text-sand-soft">{t.support}</p>
            <Link href="/pecas" className="btn btn-ghost mt-10">
              {copy.buttons.seeAllPieces}
            </Link>
          </Reveal>
        </div>
        <ul className="md:col-span-7 md:col-start-6">
          {items.map((item, i) => (
            <li key={item.slug}>
              <Reveal delay={0.04 * i} y={24}>
                <Link
                  href={`/pecas#${item.slug}`}
                  className="group flex items-center justify-between gap-6 border-b border-edge py-6 transition-colors hover:border-sand/60"
                >
                  <span className="font-serif text-sm uppercase tracking-[0.08em] text-paper transition-colors group-hover:text-sand md:text-lg">
                    {item.title}
                  </span>
                  <svg
                    className="h-4 w-8 shrink-0 text-sand-dim transition-transform duration-500 group-hover:translate-x-2 group-hover:text-sand"
                    viewBox="0 0 32 16"
                    fill="none"
                    aria-hidden
                  >
                    <path d="M0 8h30M23 1l7 7-7 7" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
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
        className="absolute inset-y-0 left-0 hidden w-[30vw] opacity-60 md:block"
        sizes="30vw"
      />
      <div className="container-x relative grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4 md:col-start-2 md:sticky md:top-32 md:self-start">
          <Reveal>
            <h2 className={`max-w-[12ch] ${h2}`}>{t.title}</h2>
          </Reveal>
        </div>
        <ol className="md:col-span-6 md:col-start-7">
          {t.steps.map((step, i) => (
            <li key={step.title} className="py-7">
              <Reveal delay={0.05 * i} y={28}>
                <div className="flex gap-6">
                  <span className="pt-1 font-serif text-xs text-sand-dim">{String(i + 1).padStart(2, "0")}</span>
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
        <div className="md:col-span-4">
          <Reveal>
            <h2 className="max-w-[12ch] text-[clamp(1.4rem,2.4vw,2.2rem)]">{t.title}</h2>
          </Reveal>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {t.items.map((item, i) => (
            <Reveal key={item.q} delay={0.05 * i} y={20}>
              <details className="group border-b border-edge py-6">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-hidden py-32 md:py-48">
      <DetailImage
        src={details.banqueta.src}
        alt=""
        fade="soft"
        className="absolute left-1/2 top-1/2 aspect-square w-[min(90vw,44rem)] -translate-x-1/2 -translate-y-1/2 opacity-25"
        sizes="44rem"
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(1.6rem,3.2vw,3rem)]">{title}</h2>
          <p className="mx-auto mt-6 max-w-[40ch] text-sand-soft">{text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
