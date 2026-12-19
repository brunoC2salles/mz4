"use client";

import { useEffect, useLayoutEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

/**
 * Rolagem suave no computador (no toque fica a rolagem nativa).
 * Também habilita data-speed nos elementos para parallax.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.1,
      effects: true,
      smoothTouch: 0,
    });
    const veio = document.querySelector<HTMLElement>(".wood-bg-layer");
    const deriva = veio
      ? gsap.fromTo(
          veio,
          { yPercent: -5 },
          { yPercent: 5, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1 } },
        )
      : null;

    return () => {
      deriva?.scrollTrigger?.kill();
      deriva?.kill();
      smoother.kill();
    };
  }, []);

  useEffect(() => {
    const smoother = ScrollSmoother.get();
    const hash = window.location.hash;
    if (smoother) {
      if (hash && document.querySelector(hash)) smoother.scrollTo(hash, false, "top 80px");
      else smoother.scrollTo(0, false);
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
