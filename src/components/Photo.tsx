import Image from "next/image";

type PhotoProps = {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "soft": bordas dissolvem no fundo. "bottom": só a base dissolve (fotos de fundo de seção). */
  fade?: "soft" | "bottom";
};

const MASKS = {
  soft: "radial-gradient(ellipse 78% 78% at 50% 50%, #000 52%, transparent 100%)",
  bottom: "linear-gradient(to bottom, #000 60%, transparent 100%)",
} as const;

/**
 * Foto integrada à seção: sem borda nem moldura, com as bordas dissolvendo no fundo.
 * Sem arquivo definido, mostra uma mancha de luz quente no mesmo tom do site.
 */
export function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  fade = "soft",
}: PhotoProps) {
  const mask = MASKS[fade];
  return (
    <div
      className={`relative ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 80% at 40% 35%, rgba(224,207,178,0.16), transparent 70%), linear-gradient(160deg, #4a3427, #2f2118)",
          }}
        />
      )}
    </div>
  );
}
