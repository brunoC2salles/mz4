import Image from "next/image";
import type { Piece } from "@/content/images";

/** Peça recortada, solta na seção, com sombra de contato no chão. */
export function PieceImage({
  piece,
  className = "",
  sizes = "(min-width: 768px) 40vw, 90vw",
  priority = false,
}: {
  piece: Piece;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden className="piece-shadow" />
      <Image
        src={piece.src}
        alt={piece.alt}
        width={piece.w}
        height={piece.h}
        sizes={sizes}
        priority={priority}
        className="relative h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:-translate-y-1.5"
      />
    </div>
  );
}

/** Foto de detalhe sem moldura: as bordas dissolvem no fundo. */
export function DetailImage({
  src,
  alt,
  fade = "soft",
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  fade?: "soft" | "left" | "right";
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative fade-${fade} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
