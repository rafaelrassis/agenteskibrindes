# Marketing — 2026-12-06

Fonte: `data/snapshot-2026-12-06.json` (baseline). Congelamento de 14 dias: livre (nenhum ajuste de título/URL registrado).

## Diagnóstico

- `visitantes_dia`, `conversao`, `vendas_totais`: `null`. Falta fonte (Search Console + analytics). Problema tratado como tráfego/descoberta; nenhuma ação de conversão (kit, desconto, A/B) proposta.
- `sitemap` e `robots`: `null` (não coletados) — verificar antes de qualquer coisa.
- `pagina_orcamento`: `null`. Não há caminho B2B (orçamento/quantidade mínima) no site.
- Catálogo: 20 produtos, 18 são roupa sem personalização confirmada (`personalizavel: null`). Só 1 produto tem `personalizavel: true` (ímã). O site se vende como brindes personalizados, mas o catálogo é de roupa lisa — título não resolve isso.
- Categorias vazias no ar: `canecas`, `conjuntos`, `imas` (0 produtos). O ímã está em `personalizados`, não em `imas`.
- Slugs com sufixo aleatório em 19/20. Slugs sem sentido: `ffdsfd-mt6dms9t`, `te-mt6dmc5a`, `rafa-mt6eu47r`, `teste-mtdi36jj`.
- Divergência com a regra do agente: "Fio 30.1/26.1" é termo real de busca de quem compra camiseta para estampar; mantido como atributo, mas depois do item.
- "Personalizado" só entra no título onde o snapshot ou o próprio nome confirma. Nas roupas, adicionar só depois que `vendas` confirmar que o item aceita personalização.

## Tabela

Um tipo de mudança por produto neste ciclo: título **ou** slug (slug só com 301). Linhas "manter" não mudam neste ciclo.

| slug | título atual | título novo | palavra-chave alvo | ocasião |
|---|---|---|---|---|
| rafa-mt6eu47r | Imã de geladeira personalizado com tema que você quiser, a partir de R$1,00 a unidade, pedido mínimo 10 unidades | Ímã de Geladeira Personalizado Lembrancinha Aniversário 10 Un | ímã de geladeira personalizado lembrancinha | aniversário / festa infantil |
| camisetas-personalizadas-com-o-tema-que-voce-quiser-muw31kth | Camisetas personalizadas com o tema que você quiser | Camiseta Personalizada com Tema Festa de Aniversário | camiseta personalizada aniversário | aniversário / festa infantil |
| 1-metro-de-dtf-mu08rs7w | 1 Metro de DTF | Transfer DTF Personalizado 1 Metro com Sua Arte | dtf por metro | — (B2B estamparia) |
| camiseta-30-1-basica-mut4jt2l | Camiseta 30.1 Básica | Camiseta Básica Fio 30.1 | camiseta básica fio 30.1 | — |
| camiseta-basica-01 | Camiseta 26.1 Premium 100% Algodão | Camiseta Premium 100% Algodão Fio 26.1 | camiseta 100% algodão fio 26.1 | — |
| camiseta-infantil-26-1-algodao-unissex-mtl047g4 | Camiseta Infantil 26.1 Algodão – Unissex | Camiseta Infantil Unissex Algodão Fio 26.1 | camiseta infantil algodão | volta às aulas |
| calca-de-moletom-mut4j0je | Calça De Moletom | Calça de Moletom | calça de moletom | — |
| ffdsfd-mt6dms9t | Moletom Canguru adulto com Capuz 100% Algodão – Linha Premium | manter título; slug → `moletom-canguru-adulto-capuz-algodao` + 301 | moletom canguru algodão | — |
| te-mt6dmc5a | Moletom Canguru Infantil 100% Algodão | manter título; slug → `moletom-canguru-infantil-algodao` + 301 | moletom canguru infantil | volta às aulas |
| teste-mtdi36jj | Regata Machão | manter título; slug → `regata-machao` + 301 (confirmar antes que não é produto de teste) | regata machão | — |
| camiseta-oversized-100-algodao-mu4gyost | Camiseta Oversized 100% Algodão | manter | camiseta oversized algodão | — |
| camiseta-plus-size-mu238kis | Camiseta Plus Size 100% Algodão | manter | camiseta plus size algodão | — |
| calca-legging-cotton-mu0dv0gu | Calça Legging Cotton | manter | calça legging cotton | — |
| calca-tactel-lisa-mut4jolg | Calça Tactel Lisa | manter | calça tactel | — |
| calca-de-moletom-infantil-mut4jrhf | Calça de Moletom Infantil | manter | calça de moletom infantil | volta às aulas |
| regata-cotton-feminina-mu0bhvh4 | Regata Cotton Feminina | manter | regata cotton feminina | — |
| bermuda-de-moletom-mut4jjkw | Bermuda de Moletom | manter | bermuda de moletom | — |
| short-tactel-mut4iytt | Short Tactel | manter | short tactel | — |
| short-de-elastano-mut4k1c8 | Short de Elastano | manter | short de elastano | — |
| short-de-linho-mut4jn3o | Short de Linho | manter | short de linho | — |

