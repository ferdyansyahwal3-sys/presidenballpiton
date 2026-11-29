export type Pulau = "jawa" | "luar_jawa";
export interface Region {
  provinsi: string;
  pulau: Pulau;
}

const JAWA = [
  "Banten",
  "DKI Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "DI Yogyakarta",
  "Jawa Timur",
];
const LUAR_JAWA = [
  "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi",
  "Sumatera Selatan", "Kepulauan Bangka Belitung", "Bengkulu", "Lampung",
  "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur",
  "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara",
  "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara",
  "Maluku", "Maluku Utara",
  "Papua", "Papua Barat", "Papua Barat Daya", "Papua Selatan", "Papua Tengah", "Papua Pegunungan",
];

/** Seed 38 provinsi. Sumber tunggal; SQL seed digenerate dari sini (scripts/gen-regions-sql.mjs). */
export const REGIONS: Region[] = [
  ...JAWA.map((provinsi) => ({ provinsi, pulau: "jawa" as const })),
  ...LUAR_JAWA.map((provinsi) => ({ provinsi, pulau: "luar_jawa" as const })),
];
