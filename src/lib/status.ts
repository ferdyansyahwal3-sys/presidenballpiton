import type { Snake, SnakeStatus } from "./data/types";

/**
 * Fungsi tunggal penentu status. Fase 1 belum ada order, jadi hanya memakai
 * data ular. Fase 2+: terima daftar order aktif sebagai argumen kedua.
 */
export function computeStatus(snake: Snake): SnakeStatus {
  if (snake.sold_at || snake.status_manual === "sold") return "sold";
  if (snake.status_manual === "ditahan") return "ditahan";
  if (snake.tipe_stok === "po") return "po";
  return "ready";
}

export const STATUS_LABEL: Record<SnakeStatus, string> = {
  ready: "Ready",
  ditahan: "Diproses",
  po: "PO",
  sold: "Sold",
};

/** Hanya ular Ready dan PO yang bisa dipesan. */
export function canOrder(status: SnakeStatus) {
  return status === "ready" || status === "po";
}
