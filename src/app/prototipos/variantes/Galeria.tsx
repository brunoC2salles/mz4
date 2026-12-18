"use client";

import Image from "next/image";
import Link from "next/link";
import { copy } from "@/content/pt";
import { productPhotos } from "@/content/images";
import { useLead } from "@/components/LeadProvider";
import { Plate, firstPhoto, rise } from "./shared";

export function Galeria() {
  const { openLead } = useLead();
  const h = copy.home;
  const cats = copy.products.items.filter((c) => productPhotos[c.slug]?.length);
  return (
    <div className="min-h-full bg-[#1c130d] text-[#f2e8d8]">
      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <Image src="/logo-mz4-branco.png" alt="MZ4 Ateliê" width={1014} height={318} className="h-7 w-auto md:h-8" priority />
        <nav className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.2em] text-[#c2ae8f]">
          <Link href="/pecas" className="hidden sm:inline">Peças</Link>
          <button type="button" onClick={openLead} className="border-b border-[#dccaa9]/50 pb-1 uppercase tracking-[0.2em] text-[#f2e8d8]">
            Especialista
          </button>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pt-12 pb-28 md:grid-cols-12 md:px-12 md:pt-20">
        <div className="md:col-span-6">
          <h1 className="proto-rise text-[clamp(1.8rem,3.1vw,3rem)] leading-[1.1]" style={rise(0)}>
            Mobiliário
            <br />
            <span className="whitespace-nowrap">com essência.</span>
          </h1>
          <p className="proto-rise mt-8 max-w-md text-base leading-relaxed text-[#c2ae8f] md:text-lg" style={rise(1)}>
            {h.hero.support}
          </p>
          <div className="proto-rise mt-10 flex flex-wrap gap-4" style={rise(2)}>
            <Link href="/pecas" className="bg-[#dccaa9] px-7 py-4 text-[0.7rem] uppercase tracking-[0.2em] text-[#1c130d]">
              {copy.buttons.seePieces}
            </Link>
            <button type="button" onClick={openLead} className="border border-[#dccaa9]/40 px-7 py-4 text-[0.7rem] uppercase tracking-[0.2em]">
              {copy.buttons.specialist}
            </button>
          </div>
        </div>
        <figure className="proto-rise md:col-span-5 md:col-start-8" style={rise(3)}>
          <Plate src="/images/produtos/mesas-laterais-2.jpg" alt="Mesa lateral em madeira nativa" sizes="(min-width: 768px) 36vw, 88vw" className="mx-auto max-w-[440px]" priority />
          <figcaption className="mx-auto mt-4 max-w-[440px] text-[0.7rem] uppercase tracking-[0.2em] text-[#8f7b64]">
            Mesas laterais
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-12">
        <ul className="border-t border-[#3d2c1f]">
          {cats.map((c, i) => {
            const photo = firstPhoto(c.slug)!;
            return (
              <li key={c.slug} className="border-b border-[#3d2c1f]">
                <Link href={`/pecas#${c.slug}`} className="group flex items-center gap-6 py-6 md:py-8">
                  <span className="w-8 text-xs text-[#8f7b64]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden md:h-20 md:w-20">
                    <Image src={photo.src} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="flex-1 font-serif text-lg uppercase tracking-[0.07em] md:text-3xl">{c.title}</span>
                  <span className="hidden text-xs uppercase tracking-[0.2em] text-[#8f7b64] sm:inline">
                    {productPhotos[c.slug].length} fotos
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
