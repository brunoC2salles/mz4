"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ProductPhoto } from "@/content/images";

/** Carrossel nativo com rolagem lateral: arrastar no celular, setas e teclado no desktop. */
export function Carousel({ photos, label }: { photos: ProductPhoto[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };

  const single = photos.length < 2;

  return (
    <div className="relative" role="region" aria-roledescription="carrossel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="carousel-track flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:gap-8"
      >
        {photos.map((ph, i) => (
          <figure
            key={ph.src}
            className="relative h-[min(58svh,30rem)] shrink-0 snap-start overflow-hidden md:h-[min(62svh,34rem)]"
            style={{ aspectRatio: `${ph.w} / ${ph.h}` }}
          >
            <Image
              src={ph.src}
              alt={`${label}, foto ${i + 1} de ${photos.length}`}
              fill
              sizes="(min-width: 768px) 45vw, 85vw"
              className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
            />
          </figure>
        ))}
        <span aria-hidden className="w-6 shrink-0 md:w-[10vw]" />
      </div>
      {single ? null : (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label="Foto anterior"
            className="flex h-11 w-11 items-center justify-center border border-edge text-sand transition-colors hover:border-sand disabled:opacity-30"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M10 2L4 8l6 6" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label="Próxima foto"
            className="flex h-11 w-11 items-center justify-center border border-edge text-sand transition-colors hover:border-sand disabled:opacity-30"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M6 2l6 6-6 6" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <span className="ml-2 text-xs tracking-[0.2em] text-sand-dim">{photos.length} FOTOS</span>
        </div>
      )}
    </div>
  );
}
