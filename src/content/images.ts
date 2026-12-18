/**
 * Fotos do site, tiradas do Drive do ateliê.
 * Detalhes: texturas usadas na landing. Produtos: fotos completas por categoria.
 * As originais em alta resolução substituem estes arquivos com o mesmo nome.
 */
export type Detail = { src: string; alt: string };
export type ProductPhoto = { src: string; w: number; h: number };

export const details = {
  tabua: { src: "/images/detalhes/tabua.jpg", alt: "Veio de uma peça de mesa em madeira nativa" },
  tabuaPerto: { src: "/images/detalhes/tabua-perto.jpg", alt: "Veio marcado de uma peça de mesa, de perto" },
  raiz: { src: "/images/detalhes/raiz.jpg", alt: "Detalhe de uma raiz esculpida" },
  veioCadeira: { src: "/images/detalhes/veio-cadeira.jpg", alt: "Veio do encosto de uma cadeira esculpida" },
  tostado: { src: "/images/detalhes/tostado.jpg", alt: "Faixa de madeira tostada em uma banqueta torneada" },
  banqueta: { src: "/images/detalhes/banqueta.jpg", alt: "Tampo torneado de uma banqueta, visto de cima" },
  pranchas: { src: "/images/detalhes/pranchas.jpg", alt: "Pranchas maciças com textura natural" },
} satisfies Record<string, Detail>;

const p = (name: string, w: number, h: number): ProductPhoto => ({ src: `/images/produtos/${name}`, w, h });

/** Fotos completas de cada categoria. Lista vazia: a categoria aparece só com o texto. */
export const productPhotos: Record<string, ProductPhoto[]> = {
  poltronas: [p("poltronas-1.jpg", 680, 670), p("poltronas-2.jpg", 700, 620), p("poltronas-3.jpg", 720, 480), p("poltronas-4.jpg", 620, 520)],
  cadeiras: [p("cadeiras-1.jpg", 599, 750), p("cadeiras-2.jpg", 569, 1124), p("cadeiras-3.jpg", 520, 600)],
  bancos: [p("bancos-1.jpg", 585, 480), p("bancos-2.jpg", 585, 570), p("bancos-3.jpg", 700, 570), p("bancos-4.jpg", 690, 600), p("bancos-5.jpg", 520, 640)],
  "mesas-de-centro": [p("mesas-de-centro-1.jpg", 670, 470), p("mesas-de-centro-2.jpg", 660, 490), p("mesas-de-centro-3.jpg", 700, 340)],
  "mesas-laterais": [p("mesas-laterais-1.jpg", 410, 500), p("mesas-laterais-2.jpg", 440, 560), p("mesas-laterais-3.jpg", 500, 570), p("mesas-laterais-4.jpg", 630, 780)],
  "pecas-de-mesa": [p("pecas-de-mesa-1.jpg", 1280, 1280), p("pecas-de-mesa-2.jpg", 1280, 1280)],
  "objetos-decorativos": [],
  moveis: [],
};
