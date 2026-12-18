-- Leads captados pelo formulário do site.
-- O CRM (repositório separado) usa a mesma tabela; `status` segue as etapas do kanban.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text not null,
  telefone text not null,
  email text,
  mensagem text,
  origem text not null default '/',
  status text not null default 'novo_lead'
    check (status in (
      'novo_lead',
      'reuniao_agendada',
      'pedido_feito',
      'pagamento',
      'producao',
      'envio',
      'pos_venda'
    )),
  consent boolean not null default false,
  consent_at timestamptz
);

create index if not exists leads_status_created_idx
  on public.leads (status, created_at desc);

-- RLS ligada e sem políticas públicas: só a service role (servidor) grava e lê.
alter table public.leads enable row level security;
