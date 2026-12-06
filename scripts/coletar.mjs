#!/usr/bin/env node
// Coletor da Kibrindes. Puxa /api/snapshot da loja (repo kibrindesvendas) e
// grava data/snapshot-YYYY-MM-DD.json.
//
// Determinístico de propósito: nenhuma IA no caminho. A loja é nossa, o banco
// tem o número certo — raspar o HTML público era pegar dado de segunda mão e
// deixar estoque, custo e conversão como null pra sempre.
//
//   node scripts/coletar.mjs            grava o snapshot do dia
//   node scripts/coletar.mjs --diff     grava e imprime o diff vs. o anterior
//
// Envs (lidas de process.env, depois .env na raiz, depois worker/.env):
//   SNAPSHOT_URL    ex: https://www.leokibrindes.com.br/api/snapshot
//   SNAPSHOT_TOKEN  mesmo valor da env SNAPSHOT_TOKEN na Vercel da loja

import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR_DADOS = join(RAIZ, "data");

function lerEnv(caminho, env) {
  if (!existsSync(caminho)) return;
  for (const linha of readFileSync(caminho, "utf8").split("\n")) {
    const t = linha.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const chave = t.slice(0, eq).trim();
    let valor = t.slice(eq + 1).trim();
    if ((valor.startsWith('"') && valor.endsWith('"')) || (valor.startsWith("'") && valor.endsWith("'"))) {
      valor = valor.slice(1, -1);
    }
    if (!(chave in env)) env[chave] = valor;
  }
}

const env = { ...process.env };
lerEnv(join(RAIZ, ".env"), env);
lerEnv(join(RAIZ, "worker", ".env"), env);

const URL_SNAPSHOT = env.SNAPSHOT_URL ?? "";
const TOKEN = env.SNAPSHOT_TOKEN ?? "";

if (!URL_SNAPSHOT || !TOKEN) {
  console.error(
    "Faltam SNAPSHOT_URL e/ou SNAPSHOT_TOKEN. Veja .env.example — e NÃO raspe o site como alternativa: sem o endpoint, a coleta falha e pronto."
  );
  process.exit(1);
}

const resposta = await fetch(URL_SNAPSHOT, {
  headers: { authorization: `Bearer ${TOKEN}` },
}).catch((e) => {
  console.error(`Falha de rede ao chamar ${URL_SNAPSHOT}: ${e.message}`);
  process.exit(1);
});

if (!resposta.ok) {
  const corpo = await resposta.text().catch(() => "");
  console.error(
    `${URL_SNAPSHOT} respondeu ${resposta.status}. ${
      resposta.status === 401 ? "Token errado ou SNAPSHOT_TOKEN não configurado na Vercel da loja." : corpo.slice(0, 300)
    }`
  );
  process.exit(1);
}

const snapshot = await resposta.json();
if (!snapshot?.data || !Array.isArray(snapshot.produtos)) {
  console.error("Resposta sem o formato esperado (faltou `data` ou `produtos`). Nada foi gravado.");
  process.exit(1);
}

// Nome do arquivo sai da data que a loja mandou (já em America/Sao_Paulo), não
// do relógio desta máquina — a máquina pode estar em UTC ou em outro fuso.
const destino = join(DIR_DADOS, `snapshot-${snapshot.data}.json`);
if (!existsSync(DIR_DADOS)) mkdirSync(DIR_DADOS, { recursive: true });
writeFileSync(destino, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Gravado ${destino.replace(`${RAIZ}/`, "")}`);

const anteriores = readdirSync(DIR_DADOS)
  .filter((f) => /^snapshot-\d{4}-\d{2}-\d{2}\.json$/.test(f) && f !== `snapshot-${snapshot.data}.json`)
  .sort();
const anteriorNome = anteriores.at(-1);

const l = snapshot.loja;
console.log(
  [
    `produtos ${l.produtos_total} (${l.produtos_ativos} ativos) | categorias ${l.categorias_total}`,
    `janela ${snapshot.janela_dias}d: ${l.pedidos} pedidos, ${l.unidades} un, R$ ${l.faturamento}`,
    `ticket ${l.ticket_medio ?? "null"} | devolução ${l.taxa_devolucao_pct ?? "null"}%`,
    `visitantes/dia ${l.visitantes_dia ?? "null"} | conversão ${l.conversao_pct ?? "null"}%${
      snapshot.funil_ativo ? "" : " (funil DESLIGADO em Configurações)"
    }`,
  ].join("\n")
);

if (!anteriorNome) {
  console.log("\nSem snapshot anterior: este é o baseline da loja.");
  process.exit(0);
}

if (process.argv.includes("--diff")) {
  const anterior = JSON.parse(readFileSync(join(DIR_DADOS, anteriorNome), "utf8"));
  console.log(`\nDiff vs. ${anteriorNome}:`);
  for (const campo of ["produtos_total", "produtos_ativos", "pedidos", "unidades", "faturamento", "visitantes_dia"]) {
    const de = anterior.loja?.[campo] ?? null;
    const para = l[campo] ?? null;
    if (de !== para) console.log(`  loja.${campo}: ${de} -> ${para}`);
  }
  const antes = new Map((anterior.produtos ?? []).map((p) => [p.id ?? p.slug ?? p.nome, p]));
  for (const p of snapshot.produtos) {
    const a = antes.get(p.id);
    if (!a) {
      console.log(`  + ${p.nome} (novo)`);
      continue;
    }
    if (a.preco !== p.preco) console.log(`  ${p.nome}: preço ${a.preco} -> ${p.preco}`);
    if ((a.estoque ?? null) !== (p.estoque ?? null)) console.log(`  ${p.nome}: estoque ${a.estoque ?? "null"} -> ${p.estoque ?? "null"}`);
    if ((a.ativo ?? null) !== p.ativo) console.log(`  ${p.nome}: ativo ${a.ativo} -> ${p.ativo}`);
  }
  for (const [id, a] of antes) {
    if (!snapshot.produtos.some((p) => p.id === id)) console.log(`  - ${a.nome} (saiu do catálogo)`);
  }
}
