import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const scrub = (trigger: gsap.DOMTarget, start: string, end: string, s: number | boolean = 0.6) => ({
  trigger,
  start,
  end,
  scrub: s,
});

/**
 * Comportamento comum das páginas em painéis:
 * - o conteúdo de cada painel termina de aparecer quando ele encosta no topo;
 * - o painel fica inteiro na tela durante a pausa;
 * - só então o próximo desliza por cima, e o de baixo encolhe e escurece;
 * - os números contam quando o painel está parado na tela.
 */
export function animarPilha(root: HTMLElement) {
  const camadas = gsap.utils.toArray<HTMLElement>(".abertura .palco, .painel, .fluxo, .rodape", root);
  const rodape = document.querySelector<HTMLElement>(".rodape");
  if (rodape && !camadas.includes(rodape)) camadas.push(rodape);

  camadas.forEach((camada, i) => {
    const prox = camadas[i + 1];
    /* Só encolhe o que está preso na tela; seções que rolam (pedido, perguntas) saem normalmente */
    if (!prox || camada.classList.contains("fluxo")) return;
    const alvo = camada.querySelector<HTMLElement>(":scope > .dentro") ?? camada;
    const passo = scrub(prox, "top bottom", "top top", true);
    gsap.to(alvo, { scale: 0.92, borderRadius: 18, ease: "none", scrollTrigger: passo });
    gsap.to(camada, { "--escuro": 0.5, ease: "none", scrollTrigger: { ...passo } });
  });

  gsap.utils.toArray<HTMLElement>(".painel:not(.sem-entrada)", root).forEach((painel) => {
    const itens = painel.querySelectorAll(
      "p.rot, h2, .principal, .secundarios > *, .lista li, .duas article, .fim > p, .fim > .btn, .cat .texto > *, .grade figure, .vazia",
    );
    if (!itens.length) return;
    /* termina quando o painel ainda está entrando: o conteúdo já aparece inteiro enquanto ele sobe */
    gsap.from(itens, {
      y: 60,
      opacity: 0,
      stagger: 0.04,
      ease: "none",
      scrollTrigger: scrub(painel, "top 95%", "top 35%"),
    });
  });

  gsap.utils.toArray<HTMLElement>(".fluxo", root).forEach((sec) => {
    gsap.from(sec.querySelectorAll("p.rot, h2 .nw, .faq details"), {
      y: 60,
      opacity: 0,
      stagger: 0.06,
      ease: "none",
      scrollTrigger: scrub(sec, "top 85%", "top 30%"),
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-n]", root).forEach((dd) => {
    const alvo = Number(dd.dataset.n ?? 0);
    const suf = dd.dataset.s ?? "";
    const o = { v: 0 };
    dd.textContent = "0" + suf;
    gsap.to(o, {
      v: alvo,
      duration: 2.2,
      ease: "power2.out",
      scrollTrigger: { trigger: dd.closest(".painel") ?? dd, start: "top top" },
      onUpdate: () => {
        dd.textContent = Math.round(o.v) + suf;
      },
    });
  });

  gsap.utils.toArray<HTMLElement>(".painel img", root).forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.25 },
      { scale: 1, ease: "none", scrollTrigger: scrub(img.closest(".painel"), "top bottom", "top top") },
    );
  });

  if (rodape) {
    gsap.from(rodape.querySelectorAll(".marca, .colunas > div, .legal"), {
      y: 80,
      opacity: 0,
      stagger: 0.06,
      ease: "none",
      scrollTrigger: scrub(rodape, "top 90%", "top 30%"),
    });
  }
}
