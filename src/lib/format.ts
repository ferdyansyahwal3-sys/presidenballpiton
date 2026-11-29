export const rupiah = (n: number) =>
  "Rp" + new Intl.NumberFormat("id-ID").format(n);

export const gram = (g: number | null) =>
  g == null ? "-" : `${new Intl.NumberFormat("id-ID").format(g)} g`;

export const usia = (bulan: number | null) => {
  if (bulan == null) return "-";
  if (bulan < 12) return `${bulan} bulan`;
  const t = Math.floor(bulan / 12);
  const s = bulan % 12;
  return s ? `${t} th ${s} bln` : `${t} tahun`;
};

export const JK_LABEL = {
  jantan: "Jantan",
  betina: "Betina",
  belum_diketahui: "Belum diketahui",
} as const;

export const tanggalPanjang = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(new Date(iso));
