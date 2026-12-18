import Image from "next/image";

/** Foto de detalhe sem moldura: as bordas dissolvem no fundo. Com parallax leve no scroll. */
export function DetailImage({
  src,
  alt,
  fade = "soft",
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  parallax = true,
}: {
  src: string;
  alt: string;
  fade?: "soft" | "left" | "right" | "bottom" | "y";
  className?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
}) {
  return (
    <div className={`overflow-hidden fade-${fade} ${className.includes("absolute") ? "" : "relative "}${className}`}>
      <div className="absolute -inset-y-[8%] inset-x-0" data-parallax={parallax ? "" : undefined}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}
