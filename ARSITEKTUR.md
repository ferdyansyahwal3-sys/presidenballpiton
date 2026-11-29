# ARSITEKTUR — Presiden Ball Phyton (PBP)

Nov 29, 2026 · v1 · dikunci (Ferdy: "skip acc, langsung gas")

## Stack (dikunci)
| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js (App Router, TypeScript) | SSR buat SEO katalog, route handler buat API, sama dengan proyek lain Ferdy |
| Styling | Tailwind CSS v4 + token CSS dari logo | Cepat, mobile-first |
| Database | Supabase Postgres | Gratis cukup, SQL migrasi rapi |
| Storage | Supabase Storage (bucket `snakes` publik, `bukti-bayar` privat) | Foto/video ular + bukti transfer |
| Auth admin | Better Auth (email+password, 1 admin) pakai Postgres Supabase | Sesuai arahan; bukan Supabase Auth |
| AI (Fase 4) | Gemini dipanggil dari route server | Key hanya di server |
| Deploy | Vercel — **diurus Ferdy**, bukan agent | |

## Strategi dev: data palsu dulu
Supabase belum dihubungkan. Semua akses data lewat **satu lapisan repository** (`src/lib/data/`):
- `repo.ts` = interface (`listSnakes`, `getSnakeBySlug`, `settings`, ...).
- `mock.ts` = implementasi data palsu (aktif kalau `NEXT_PUBLIC_DATA_MODE` tidak `supabase`).
- `supabase.ts` = implementasi asli (diisi saat Supabase tersambung; skema SQL sudah siap di `supabase/migrations`).
Halaman cuma memanggil `repo`, jadi pindah ke Supabase tidak mengubah UI.

Admin di mode mock: login dibypass lewat `ADMIN_DEV_BYPASS=true` (hanya dev, ditolak saat `NODE_ENV=production`). Form ular dan upload di mode mock disimpan di memori/`localStorage`-free stub dan memberi pesan "mode demo, belum tersimpan permanen".

## Struktur folder
```
src/
  app/
    (toko)/            # web utama: page.tsx, katalog/, ular/[slug]/, ...
    admin/             # masuk/, (panel)/ ular/, ...
    api/auth/[...all]/ # Better Auth
  components/          # ui/, toko/, admin/
  lib/
    data/              # repo.ts, mock.ts, supabase.ts, types.ts
    status.ts          # fungsi tunggal hitung status Ready/Ditahan/PO/Sold
    wa.ts              # builder link wa.me + pesan otomatis
    format.ts          # rupiah, gram, tanggal
    auth.ts, auth-client.ts
  styles/tokens.css
supabase/migrations/   # 0001_schema.sql, 0002_seed_regions.sql
public/brand/          # logo
aset/                  # bahan klien (logo asli, data gen)
```

## Skema data final
Mengikuti PRD v0.7, ditambah catatan implementasi:
- `snakes`: id uuid, slug unik, nama, morph, het_info, jenis_kelamin (`jantan|betina|belum_diketahui`), usia_bulan, berat_gram, harga (integer rupiah), tipe_stok (`ready|po`), po_estimasi (date), asal (`CB|WC`), garansi_hidup bool, status_makan, deskripsi, catatan_internal, sold_at, dibuat_pada.
- `snake_media`: id, snake_id, tipe, url, urutan.
- `orders`, `payments`, `shipping_rates`, `genes`, `pairing_rules`, `ai_cache`, `content`: sesuai PRD (dikerjakan Fase 2–4).
- `regions`: provinsi, pulau (`jawa|luar_jawa`). **Seed 38 provinsi** (migrasi 0002).
- `settings`: key/value tunggal-baris; default `wa = 6282241834495`, `po_dp_persen = 50`, `tahan_jam = 24`, `booking_maks_hari = 35`, `biaya_makan_mingguan = 15000`, `ongkir_mode = provinsi`. Rekening kosong (admin isi).
- Tabel Better Auth (`user`, `session`, `account`, `verification`) digenerate Better Auth CLI.

### Status ular (dihitung, bukan disimpan)
`computeStatus(snake, activeOrders)`:
1. ada order terbayar/dikirim/selesai atau `sold_at` → **Sold**
2. ada booking aktif terkonfirmasi → **Dibooking** (tampil sebagai Ditahan)
3. ada order menunggu bayar < `tahan_jam` → **Ditahan**
4. `tipe_stok = po` → **PO**
5. selain itu **Ready**
Fase 1 belum ada orders, jadi fungsi menerima daftar kosong; kolom `snakes.status_manual` (nullable) dipakai admin buat override sementara.

## Keamanan dasar
- `.env*` di-ignore; hanya `.env.example` yang di-commit.
- Service role Supabase hanya di server. RLS aktif: publik baca `snakes`/`snake_media`/`regions`; tulis hanya lewat server.
- Route admin dicek session Better Auth di layout + tiap route handler.
