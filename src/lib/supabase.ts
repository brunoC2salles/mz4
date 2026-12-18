/**
 * Acesso mínimo ao Supabase via REST, só no servidor, com a service role key.
 * Sem as variáveis de ambiente, devolve null e a rota responde com erro de serviço.
 */
export type NewLead = {
  nome: string;
  telefone: string;
  email: string | null;
  mensagem: string | null;
  origem: string;
  consent: boolean;
};

export function supabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function insertLead(lead: NewLead): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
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
