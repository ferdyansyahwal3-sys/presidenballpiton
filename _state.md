# Jual Beli Ular (webapp klien) — _state

**Tahap:** PRD v0.7 di-ACC Ferdy 2026-11-29. STATUS: mulai Fase 0 (fondasi) + Fase 1 (katalog) di sesi tim baru.. Fokus fase ini: web utama; admin setelahnya.
**Tanggal mulai:** 2026-11-28
**Agent:** w-web (sesi tim sendiri)

## Keputusan
- Jenis: web app / SaaS-ish, buat KLIEN Ferdy (bukan produk sendiri) — jual beli ular.
- Target: minggu ini progres ~50%, fitur detail didiskusiin bertahap.
- Desain: ngikutin logo klien (logo belum diterima → taruh di `aset/`).
- Brand: Presiden Ball Phyton (PBP). Logo di aset/logo-pbp.webp. Warna: cokelat tua + krem, 1-2 aksen menyatu, aesthetic & clean.
- Struktur: web utama (Beranda, Katalog, Kalkulator Gen, Tata Cara Merawat) + panel admin.
- Sold tetap tampil, abu-abu. Ongkir = berat dibulatkan ke atas (kg) x tarif daerah (admin).
- Booking: DP min 30% kelipatan 10% (atur admin), biaya makan 15rb/minggu dibayar akhir, maks 1 bulan, link tagihan khusus di admin.
- PRD sekarang v0.2.

## Belum jelas / nunggu Ferdy
- Model transaksi: marketplace banyak penjual, atau toko satu penjual?
- Pembayaran online atau chat WhatsApp?
- Aturan hukum satwa (izin/CITES, jenis dilindungi) — perlu dicek b-legal

## File penting
- `PRD.md` (draft v0.1)
- `aset/` (logo)

## Waktu & token
| Tahap | Estimasi | Aktual |
|---|---|---|
| PRD | ~10 mnt · ~40rb token (tebakan) | ~ |

## Keputusan 2026-11-28 (putaran 2)
- Pembayaran: transfer manual (kayak privat renang), admin atur rekening + acc pembayaran. Tanpa gateway.
- Pembeli tanpa akun: isi nama, alamat, HP, email di halaman order.
- Booking: DP 30-90% kelipatan 10; biaya makan 15rb/minggu dibulatkan ke atas; maks 1 bulan; lewat = DP dikembalikan.
- Video + foto per ular. Cek ongkir langsung, lacak order via link, testimoni, FAQ, notif via link WA: semua ya.
- Kalkulator gen: data tertanam backend; Ferdy kumpulin data via AI lain (PDF) pakai PROMPT-data-gen.md.
- Admin: 1 akun; satu halaman Transaksi + sub (Pembelian/Menunggu/PO/Booking); halaman data penjualan bulanan lengkap + diagram.
- Legal check: dilewati (project teman).
- Urutan kerja: web utama dulu, admin kemudian.
- Ferdy minta PRD selevel PRD KelolaKelas + urutan pengerjaan -> PRD v0.4. Ongkir per provinsi setuju. Tagline: belum ada.

## Keputusan 2026-11-28 (putaran 3) -> PRD v0.5
- Tahan ular 24 jam; DP dari harga ular saja; booking maks 5 minggu (35 hari); PO bayar DP (default 50%).
- Ongkir: seed semua provinsi + penanda Jawa/Luar Jawa; admin atur tarif & pilih mode tampil (provinsi / kelompok pulau).
- Nama web ikut logo: Presiden Ball Phyton. Domain nanti setelah deploy.
- **KEEP:** belum ada pengerjaan setelah revisi PRD. Nunggu Ferdy.
- 2026-11-28: tambah fitur Analisis AI ular di admin (pola useNewsAI Journalyze: klik tombol baru kirim ke Gemini, cache per morph, key server-only). Masuk Fase 4. Tetap KEEP.

## 2026-11-29 — ACC + mulai
- Ferdy acc PRD, 'langsung gas' Fase 0 dan 1 di chat baru.
- Ongkir tarif, rekening: diisi admin. WA toko +62 822-4183-4495 (6282241834495).
- Repo: push GitHub dulu, deploy/domain urusan Ferdy. API key Gemini Ferdy yang isi.
- Data gen: aset/data/ball-python-genes.json (78 gen). Kurang lengkap -> agent cari sendiri, masuk Fase 4.

## 2026-11-29 — Fase 0 jalan
- Putaran tanya 1 dijawab: repo = https://github.com/ferdyansyahwal3-sys/presidenballpiton.git (push setelah commit rapi); Supabase **belum** dihubungkan, dikerjain nanti bareng Ferdy → UI pakai data palsu (lapisan repository mock); arsitektur **skip acc**.
- Stack dikunci: Next.js (App Router, TS) + Tailwind v4 + Supabase (DB+Storage) + Better Auth. Detail di `ARSITEKTUR.md`.
- Warna asli logo: krem `#FFF1DD`, cokelat tua `#321801`.
- Deploy/domain = urusan Ferdy. Gemini key & rekening & tarif ongkir = Ferdy/admin.
- Tahap: Fase 0 setup proyek → Fase 1 (admin minimal + Beranda/Katalog/Detail). Gate berikut: acc desain halaman utama.

