import Image from "next/image";

/**
 * Foto da peça inteira, em proporção fixa, sem máscara nem ampliação além do necessário.
 * As fotos atuais têm ~700 px: o layout limita a largura para não perder nitidez.
 */
export function Plate({
  src,
  alt,
  ratio = "4 / 5",
  sizes = "(min-width: 768px) 30vw, 88vw",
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
    <div className={`relative overflow-hidden bg-surface ${className}`} style={{ aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
