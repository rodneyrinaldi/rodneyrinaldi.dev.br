# Integrações rodneyrinaldi.dev.br

| Serviço | Para quê | Onde se configura |
|---|---|---|
| GitHub | Repositório, ramo `main`, check em cada push (`.github/workflows/check.yml`) | Criar o repositório vazio (sem README) |
| Vercel | Build e hospedagem | Projeto ligado ao GitHub; variáveis abaixo em Settings › Environment Variables |
| Registro.br | DNS de `rodneyrinaldi.dev.br` | `A @` para a Vercel (e `CNAME www`); registros do Resend |
| Resend | E-mail do formulário (D-014) | Domínio `rodneyrinaldi.dev.br`, região `us-east-1`; remetente `site@rodneyrinaldi.dev.br` |
| Supabase | Contagem anônima de acessos (D-020) | Rodar `supabase/migracoes/001_acessos.sql` no SQL Editor; acrescentar `rodneyrinaldidev` em Settings › API › Exposed schemas |

## Variáveis

| Nome | Uso |
|---|---|
| `RESEND_API_KEY` | Chave do Resend |
| `CONTACT_FROM` | Remetente verificado, por exemplo `Site rodneyrinaldi.dev.br <site@rodneyrinaldi.dev.br>` |
| `CONTACT_TO` | Destino (padrão: o e-mail de `src/lib/site.ts`) |
| `SUPABASE_URL` | URL do projeto Supabase |
| `SUPABASE_SECRET_KEY` | Chave secreta do servidor (nunca no navegador) |
| `SUPABASE_SCHEMA` | `rodneyrinaldidev` |

Valores reais só em `.env.local` (cópia em `D:\Sincronizado\tecnologia\envs\rodneyrinaldi.dev.br\`) e na Vercel.

## Lições trazidas do .adv.br

- **DKIM do Resend:** copiar com o ícone de copiar (a chave completa tem cerca de 200 caracteres e termina
  com `IDAQAB`). Conferir com `nslookup -type=TXT resend._domainkey.rodneyrinaldi.dev.br e.sec.dns.br`.
  MX e SPF ficam no subdomínio `send`.
- **Supabase:** schema novo só por SQL; a chave do servidor não cria tabelas pela API.
- **Domínio:** um endereço principal; os outros redirecionam (308).
- **Miniaturas:** WhatsApp ignora imagem acima de uns 300 KB; LinkedIn guarda prévia (Post Inspector).
