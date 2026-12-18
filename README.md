# MZ4 Ateliê

Site do MZ4 Ateliê (Next.js, Tailwind, Motion). Leads chegam por formulário e são gravados no Supabase; o WhatsApp abre depois do envio.

## Configuração

1. Copie `.env.example` para `.env.local` e preencha `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
2. Aplique `supabase/migrations/0001_leads.sql` no projeto Supabase.
3. Fotos: coloque os arquivos em `public/images` e informe os caminhos em `src/content/images.ts`.
4. Textos em português: `src/content/pt.ts` (EN e ES entram depois, com a mesma estrutura).
