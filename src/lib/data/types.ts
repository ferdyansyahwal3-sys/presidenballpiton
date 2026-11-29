export type JenisKelamin = "jantan" | "betina" | "belum_diketahui";
export type TipeStok = "ready" | "po";
export type Asal = "CB" | "WC";
/** Status turunan (dihitung, tidak disimpan). */
export type SnakeStatus = "ready" | "ditahan" | "po" | "sold";

export interface SnakeMedia {
  id: string;
  tipe: "foto" | "video";
  url: string;
  urutan: number;
}

export interface Snake {
  id: string;
  slug: string;
  nama: string;
  morph: string;
  het_info: string | null;
  jenis_kelamin: JenisKelamin;
  usia_bulan: number | null;
  berat_gram: number | null;
  harga: number; // rupiah
  tipe_stok: TipeStok;
  po_estimasi: string | null; // ISO date
  asal: Asal;
  garansi_hidup: boolean;
  status_makan: string | null;
  deskripsi: string;
  catatan_internal?: string | null;
  /** Override manual admin sebelum fitur order ada (Fase 1). */
  status_manual: "ditahan" | "sold" | null;
  sold_at: string | null;
  dibuat_pada: string;
  media: SnakeMedia[];
}

export type SnakeInput = Omit<Snake, "id" | "dibuat_pada" | "media"> & {
  media?: SnakeMedia[];
};

export interface ShopSettings {
  wa: string; // format 62...
  nama_toko: string;
}

export interface ListSnakesParams {
  q?: string;
  status?: SnakeStatus;
  jenis_kelamin?: JenisKelamin;
  morph?: string;
  harga_min?: number;
  harga_max?: number;
  sort?: "terbaru" | "termurah" | "termahal";
}
