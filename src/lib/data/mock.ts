import type { ListSnakesParams, ShopSettings, Snake, SnakeInput, SnakeMedia } from "./types";
import { computeStatus } from "../status";
import { REGIONS } from "./regions";
import { DEFAULT_WA } from "../wa";

const media = (key: string): SnakeMedia[] =>
  [1, 2, 3].map((n) => ({ id: `${key}-${n}`, tipe: "foto" as const, url: `/mock/${key}-${n}.svg`, urutan: n }));

const base = (o: Partial<Snake> & Pick<Snake, "id" | "slug" | "nama" | "morph" | "harga">, key: string): Snake => ({
  het_info: null,
  jenis_kelamin: "belum_diketahui",
  usia_bulan: 8,
  berat_gram: 400,
  tipe_stok: "ready",
  po_estimasi: null,
  asal: "CB",
  garansi_hidup: true,
  status_makan: "Makan rutin, tikus pinkie/fuzzy",
  deskripsi: "",
  status_manual: null,
  sold_at: null,
  dibuat_pada: "2026-11-20T08:00:00Z",
  media: media(key),
  ...o,
});

// Data PALSU buat dev. Gambar = ilustrasi placeholder, bukan foto asli.
let SNAKES: Snake[] = [
  base({ id: "1", slug: "bella-banana", nama: "Bella", morph: "Banana", het_info: "het Clown", jenis_kelamin: "betina", usia_bulan: 10, berat_gram: 520, harga: 3500000, deskripsi: "Betina banana warna kuning cerah dengan blotch putih bersih. Feeding rakus, tenang saat di-handle.", dibuat_pada: "2026-11-28T08:00:00Z" }, "banana"),
  base({ id: "2", slug: "moka-pastel", nama: "Moka", morph: "Pastel", jenis_kelamin: "jantan", usia_bulan: 7, berat_gram: 380, harga: 1200000, deskripsi: "Pastel jantan warna kuning bersih. Cocok untuk pemula, feeding lancar.", dibuat_pada: "2026-11-27T08:00:00Z" }, "pastel"),
  base({ id: "3", slug: "dune-mojave", nama: "Dune", morph: "Mojave", het_info: "pos het Albino", jenis_kelamin: "jantan", usia_bulan: 12, berat_gram: 760, harga: 1800000, deskripsi: "Mojave dengan pola tipis dan warna pasir hangat. Sehat dan jinak.", dibuat_pada: "2026-11-25T08:00:00Z" }, "mojave"),
  base({ id: "4", slug: "milo-piebald", nama: "Milo", morph: "Piebald", jenis_kelamin: "jantan", usia_bulan: 14, berat_gram: 1050, harga: 9500000, deskripsi: "Piebald dengan pola putih-cokelat seimbang. Koleksi untuk breeder.", status_manual: "ditahan", dibuat_pada: "2026-11-24T08:00:00Z" }, "piebald"),
  base({ id: "5", slug: "ember-clown", nama: "Ember", morph: "Clown", jenis_kelamin: "betina", usia_bulan: 9, berat_gram: 450, harga: 6500000, tipe_stok: "po", po_estimasi: "2027-01-15", deskripsi: "Hasil breeding pasangan clown tahun ini. PO, estimasi tersedia pertengahan Januari.", dibuat_pada: "2026-11-23T08:00:00Z" }, "clown"),
  base({ id: "6", slug: "rusty-enchi", nama: "Rusty", morph: "Enchi", jenis_kelamin: "betina", usia_bulan: 18, berat_gram: 1480, harga: 2200000, sold_at: "2026-11-26T08:00:00Z", deskripsi: "Enchi oranye pekat, sudah laku.", dibuat_pada: "2026-11-15T08:00:00Z" }, "enchi"),
  base({ id: "7", slug: "bruno-normal", nama: "Bruno", morph: "Normal", jenis_kelamin: "jantan", usia_bulan: 24, berat_gram: 1700, harga: 650000, asal: "CB", deskripsi: "Normal sehat, tampang klasik. Ular pertama yang bagus.", dibuat_pada: "2026-11-10T08:00:00Z" }, "normal"),
  base({ id: "8", slug: "sunny-albino", nama: "Sunny", morph: "Albino", het_info: "het Pied", jenis_kelamin: "betina", usia_bulan: 11, berat_gram: 640, harga: 2750000, deskripsi: "Albino kuning-putih, mata merah muda. Makan rutin.", dibuat_pada: "2026-11-29T08:00:00Z" }, "albino"),
];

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
