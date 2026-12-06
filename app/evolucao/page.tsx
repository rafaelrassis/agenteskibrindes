import { prisma } from "@/lib/db";
import { AppShell } from "../components/AppShell";
import { Card } from "../components/ui";
import { EvolutionChart, type MetricPoint } from "../components/EvolutionChart";
import { formatDate } from "@/lib/ui";

export const dynamic = "force-dynamic";

const CHART_COLOR = "#ff80a8";

function pick(data: Record<string, any> | null | undefined, ...path: string[]): number | null {
  let cur: any = data;
  for (const key of path) {
    cur = cur?.[key];
  }
  return typeof cur === "number" ? cur : null;
}

export default async function Evolucao() {
  const snapshots = await prisma.snapshot.findMany({ orderBy: { createdAt: "asc" } });

  const series = snapshots.map((s) => ({
    date: s.date,
    data: s.data as Record<string, any> | null,
  }));

  const metric = (...path: string[]): MetricPoint[] =>
    series.map((s) => ({ date: s.date, value: pick(s.data, ...path) }));

  return (
    <AppShell title="Evolução da loja" subtitle="Kibrindes · histórico dos snapshots do coletor">
      <div className="flex flex-col gap-5">
        {snapshots.length === 0 ? (
          <div className="rounded-card border border-line bg-surface p-6 text-[13px] text-ink-muted">
            Ainda não tem nenhum snapshot salvo. Rode o <code>coletor</code> (painel → Nova ordem) pra
            começar a série histórica — cada rodada vira um ponto aqui.
          </div>
        ) : (
          <>
            <p className="text-xs text-ink-faint">
              {snapshots.length} snapshot{snapshots.length > 1 ? "s" : ""} registrado
              {snapshots.length > 1 ? "s" : ""} · do mais antigo (
              {formatDate(snapshots[0].createdAt)}) ao mais recente (
              {formatDate(snapshots.at(-1)!.createdAt)}).
            </p>

            <section className="flex flex-wrap gap-3">
              <EvolutionChart label="Visitantes/dia" points={metric("loja", "visitantes_dia")} color={CHART_COLOR} />
              <EvolutionChart label="Vendas totais" points={metric("loja", "vendas_totais")} color={CHART_COLOR} />
              <EvolutionChart
                label="Conversão"
                points={metric("loja", "conversao")}
                color={CHART_COLOR}
                unit="%"
              />
              <EvolutionChart
                label="Produtos no site"
                points={metric("loja", "produtos_total")}
                color={CHART_COLOR}
              />
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}
