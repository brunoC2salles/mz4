"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animações de scroll do site inteiro.
 * [data-reveal]: entrada suave (só para blocos que ainda estão abaixo da tela).
 * [data-parallax]: a imagem desliza mais devagar que a página.
 */
export function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.9) return;
        const y = Number(el.dataset.y ?? 40);
        const delay = Number(el.dataset.delay ?? 0);
        gsap.set(el, { autoAlpha: 0, y });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(el, { autoAlpha: 1, y: 0, duration: 1.1, delay, ease: "power3.out", overwrite: true }),
        });
      });

      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    // Rede de segurança: nada fica invisível se algum gatilho falhar.
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && gsap.getProperty(el, "opacity") === 0) {
          gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.6 });
        }
      });
    }, 2500);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(safety);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
