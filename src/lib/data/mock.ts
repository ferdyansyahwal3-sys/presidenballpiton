import type { ListSnakesParams, ShopSettings, Snake, SnakeInput, SnakeMedia } from "./types";
import { computeStatus } from "../status";
import { REGIONS } from "./regions";
import { DEFAULT_WA } from "../wa";

import { MOCK_ROWS } from "./mock-rows";

type Row = (typeof MOCK_ROWS)[number] & { status_manual?: "ditahan" | "sold"; tipe_stok?: "po"; po_estimasi?: string; sold_at?: string };

const toSnake = (r: Row): Snake => ({
  id: r.id, slug: r.slug, nama: r.nama, morph: r.morph, het_info: r.het_info,
  jenis_kelamin: r.jenis_kelamin, usia_bulan: r.usia_bulan, berat_gram: r.berat_gram, harga: r.harga,
  tipe_stok: r.tipe_stok ?? "ready", po_estimasi: r.po_estimasi ?? null,
  asal: "CB", garansi_hidup: true, status_makan: "Makan rutin",
  deskripsi: r.deskripsi, status_manual: r.status_manual ?? null, sold_at: r.sold_at ?? null,
  dibuat_pada: r.dibuat,
  media: r.fotos.map((f, i) => ({ id: `${r.id}-${i}`, tipe: "foto" as const, url: `/mock/foto/${f}.jpg`, urutan: i })),
});

let SNAKES: Snake[] = (MOCK_ROWS as unknown as Row[]).map(toSnake);

let SETTINGS: ShopSettings = { wa: DEFAULT_WA, nama_toko: "Presiden Ball Phyton" };

const apply = (list: Snake[], p: ListSnakesParams = {}) => {
  let r = list.filter((s) => {
    if (p.q) {
      const q = p.q.toLowerCase();
      if (!`${s.nama} ${s.morph} ${s.het_info ?? ""}`.toLowerCase().includes(q)) return false;
    }
    if (p.status && computeStatus(s) !== p.status) return false;
    if (p.jenis_kelamin && s.jenis_kelamin !== p.jenis_kelamin) return false;
    if (p.morph && s.morph !== p.morph) return false;
    if (p.harga_min != null && s.harga < p.harga_min) return false;
    if (p.harga_max != null && s.harga > p.harga_max) return false;
    return true;
  });
  const sort = p.sort ?? "terbaru";
  r = [...r].sort((a, b) =>
    sort === "termurah" ? a.harga - b.harga : sort === "termahal" ? b.harga - a.harga : b.dibuat_pada.localeCompare(a.dibuat_pada),
  );
  return r;
};

export const mockRepo = {
  async listSnakes(p?: ListSnakesParams) { return apply(SNAKES, p); },
  async getSnake(slug: string) { return SNAKES.find((s) => s.slug === slug) ?? null; },
  async getSnakeById(id: string) { return SNAKES.find((s) => s.id === id) ?? null; },
  async listMorphs() { return [...new Set(SNAKES.map((s) => s.morph))].sort(); },
  async saveSnake(input: SnakeInput, id?: string) {
    if (id) {
      SNAKES = SNAKES.map((s) => (s.id === id ? { ...s, ...input, media: input.media ?? s.media } : s));
      return SNAKES.find((s) => s.id === id)!;
    }
    const s: Snake = { ...input, id: String(Date.now()), dibuat_pada: new Date().toISOString(), media: input.media ?? [] };
    SNAKES = [s, ...SNAKES];
    return s;
  },
  async deleteSnake(id: string) { SNAKES = SNAKES.filter((s) => s.id !== id); },
  async getSettings() { return SETTINGS; },
  async saveSettings(s: Partial<ShopSettings>) { SETTINGS = { ...SETTINGS, ...s }; return SETTINGS; },
  async listRegions() { return REGIONS; },
};
