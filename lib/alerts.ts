import { prisma } from "./db";

export type AlertItem = {
  id: string;
  severity: "critical" | "warning";
  title: string;
  detail: string;
};

const WORKER_OFFLINE_THRESHOLD_MS = 10 * 60 * 1000;

export async function getAlerts() {
  const [failedOrders, latestSnapshot, workerHeartbeat] = await Promise.all([
    prisma.order.findMany({ where: { status: "failed" }, orderBy: { createdAt: "desc" }, take: 20 }),
    prisma.snapshot.findFirst({ orderBy: { createdAt: "desc" } }),
    prisma.workerHeartbeat.findUnique({ where: { target: "local" } }),
  ]);

  const data = latestSnapshot?.data as Record<string, any> | undefined;
  const items: AlertItem[] = [];

  const produtos: any[] = Array.isArray(data?.produtos) ? data.produtos : [];
  const suspeitos = produtos.filter((p) => p?.nome_suspeito === true);
  if (suspeitos.length > 0) {
    items.push({
      id: "produtos-suspeitos",
      severity: "warning",
      title: `${suspeitos.length} produto(s) com nome de teste no site`,
      detail: suspeitos
        .map((p) => p?.nome)
        .filter(Boolean)
        .join(", "),
    });
  }

  const semEstoque = produtos.filter((p) => p?.estoque === 0);
  if (semEstoque.length > 0) {
    items.push({
      id: "estoque-zero",
      severity: "warning",
      title: `${semEstoque.length} produto(s) sem estoque`,
      detail: semEstoque
        .map((p) => p?.nome)
        .filter(Boolean)
        .join(", "),
    });
  }

  const workerOffline =
    !workerHeartbeat || Date.now() - workerHeartbeat.lastSeenAt.getTime() > WORKER_OFFLINE_THRESHOLD_MS;
  if (workerOffline) {
    items.push({
      id: "worker-offline",
      severity: "warning",
      title: "Worker local offline",
      detail: workerHeartbeat
        ? `Último sinal há mais de ${Math.round(
            (Date.now() - workerHeartbeat.lastSeenAt.getTime()) / 60000
          )} min. Ordens locais param de processar.`
        : "Nunca recebeu um heartbeat. Ordens locais não vão ser processadas.",
    });
  }

  return { items, failedOrders, outrosFalhados: failedOrders, semEstoque };
}
