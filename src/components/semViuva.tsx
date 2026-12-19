/**
 * Regra da marca: nunca uma palavra sozinha na última linha.
 * Prende as duas últimas palavras juntas, para que sempre quebrem em dupla.
 */
export function semViuva(texto: string) {
  const partes = texto.trim().split(" ");
  if (partes.length < 3) return <span className="nw">{texto}</span>;
  const fim = partes.splice(-2).join(" ");
  return (
    <>
      {partes.join(" ")} <span className="nw">{fim}</span>
    </>
  );
}
