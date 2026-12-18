import type { ReactNode } from "react";

/**
 * Marca um bloco para entrar com o scroll. O conteúdo é visível sem JavaScript;
 * a animação é aplicada por ScrollFx só quando o bloco ainda está abaixo da tela.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <div className={className} data-reveal="" data-delay={delay} data-y={y}>
      {children}
    </div>
  );
}
