/**
 * Fotos do site (Drive do ateliê). Peças: PNG com fundo removido.
 * Detalhes: recortes de textura e acabamento. As originais em alta
 * resolução substituem estes arquivos com o mesmo nome.
 */
export type Piece = { src: string; w: number; h: number; alt: string };

export const pieces = {
  poltrona: { src: "/images/pecas/poltrona-raiz.png", w: 969, h: 587, alt: "Poltrona esculpida em raiz de madeira nativa" },
  cadeira: { src: "/images/pecas/cadeira.png", w: 548, h: 767, alt: "Cadeira esculpida em uma peça única de madeira" },
  banqueta: { src: "/images/pecas/banqueta.png", w: 488, h: 609, alt: "Banqueta torneada com faixa de madeira tostada" },
  mesaBaixa: { src: "/images/pecas/mesa-baixa.png", w: 502, h: 361, alt: "Mesa de centro baixa em pranchas maciças" },
  mesaLateral: { src: "/images/pecas/mesa-lateral.png", w: 345, h: 438, alt: "Mesa lateral esculpida com miolo vazado e tostado" },
  tabua: { src: "/images/pecas/tabua.png", w: 1213, h: 998, alt: "Peça de mesa em madeira com veio marcado" },
  assento: { src: "/images/pecas/assento-concha.png", w: 668, h: 616, alt: "Assento esculpido em raiz, em forma de concha" },
} satisfies Record<string, Piece>;

export const details = {
  raiz: { src: "/images/detalhes/raiz.jpg", alt: "Detalhe do veio de uma raiz esculpida" },
  tabua: { src: "/images/detalhes/tabua.jpg", alt: "Detalhe do veio de uma peça de mesa" },
  banqueta: { src: "/images/detalhes/banqueta.jpg", alt: "Tampo torneado de uma banqueta, visto de cima" },
  pranchas: { src: "/images/detalhes/pranchas.jpg", alt: "Pranchas maciças com textura natural" },
};

/** Foto de cada categoria. Sem foto, a categoria aparece só com o nome. */
export const categoryPiece: Record<string, Piece | null> = {
  poltronas: pieces.poltrona,
  cadeiras: pieces.cadeira,
  bancos: pieces.banqueta,
  "mesas-de-centro": pieces.mesaBaixa,
  "mesas-laterais": pieces.mesaLateral,
  "pecas-de-mesa": pieces.tabua,
  "objetos-decorativos": null,
  moveis: pieces.assento,
};
