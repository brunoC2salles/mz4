"use client";

import Image from "next/image";
import Link from "next/link";
import { copy } from "@/content/pt";
import { useLead } from "@/components/LeadProvider";
import { Plate, rise } from "./shared";

const PLATES = [
  { src: "/images/produtos/mesas-laterais-1.jpg", label: "Mesas laterais", slug: "mesas-laterais" },
  { src: "/images/produtos/poltronas-1.jpg", label: "Poltronas", slug: "poltronas" },
  { src: "/images/produtos/cadeiras-1.jpg", label: "Cadeiras", slug: "cadeiras" },
];

export function Linho() {
  const { openLead } = useLead();
  const h = copy.home;
  return (
    <div className="min-h-full bg-[#ebe4d8] text-[#2a1d14]">
      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <Image src="/logo-mz4-escuro.png" alt="MZ4 Ateliê" width={1014} height={318} className="h-7 w-auto md:h-8" priority />
        <nav className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.2em] text-[#6f5d4d]">
          <Link href="/pecas" className="hidden sm:inline">Peças</Link>
          <button type="button" onClick={openLead} className="border-b border-[#2a1d14]/40 pb-1 uppercase tracking-[0.2em] text-[#2a1d14]">
            Especialista
          </button>
        </nav>
      </header>

      <section className="px-6 pt-20 pb-24 text-center md:px-12 md:pt-28">
        <h1 className="proto-rise mx-auto max-w-6xl !text-[#2a1d14] text-[clamp(2.1rem,7vw,6.2rem)] leading-[1.08]" style={rise(0)}>
          Mobiliário
          <br />
          <span className="whitespace-nowrap">com essência.</span>
        </h1>
        <p className="proto-rise mx-auto mt-8 max-w-md text-base leading-relaxed text-[#6f5d4d] md:text-lg" style={rise(1)}>
          {h.hero.support}
        </p>
        <div className="proto-rise mt-10 flex flex-wrap justify-center gap-4" style={rise(2)}>
          <Link href="/pecas" className="bg-[#2a1d14] px-7 py-4 text-[0.7rem] uppercase tracking-[0.2em] text-[#ebe4d8]">
            {copy.buttons.seePieces}
          </Link>
          <button type="button" onClick={openLead} className="border border-[#2a1d14]/30 px-7 py-4 text-[0.7rem] uppercase tracking-[0.2em]">
            {copy.buttons.specialist}
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 pb-28 sm:grid-cols-3 sm:gap-6 md:gap-10 md:px-12">
        {PLATES.map((p, i) => (
          <Link
            key={p.slug}
            href={`/pecas#${p.slug}`}
            className={`proto-rise block ${i === 1 ? "sm:mt-16" : ""}`}
            style={rise(3 + i)}
          >
            <Plate src={p.src} alt={p.label} sizes="(min-width: 640px) 30vw, 88vw" priority />
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.2em] text-[#6f5d4d]">{p.label}</p>
          </Link>
        ))}
      </section>

      <section className="border-t border-[#2a1d14]/15 px-6 py-28 md:px-12">
        <p className="mx-auto max-w-3xl text-center text-xl leading-relaxed md:text-2xl">{h.manifesto[0]}</p>
      </section>
    </div>
  );
}
