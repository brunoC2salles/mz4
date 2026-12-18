"use client";

import Image from "next/image";
import Link from "next/link";
import { copy } from "@/content/pt";
import { productPhotos } from "@/content/images";
import { useLead } from "@/components/LeadProvider";
import { Plate, firstPhoto, rise } from "./shared";

export function Catalogo() {
  const { openLead } = useLead();
  const h = copy.home;
  const cats = copy.products.items.filter((c) => productPhotos[c.slug]?.length).slice(0, 6);
  return (
    <div className="min-h-full bg-[#f2ede4] text-[#2a1d14]">
      <header className="flex items-center justify-between border-b border-[#2a1d14]/15 px-6 py-5 md:px-10">
        <Image src="/logo-mz4-escuro.png" alt="MZ4 Ateliê" width={1014} height={318} className="h-6 w-auto md:h-7" priority />
        <nav className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.2em] text-[#6f5d4d]">
          <Link href="/pecas" className="hidden sm:inline">Peças</Link>
          <button type="button" onClick={openLead} className="uppercase tracking-[0.2em] text-[#2a1d14]">Especialista</button>
        </nav>
      </header>

      <section className="grid gap-12 px-6 py-14 md:grid-cols-12 md:gap-10 md:px-10 md:py-20">
        <div className="md:sticky md:top-10 md:col-span-4 md:self-start">
          <h1 className="proto-rise !text-[#2a1d14] text-[clamp(1.4rem,2.3vw,2rem)] leading-[1.15]" style={rise(0)}>
            Mobiliário
            <br />
            <span className="whitespace-nowrap">com essência.</span>
          </h1>
          <p className="proto-rise mt-6 max-w-sm leading-relaxed text-[#6f5d4d]" style={rise(1)}>
            {h.hero.support}
          </p>
          <div className="proto-rise mt-8 flex flex-col items-start gap-3" style={rise(2)}>
            <button type="button" onClick={openLead} className="bg-[#2a1d14] px-6 py-4 text-[0.7rem] uppercase tracking-[0.2em] text-[#f2ede4]">
              {copy.buttons.specialist}
            </button>
            <Link href="/pecas" className="border-b border-[#2a1d14]/40 pb-1 text-[0.7rem] uppercase tracking-[0.2em]">
              {copy.buttons.seeAllPieces}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:col-span-8 md:grid-cols-3 md:gap-x-6">
          {cats.map((c, i) => {
            const photo = firstPhoto(c.slug)!;
            return (
              <Link key={c.slug} href={`/pecas#${c.slug}`} className="proto-rise block" style={rise(3 + i)}>
                <Plate src={photo.src} alt={c.title} ratio="1 / 1" sizes="(min-width: 768px) 20vw, 45vw" priority={i < 3} />
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="text-[0.7rem] uppercase tracking-[0.2em]">{c.title}</span>
                  <span className="text-[0.65rem] text-[#6f5d4d]">{productPhotos[c.slug].length}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 border-t border-[#2a1d14]/15 px-6 py-24 md:grid-cols-12 md:px-10">
        <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#6f5d4d] md:col-span-4">{copy.tagline}</p>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-7">
          <p>{h.manifesto[0]}</p>
          <p className="text-[#6f5d4d]">{h.manifesto[1]}</p>
        </div>
      </section>
    </div>
  );
}
