# Kibrindes — regras do projeto

Loja de presentes, brindes e produtos personalizados com site próprio: https://www.leokibrindes.com.br/ (sem marketplace; os agentes olham só o site).
Mistura B2C (lembrancinhas, festa, presente) e B2B (brinde corporativo personalizado).

## Regras duras

1. **Nunca inventar número.** Dado que não foi coletado é `null`. Não estime, não interpole, não "arredonde pra cima".
2. **Congelamento de 14 dias.** Depois de qualquer alteração de título/URL, nada muda por 14 dias — o Google precisa reindexar e dá pra medir o efeito. Registre a data do último ajuste aqui: _(nenhum ajuste feito por agente até agora)_.
3. **Tráfego antes de conversão.** O tráfego vem do funil anônimo da loja (`visitantes`, `carrinho_adds`, `conversao_pct` no snapshot). Se `funil_ativo` é `false`, a primeira ação é ligar o funil em Configurações da loja — não instalar analytics de terceiro. Com `visitantes` abaixo de 5/dia num SKU, toda proposta de bundle, kit, desconto ou teste A/B é rejeitada pra aquele SKU.
4. **Catálogo limpo antes de mídia paga.** Produto de teste no ar, categoria vazia e título sem sentido se corrigem antes de gastar com anúncio.
5. **Prazo de produção é dado de logística, não de marketing.** Item personalizado tem prazo de preparo maior; quem decide prazo e frete é o agente `vendas`, com dado informado pelo Rafael.
6. **Separação de escopo.** `marketing` mexe em conteúdo (título, descrição, meta tags, cupom, mídia paga). `vendas` mexe em preço, margem, estoque, personalização e logística. Nunca os dois no mesmo campo.
7. **Uma fonte só: `/api/snapshot`.** O número vem do banco da loja, via `scripts/coletar.mjs`. Nenhum agente raspa HTML, abre navegador ou digita credencial. Dado que não está no snapshot não entra no relatório — nem "estimado", nem "provável".

## Específico de brinde (não re-litigue)

- Volume é natural no segmento: kit, atacado e combo são alavancas válidas aqui — desde que o estoque comporte.
- Personalização (nome, logo, data) é o diferencial de preço. Produto sem personalização compete só por preço e perde.
- Sazonalidade manda: Dia das Mães, Dia dos Pais, Natal, volta às aulas, festa infantil, fim de ano corporativo. Toda proposta deve dizer a qual janela atende.
- B2B pede quantidade mínima e orçamento, não compra por impulso. Listagem que serve B2C não serve B2B — separe os anúncios.

## Fonte de dados

A loja é nossa (repo `rafaelrassis/kibrindesvendas`) e expõe `/api/snapshot`:
retrato operacional dos últimos 30 dias, protegido por `SNAPSHOT_TOKEN`.

- Coleta: `node scripts/coletar.mjs --diff`. Só isso. Determinístico, sem IA.
- Por SKU vem preço, preço "de", estoque, mínimo, dias de produção extra,
  custo unitário, margem, visitantes, adds ao carrinho, conversão, unidades,
  pedidos e receita. Da loja vem faturamento, ticket médio, taxa de devolução,
  visitantes/dia, checkout iniciado e cupons ativos.
- Custo e margem são dado interno: usar pra decidir, nunca publicar em
  conteúdo, anúncio ou descrição.
- `null` continua sendo `null`. Margem `null` = produto sem material
  cadastrado, **não** margem de 100%.

## Convenção de arquivos

- Coleta: `data/snapshot-YYYY-MM-DD.json`
- Relatórios: `out/<agente>-YYYY-MM-DD.md`
- Plano do ciclo: `out/plano-YYYY-MM-DD.md`
- Tarefa/ideia pro backlog (painel → Tarefas): acrescente uma linha em `out/tarefas-propostas.md`, formato `- [<seu nome de agente>] texto da tarefa`. O worker sincroniza cada linha nova pro quadro, coluna Backlog. Não reescreva o arquivo — só acrescente no fim.

**Baseline.** `data/banco-2026-12-06.json` é o retrato real, tirado do banco da loja. `data/snapshot-2026-12-06.json`, do mesmo dia, veio de raspagem e tem venda, custo, estoque e tráfego todos `null` — em conflito, o do banco vence. O primeiro snapshot vindo de `scripts/coletar.mjs` substitui os dois.

**O negócio, pelos números (06/12/2026).** 8 pedidos reais na história da loja, R$ 574,10, set–out; zero em nov e dez. **99,3% da receita vem de um SKU, o ímã personalizado** (332 un, R$ 570,00) — e é o único produto sem custo cadastrado. Os outros 19 venderam zero em três meses. Tráfego: 32 sessões em 30 dias, medindo desde 16/10. 332 unidades não vieram de vitrine: vieram de contato direto. Trate a loja como caixa registradora de uma operação de ímã em volume, não como canal de aquisição de brindes variados — e leia `out/gerente-2026-12-06.md` antes de propor qualquer coisa.

Commite snapshots. O histórico versionado é o ativo mais valioso deste repo.

## Git

Commite direto na `main`.
