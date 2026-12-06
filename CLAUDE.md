# Kibrindes — regras do projeto

Loja de brindes e produtos promocionais na Shopee BR. Vendedor: `leokibrindes`.
Site proprio: https://www.leokibrindes.com.br/ — Shopee: https://s.shopee.com.br/3B6j7Yg0aQ
(o shortlink ainda nao foi resolvido pro @usuario real da Shopee; o `coletor` resolve na primeira rodada)
Mistura B2C (lembrancinhas, festa, presente) e B2B (brinde corporativo personalizado).

## Regras duras

1. **Nunca inventar número.** Dado que não foi coletado é `null`. Não estime, não interpole, não "arredonde pra cima".
2. **Congelamento de 14 dias.** Depois de qualquer alteração de listagem, nada muda por 14 dias — a reindexação da Shopee precisa desse tempo. Registre a data do último ajuste aqui: _(nenhum ajuste feito por agente até agora)_.
3. **Tráfego antes de conversão.** Enquanto visitantes/dia < 5 num SKU, toda proposta de bundle, kit, desconto ou teste A/B é rejeitada.
4. **Envio Turbo é prioridade absoluta.** Sem ele a loja está fora do Frete Grátis e some da busca. Nenhuma outra ação rende mais.
5. **Prazo de produção é dado de logística, não de marketing.** Item personalizado tem prazo de preparo maior; quem decide prazo e canal é o agente `vendas`.
6. **Separação de escopo.** `marketing` mexe em conteúdo (título, descrição, atributo, cupom, Ads). `vendas` mexe em preço, margem, estoque, personalização e logística. Nunca os dois no mesmo campo.
7. **Nunca digitar credenciais.** Se um agente cair em tela de login, para e avisa.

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
