# kibrindes-dashboard

Painel de controle dos agentes da **Kibrindes** — presentes e brindes personalizados, vendidos no site próprio https://www.leokibrindes.com.br. Next.js + Prisma + Postgres, publicado na Vercel.

Mostra status dos 4 agentes (`coletor`, `marketing`, `vendas`, `gerente`), último snapshot da loja, relatórios recentes e deixa enfileirar ordens pra eles — manualmente ou por rotina recorrente (tela `/rotinas`). Cada ordem roda em um de dois destinos, escolhido no painel:

- **cloud** (padrão) — uma sessão Claude Code Remote persistente, acordada por um scheduled trigger, processa a ordem sem precisar do seu PC. Serve para todos os agentes, o `coletor` incluído: a coleta é um `fetch` autenticado em `/api/snapshot`, sem navegador e sem login.
- **local** — um worker (`worker/worker.mjs`) rodando na sua máquina puxa a fila, dispara `claude -p` em `~/kibrindes-agents` e sincroniza `out/*.md` e `data/*.json` de volta. Hoje é só fallback: nenhum agente depende mais desta máquina.

Os agentes (`CLAUDE.md`, `.claude/agents/`, `data/`, `worker/`) vivem neste mesmo repositório, na raiz.

## Coleta

Os dados vêm do banco da própria loja (repo `rafaelrassis/kibrindesvendas`), não de raspagem:

```bash
cp .env.example .env   # preencha SNAPSHOT_URL e SNAPSHOT_TOKEN
node scripts/coletar.mjs --diff
```

Grava `data/snapshot-YYYY-MM-DD.json` e imprime os números dos últimos 30 dias mais o diff contra o snapshot anterior. O mesmo `SNAPSHOT_TOKEN` tem que estar nas envs do projeto da loja na Vercel. O script é determinístico — nenhuma IA no caminho, então o número não tem como ser "quase".

## Stack

- Next.js (App Router) + Tailwind
- Prisma + PostgreSQL
- Deploy: Vercel

## Variáveis de ambiente

| Nome | Uso |
|---|---|
| `DATABASE_URL` | connection string do Postgres |
| `DASHBOARD_PASSWORD` | senha de acesso ao painel (login simples por cookie) |
| `WORKER_TOKEN` | token Bearer que o worker local usa para falar com `/api/worker/*` |
| `SNAPSHOT_URL` / `SNAPSHOT_TOKEN` | lidos por `scripts/coletar.mjs` do `.env` na raiz (não do painel): endpoint e token do snapshot da loja |
| `CRON_SECRET` | secret que autentica o cron da Vercel em `/api/cron/routines`. Defina essa env var no projeto da Vercel — ela adiciona sozinha o header `Authorization: Bearer $CRON_SECRET` nas chamadas de cron |

## Rotinas

Em `/rotinas` dá pra cadastrar uma rotina (agente + prompt + destino + frequência em dias). O endpoint `/api/cron/routines` cria uma ordem normal na fila pra cada rotina vencida — mesmo fluxo de "Nova ordem" do painel. **O cron automático da Vercel está desligado** (o plano Hobby só permite cron 1x/dia; desligado a pedido). Rotina cadastrada fica só registrada até alguém chamar `/api/cron/routines` manualmente (com o header `Authorization: Bearer $CRON_SECRET`) ou religar o cron em `vercel.json`. Cada execução ainda passa pelas regras do agente (`CLAUDE.md`), incluindo o congelamento de 14 dias.

## Desenvolvimento

```bash
npm install
npx prisma generate
npm run dev
```

## Deploy

`npx prisma migrate deploy` roda como parte do `npm run build` na Vercel, assumindo `DATABASE_URL` configurado no projeto.

## Primeiro ciclo

Este repo nasceu como cópia do painel da Doma Baby, com os agentes recalibrados pro negócio de brindes. Antes de rodar `gerente`:

1. Rode o `coletor` uma vez (destino **cloud**). O snapshot gerado passa a ser o baseline — `data/snapshot-2026-12-06.json` é anterior à API e tem venda, estoque e tráfego todos `null`.
2. Só então rode o ciclo completo.
