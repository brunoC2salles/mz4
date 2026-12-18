/**
 * Evita palavra sozinha na última linha: troca o último espaço por espaço
 * sem quebra. Usar só em texto de exibição (nunca em URL, e-mail ou metadados).
 */
export function nb(text: string): string {
  const i = text.lastIndexOf(" ");
  if (i === -1) return text;
  return text.slice(0, i) + "\u00A0" + text.slice(i + 1);
}
