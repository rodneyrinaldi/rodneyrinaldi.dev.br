-- rodneyrinaldi.dev.br · contagem de acessos (D-020)
-- Rodar uma vez no SQL Editor do Supabase. Pode rodar de novo sem estragar nada (idempotente).
-- Depois: Settings › API › Exposed schemas: acrescentar "rodneyrinaldidev".
--
-- O que se guarda: data e hora, endereço visitado em qualquer dos três idiomas (ou parte da home alcançada,
-- como "/en#desafios"), tipo de aparelho e o domínio de origem. Nada de IP, cookie, identificador ou
-- texto digitado. Só a chave secreta do servidor (service_role) lê e grava; o público (anon) e usuários logados (authenticated) não têm acesso.

create schema if not exists rodneyrinaldidev;

create table if not exists rodneyrinaldidev.acessos (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  caminho text not null check (char_length(caminho) between 1 and 200),
  tipo text not null check (tipo in ('pagina', 'secao')),
  aparelho text check (aparelho in ('celular', 'computador')),
  origem text check (char_length(origem) <= 100)
);

create index if not exists acessos_criado_em_idx on rodneyrinaldidev.acessos (criado_em);
create index if not exists acessos_caminho_idx on rodneyrinaldidev.acessos (caminho);

alter table rodneyrinaldidev.acessos enable row level security;

-- Totais por endereço (páginas e partes da home).
create or replace view rodneyrinaldidev.resumo as
select
  caminho,
  tipo,
  count(*)::int as total,
  (count(*) filter (where criado_em > now() - interval '30 days'))::int as ultimos_30_dias,
  (count(*) filter (where criado_em > now() - interval '7 days'))::int as ultimos_7_dias,
  (count(*) filter (where aparelho = 'celular'))::int as no_celular,
  max(criado_em) as ultimo_acesso
from rodneyrinaldidev.acessos
group by caminho, tipo;

-- Acessos por dia (horário de Brasília), só páginas.
create or replace view rodneyrinaldidev.por_dia as
select
  (criado_em at time zone 'America/Sao_Paulo')::date as dia,
  count(*)::int as total,
  (count(*) filter (where aparelho = 'celular'))::int as no_celular
from rodneyrinaldidev.acessos
where tipo = 'pagina'
group by 1;

-- De onde as pessoas chegam (domínio do site anterior), últimos 90 dias.
create or replace view rodneyrinaldidev.origens as
select
  coalesce(origem, 'direto ou desconhecido') as origem,
  count(*)::int as total
from rodneyrinaldidev.acessos
where tipo = 'pagina' and criado_em > now() - interval '90 days'
group by 1;

-- Permissões: só o servidor (service_role).
revoke all on schema rodneyrinaldidev from public, anon, authenticated;
revoke all on all tables in schema rodneyrinaldidev from public, anon, authenticated;
grant usage on schema rodneyrinaldidev to service_role;
grant select, insert on rodneyrinaldidev.acessos to service_role;
grant select on rodneyrinaldidev.resumo, rodneyrinaldidev.por_dia, rodneyrinaldidev.origens to service_role;