## Waktu & token (lanjutan)
| Fase 0+1 | est ~2-3 jam · ~400rb token (tebakan) · kuota saat mulai: 5 jam 9% / mingguan 42% | ~ |

## 2026-11-29 — Fase 0 selesai, Fase 1 tahap preview desain (MENUNGGU ACC DESAIN)
- Fase 0 beres: ARSITEKTUR.md, Next.js 16 + Tailwind v4 + Better Auth/pg/supabase-js terpasang, tema dari logo (krem #FFF1DD, cokelat #321801, aksen 1 karamel #A8651F, aksen 2 zaitun #5F6232), font Bricolage Grotesque + DM Sans, lapisan `src/lib/data` (repo → mock), `computeStatus`, `waLinkForSnake`, SQL `supabase/migrations/0001_schema.sql` + `0002_seed_regions.sql` (38 provinsi + penanda Jawa/Luar Jawa), `.env.example` (GEMINI_API_KEY kosong).
- Preview jalan: Beranda `/`, Katalog `/katalog` (filter/cari/sort via URL), Detail `/ular/[slug]` (Order/Booking nonaktif, Diskusi WA aktif, Sold grayscale tetap tampil). Gambar = ilustrasi placeholder, data = 8 ular palsu.
- Commit 291a1a7, sudah push ke https://github.com/ferdyansyahwal3-sys/presidenballpiton.git (branch main). Tidak deploy.
- Dev server: `preview_start pbp-dev` (port 3200, entri di Skill Coding/.claude/launch.json).
- **Catatan Next 16:** `cacheComponents` dimatikan (sengaja, biar halaman dinamis tanpa ribet Suspense); `params`/`searchParams` itu Promise.
- Sisa Fase 1 setelah acc desain: admin minimal (login Better Auth, form ular + upload), animasi polish, tes. Admin di mode mock pakai `ADMIN_DEV_BYPASS`; login asli + upload nyata butuh Supabase tersambung.
- Belum ada di Beranda (sengaja, masuk Fase 4): testimoni, galeri terkirim, FAQ ringkas. Tagline belum ada → pakai headline deskriptif sementara.

| Fase 0 + preview desain Fase 1 | est ~2-3 jam · ~400rb token | aktual ~±1 jam, ~250rb token (perkiraan) |

## 2026-11-29 — Revisi desain v2 (Ferdy: "jelek, ai slop, filter numpuk, responsif, data banyak + foto asli")
- Desain dirombak: headline italic tebal ala logo (Archivo), katalog photo-first tanpa kotak kartu, marquee morph, "Cara order" bernomor besar (bukan kartu ikon), footer cokelat. Hero Beranda interaktif (klik thumbnail ganti ular).
- Filter katalog dirapikan: cari + sort + chip status (satu baris); jenis kelamin/harga/morph di sidebar (laptop) atau bottom-sheet "Filter" (HP/tablet). Langsung terapan lewat URL, tanpa tombol Terapkan.
- Detail: galeri dengan panah, thumbnail, zoom/lightbox, keyboard ←/→; HP punya bar bawah (harga + Booking + WA); laptop panel kanan sticky.
- Data mock 18 ular (3 Sold, 1 Diproses, 2 PO). Foto = Wikimedia Commons (22 foto, lisensi CC BY-SA/CC0/CC BY, kredit di `public/mock/foto/CREDITS.json`). **Hanya untuk mock**; ganti dengan foto asli lewat upload admin. Kalau suatu saat dipakai tayang, wajib kredit CC BY-SA.
- Dites di lebar HP 375, tablet 768, laptop 1280.
| Revisi desain v2 | est ~1 jam | ~±40 mnt, ~150rb token |

## 2026-11-29 — Desain v3 (Ferdy tolak v2: "jelek, kaya AI"; kasih 5 referensi toko)
- Referensi: Atlete Trend/SoleX (sneaker), TechNova (iPhone), Hollis (body care), Trendora (hoodie hijau). Ciri yang dipakai: font sans bersih (Plus Jakarta Sans, bukan miring tebal), kartu putih + tile foto di latar lembut, hero banner gelap + kartu mengambang, baris kepercayaan 4 ikon, filter putih dengan angka per opsi, status sebagai chip kecil, ular Sold greyed, footer gelap.
- Palet: dasar logo (krem #FFF1DD → latar #F5EEE1, cokelat #2C1603 untuk teks/tombol) + aksen 1 hijau zaitun #3F6B3A (Ready, band sage #E3EAD6) + aksen 2 oranye #E5772F (kartu hero, badge booking, dot aktif). Logo dibuat transparan (ink + krem) di public/brand.
- Beranda baru: hero banner interaktif, trust row, "Cari berdasarkan morph" (foto), Ready terbaru, banner booking DP 30%, Cara order band hijau. Katalog ala Hollis (breadcrumb, cari + sort, chip status ber-angka, sidebar filter ber-angka, bottom-sheet di HP). Detail: tile galeri putih + kartu info.
- Catatan teknis: HARGA dipindah ke src/lib/filters.ts (konstanta dari file "use client" tidak bisa dipakai server component). Kalau CSS terlihat basi, hapus .next dan restart dev server.
