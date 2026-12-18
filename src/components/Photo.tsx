import Image from "next/image";

type PhotoProps = {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Foto do ateliê. Sem arquivo definido, mostra um fundo neutro no tom do site. */
export function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
}: PhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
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
              "radial-gradient(120% 90% at 28% 18%, rgba(216,200,173,0.11), transparent 60%), linear-gradient(160deg, #1d1914, #100d0a)",
          }}
        />
      )}
    </div>
  );
}
