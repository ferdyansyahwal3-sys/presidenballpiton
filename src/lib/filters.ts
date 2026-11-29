/** Bucket harga katalog: [min, maks, label]. Dipakai server (hitung angka) dan client (chip). */
export const HARGA = [
  ["", "", "Semua harga"],
  ["", "1000000", "Di bawah 1 jt"],
  ["1000000", "3000000", "1 – 3 jt"],
  ["3000000", "6000000", "3 – 6 jt"],
  ["6000000", "", "Di atas 6 jt"],
] as const;
