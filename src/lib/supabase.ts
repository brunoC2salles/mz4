/**
 * Gravação dos leads no Supabase do CRM, só no servidor.
 * Usa a chave pública (anon): o banco só deixa essa chave inserir leads, nunca ler.
 * Sempre o projeto do CRM, para nenhuma variável antiga na Vercel mandar os leads para outro lugar.
 */
export type NewLead = {
  nome: string;
  telefone: string;
  email: string | null;
  mensagem: string | null;
  origem: string;
  consent: boolean;
  tipo_peca: string | null;
};

const URL_PADRAO = "https://xohqlemnpgaxehlnjhar.supabase.co";
const ANON_PADRAO =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhvaHFsZW1ucGdheGVobG5qaGFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4Nzg4NTQsImV4cCI6MjExMzQ1NDg1NH0.jbLublmGzDPpRLI_m_OGbdx52XrVtkPGeg5M6NxNaSA";

export function supabaseConfigured(): boolean {
  return true;
}

export async function insertLead(lead: NewLead): Promise<boolean> {
  const url = URL_PADRAO;
  const key = ANON_PADRAO;

  const response = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ ...lead, consent_at: new Date().toISOString() }),
    cache: "no-store",
  });
  return response.ok;
}
