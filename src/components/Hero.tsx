import Link from "next/link";
import type { CSSProperties } from "react";
import { copy } from "@/content/pt";
import { Rings } from "./Rings";
import { Plate } from "./Photo";
import { OpenLeadButton } from "./OpenLeadButton";

const rise = (i: number): CSSProperties => ({ animationDelay: `${150 + i * 90}ms` });

const FEATURED = [
  { slug: "mesas-laterais", src: "/images/produtos/mesas-laterais-1.jpg", label: "Mesas laterais" },
  { slug: "poltronas", src: "/images/produtos/poltronas-1.jpg", label: "Poltronas" },
  { slug: "cadeiras", src: "/images/produtos/cadeiras-1.jpg", label: "Cadeiras" },
];

export function Hero() {
  const t = copy.home.hero;
  return (
    <section className="relative overflow-hidden pt-36 md:pt-48">
      <Rings
        count={20}
        seed={11}
        className="absolute -right-[38%] -top-[12%] aspect-square w-[150vw] opacity-50 md:-right-[14%] md:-top-[30%] md:w-[72vw]"
      />
      <div className="container-x relative text-center">
        <h1 className="rise mx-auto text-[clamp(1.5rem,7vw,6.2rem)] leading-[1.08]" style={rise(0)}>
          Mobiliário
          <br />
          <span className="whitespace-nowrap">com essência.</span>
        </h1>
        <p className="rise mx-auto mt-8 max-w-[38ch] text-base leading-relaxed text-sand-soft md:text-lg" style={rise(1)}>
          {t.support}
        </p>
        <div className="rise mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={rise(2)}>
          <Link href="/pecas" className="btn btn-primary">
            {copy.buttons.seePieces}
          </Link>
          <OpenLeadButton className="btn btn-ghost">{copy.buttons.specialist}</OpenLeadButton>
        </div>
      </div>

      <div className="container-x relative mt-20 grid max-w-6xl grid-cols-1 gap-12 pb-24 sm:grid-cols-3 sm:gap-6 md:mt-28 md:gap-10 md:pb-36">
        {FEATURED.map((p, i) => (
          <Link
            key={p.slug}
            href={`/pecas#${p.slug}`}
            className={`rise group block ${i === 1 ? "sm:mt-16" : ""}`}
            style={rise(3 + i)}
          >
            <Plate src={p.src} alt={p.label} sizes="(min-width: 640px) 30vw, 88vw" priority />
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.22em] text-sand-soft transition-colors group-hover:text-paper">
              {p.label}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
