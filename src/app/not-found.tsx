"use client";

import Link from "next/link";
import { useIdioma } from "@/components/idioma";
import { semViuva } from "@/components/semViuva";

export default function NotFound() {
  const { copy, rota } = useIdioma();
  const t = copy.notFound;
  return (
    <section className="noite flex min-h-[100svh] flex-col justify-end px-[4vw] pb-[8svh] pt-36">
      <p className="rise disp text-[min(38vw,46svh)] leading-[0.78] text-carvalho" aria-hidden>
        404
      </p>
      <h1 className="rise mt-8 max-w-[14ch] text-[clamp(2.8rem,7vw,7.4rem)] leading-[0.86]" style={{ animationDelay: "100ms" }}>
        {semViuva(t.title)}
      </h1>
      <div
        className="rise mt-10 flex flex-col gap-8 border-t-2 border-paper pt-8 md:flex-row md:items-end md:justify-between"
        style={{ animationDelay: "200ms" }}
      >
        <p className="max-w-[40ch] text-lg text-sand-soft">{semViuva(t.text)}</p>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Link href={rota("home")} className="btn btn-cheio">
            {copy.buttons.goHome}
          </Link>
          <Link href={rota("pecas")} className="btn btn-ghost">
            {copy.buttons.seePieces}
          </Link>
        </div>
      </div>
    </section>
  );
}
