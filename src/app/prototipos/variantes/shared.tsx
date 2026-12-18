import Image from "next/image";
import type { CSSProperties } from "react";
import { productPhotos } from "@/content/images";

/** Atraso escalonado para a entrada do topo. */
export const rise = (i: number): CSSProperties => ({ animationDelay: `${120 + i * 80}ms` });

export const firstPhoto = (slug: string) => productPhotos[slug]?.[0];

/** Foto exibida em tamanho próximo do original, sem ampliar além da resolução. */
export function Plate({
  src,
  alt,
  ratio = "4 / 5",
  sizes = "(min-width: 768px) 30vw, 80vw",
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
