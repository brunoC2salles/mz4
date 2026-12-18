/**
 * Fotos do site. Enquanto um caminho for null, o site mostra um espaço
 * reservado neutro. Para usar uma foto, coloque o arquivo em public/images
 * e informe o caminho aqui, por exemplo "/images/poltronas.jpg".
 */
export const images: {
  hero: string | null;
  essenceLugar: string | null;
  essenceOficio: string | null;
  pillars: { lugar: string | null; mao: string | null; detalhe: string | null };
  categories: Record<string, string | null>;
} = {
  hero: null,
  essenceLugar: null,
  essenceOficio: null,
  pillars: { lugar: null, mao: null, detalhe: null },
  categories: {
    poltronas: null,
    cadeiras: null,
    bancos: null,
    "mesas-de-centro": null,
    "mesas-laterais": null,
    "pecas-de-mesa": null,
    "objetos-decorativos": null,
    moveis: null,
  },
};
