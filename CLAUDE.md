# Kibrindes — regras do projeto

Loja de presentes, brindes e produtos personalizados com site próprio: https://www.leokibrindes.com.br/ (sem marketplace; os agentes olham só o site).
Mistura B2C (lembrancinhas, festa, presente) e B2B (brinde corporativo personalizado).

## Regras duras

1. **Nunca inventar número.** Dado que não foi coletado é `null`. Não estime, não interpole, não "arredonde pra cima".
2. **Congelamento de 14 dias.** Depois de qualquer alteração de título/URL, nada muda por 14 dias — o Google precisa reindexar e dá pra medir o efeito. Registre a data do último ajuste aqui: _(nenhum ajuste feito por agente até agora)_.
3. **Tráfego antes de conversão.** Sem fonte de tráfego (`visitantes_dia` é `null`), a primeira ação é instrumentar analytics. Com tráfego baixo, toda proposta de bundle, kit, desconto ou teste A/B é rejeitada.
4. **Catálogo limpo antes de mídia paga.** Produto de teste no ar, categoria vazia e título sem sentido se corrigem antes de gastar com anúncio.
5. **Prazo de produção é dado de logística, não de marketing.** Item personalizado tem prazo de preparo maior; quem decide prazo e frete é o agente `vendas`, com dado informado pelo Rafael.
6. **Separação de escopo.** `marketing` mexe em conteúdo (título, descrição, meta tags, cupom, mídia paga). `vendas` mexe em preço, margem, estoque, personalização e logística. Nunca os dois no mesmo campo.
7. **Só dado público.** Os agentes não têm login em nada e nunca digitam credenciais. Estoque, custo, visitas e vendas só entram se o Rafael fornecer.

## Específico de brinde (não re-litigue)

- Volume é natural no segmento: kit, atacado e combo são alavancas válidas aqui — desde que o estoque comporte.
- Personalização (nome, logo, data) é o diferencial de preço. Produto sem personalização compete só por preço e perde.
- Sazonalidade manda: Dia das Mães, Dia dos Pais, Natal, volta às aulas, festa infantil, fim de ano corporativo. Toda proposta deve dizer a qual janela atende.
- B2B pede quantidade mínima e orçamento, não compra por impulso. Listagem que serve B2C não serve B2B — separe os anúncios.

## Convenção de arquivos

- Coleta: `data/snapshot-YYYY-MM-DD.json`
- Relatórios: `out/<agente>-YYYY-MM-DD.md`
- Plano do ciclo: `out/plano-YYYY-MM-DD.md`
- Tarefa/ideia pro backlog (painel → Tarefas): acrescente uma linha em `out/tarefas-propostas.md`, formato `- [<seu nome de agente>] texto da tarefa`. O worker sincroniza cada linha nova pro quadro, coluna Backlog. Não reescreva o arquivo — só acrescente no fim.

**Ainda não existe baseline.** A primeira ordem do projeto é o `coletor` gerar `data/snapshot-<hoje>.json`; esse primeiro snapshot passa a ser o baseline de comparação.

Commite snapshots. O histórico versionado é o ativo mais valioso deste repo.

## Git

Commite direto na `main`.