Notas:
- Ímã: preço ("a partir de R$1,00") sai do título; o valor em si é do `vendas`. "10 Un" reflete `minimo_unidades: 10`; `vendas` confirma se a venda é por unidade (mín. 10) ou pacote. Slug `rafa-` fica para o próximo ciclo (após 14 dias), com 301.
- Concorrência real no termo de ímã usa "foto", "lembrancinha", "aniversário", "formatura ABC" ([exemplo](https://melhoraopreco.com.br/ofertas/shopee/6271203), [exemplo](https://melhoraopreco.com.br/ofertas/shopee/8044958)). "Com foto" só entra se `vendas` confirmar que aceita foto.
- Aplicar tudo no mesmo dia e registrar a data em CLAUDE.md (regra 2): congelamento até +14 dias.
- Slugs dependem de o painel (esvendas) permitir editar slug e gravar 301. Sem 301, não trocar.

## Recomendações (por impacto)

1. **Instrumentar tráfego.** Verificar domínio no Google Search Console, enviar `sitemap.xml`, conferir `robots.txt`, ligar analytics (GA4 ou Vercel Web Analytics). Sem isso nenhuma mudança é medível e mídia paga segue bloqueada. Janela: pré-requisito de volta às aulas (jan–fev/2027) e de tudo depois.
2. **Aplicar a tabela acima num único dia** (títulos + 301 dos 3 slugs lixo) e tirar do ar as categorias vazias (`canecas`, `conjuntos`, `imas`) ou mover o ímã para `imas`. Janela: Natal 2026 já não é alcançável por orgânico (reindexação ~14 dias + prazo de produção desconhecido); mira festa infantil (contínua) e volta às aulas.
3. **Desdobrar B2C/B2B** no ímã e na camiseta personalizada: manter os títulos acima para B2C e criar anúncio B2B separado (ex.: "Ímã de Geladeira Personalizado com Logo Brinde Corporativo") ligado a uma página de orçamento (hoje `null`). Depende de `vendas` confirmar logo, mínimo e prazo. Janela: fim de ano corporativo 2026 está perdido para orgânico; mira início de ano corporativo e Dia das Mães/2027 em B2C.

Mídia paga: bloqueada (analytics não mede, títulos não corrigidos, produto `teste-` não verificado).

## Ideias para o próximo ciclo

- Ímã calendário 2027 personalizado (brinde de fim de ano/início de ano) — se `vendas` confirmar produção a tempo.
- Ímã "formatura ABC" (dezembro) e camiseta personalizada para Carnaval 2027 (fevereiro) — janelas fora da lista padrão, avaliar.
- Texto de categoria em `personalizados` focado em lembrancinha de aniversário.
