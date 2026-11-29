# PRD — Presiden Ball Phyton (PBP) Webapp

Nov 28, 2026 · v0.7 (acc Ferdy 2026-11-29, mulai Fase 0–1) · @ferdy

## Ringkasan

Web app toko online untuk **Presiden Ball Phyton (PBP)**, usaha jual beli ball python milik klien Ferdy. Pembeli melihat katalog, memesan atau booking, lalu transfer manual. Admin (satu akun) mengatur seluruh isi web dari panel sendiri. Nama web mengikuti logo: **Presiden Ball Phyton** (ejaan "Phyton" sesuai logo klien). Domain menyusul setelah deploy. Logo ada di `aset/logo-pbp.webp`.

- **Tujuan bisnis:** semua listing, order, booking, dan tagihan klien berpindah dari chat ke satu tempat yang rapi, dengan tampilan yang membuat PBP terlihat profesional.
- **Pengguna:** pembeli (tanpa akun), admin (satu akun, klien), Ferdy sebagai pembuat.
- **Stack (usulan, dikunci di tahap Arsitektur):** Next.js + Supabase (database, storage foto/video, login admin) + Tailwind, deploy di Vercel. Sama dengan proyek lain Ferdy, jadi pola dan aset bisa dipakai ulang.
- **Target minggu ini (sampai ±4 Des 2026):** ±50% = **web utama jalan**. Admin dibangun setelahnya, kecuali bagian minimal yang dibutuhkan untuk mengisi katalog.

## Masalah dan prinsip produk

Klien menjual lewat chat dan medsos. Foto, harga, status stok, booking, dan tagihan tersebar, sehingga sering ada pertanyaan "masih ready?", salah hitung ongkir, dan lupa menagih sisa pembayaran. Lima prinsip:

1. **Satu ular, satu halaman.** Semua yang pembeli butuh (harga, status, berat, usia, foto, video) ada di satu tempat. Pertanyaan berulang di WA berkurang.
2. **Pembeli tidak perlu akun.** Isi nama, alamat, HP, email di halaman order, lalu lacak lewat link unik.
3. **Admin nyaris tidak menghitung.** Ongkir, DP, biaya makan, dan jatuh tempo booking dihitung sistem. Admin tinggal acc pembayaran.
4. **Status dihitung, bukan ditebak.** Ready/Booking/Sold/PO diturunkan dari data transaksi, jadi tidak ada ular "ready" yang sebenarnya sudah dibooking (pelajaran status slot di KelolaKelas).
5. **Aesthetic dan clean, mobile-first.** Pembeli hampir semua membuka dari HP.

## Peta halaman

Total **19 halaman** dalam 2 kelompok. Fokus fase ini adalah kelompok A.

| Kelompok | Jumlah | Perlu login | Alamat dasar |
| --- | --- | --- | --- |
| A. Web utama (toko) | 10 | Tidak | `/` |
| B. Admin | 9 | Ya (1 admin) | `/admin` |

## Isi tiap halaman

### A. Web utama (10 halaman)

| No | Halaman | Isi |
| --- | --- | --- |
| 1 | Beranda `/` | Hero logo + tagline, ular ready terbaru, cara order & booking 3 langkah, ringkasan keunggulan (CB, garansi hidup, makan rutin), testimoni dan galeri "sudah terkirim", FAQ ringkas, tombol WA |
| 2 | Katalog `/katalog` | Kartu ular (foto, nama, morph, harga, status). Filter status, jenis kelamin, morph, rentang harga. Cari dan sort (terbaru, harga). Ular **Sold tetap tampil**, foto grayscale, label SOLD, tombol order/booking nonaktif (WA tetap aktif) |
| 3 | Detail ular `/ular/[slug]` | Galeri foto dan video, nama, harga, status (Ready/Sold/PO/Dibooking), jenis kelamin, usia, berat, deskripsi. Badge: morph + het/pos het, CB/WC, garansi hidup, status makan. Cek ongkir (pilih provinsi atau kelompok pulau sesuai mode yang dipilih admin, tampil estimasi). Tiga tombol: **Diskusi WA**, **Order**, **Booking**. Pesan WA otomatis berisi nama dan link ular |
| 4 | Kalkulator gen `/kalkulator-gen` | Pilih morph induk jantan dan betina, tampil kemungkinan anak beserta persentase. Data kawin sudah tertanam di backend, user tidak mengisi manual. Ada catatan "perkiraan peluang" dan penanda gen berisiko (mis. lethal) |
| 5 | Tata cara merawat `/perawatan` | Artikel edukasi: kandang, suhu dan kelembapan, pakan, ganti kulit, tanda sakit. Diedit admin |
| 6 | FAQ `/faq` | Garansi, pengiriman, pembayaran, aturan booking, refund DP. Diedit admin |
| 7 | Order `/order/[slug]` | Ringkasan ular, form nama, alamat, no HP, email, pilih provinsi atau kelompok pulau (ongkir otomatis), ringkasan total, instruksi transfer ke rekening yang diatur admin, upload bukti bayar. Selesai: dapat kode pesanan dan link lacak |
| 8 | Booking `/booking/[slug]` | Pilih persentase DP (30–90%, kelipatan 10), lihat hitungan DP dan estimasi biaya makan, aturan (maks 5 minggu, DP kembali bila lewat), isi data pembeli, transfer DP dan upload bukti. Selesai: kode booking dan link lacak |
| 9 | Lacak pesanan `/pesanan/[kode]` | Status order atau booking, riwayat (dibuat, bukti masuk, dikonfirmasi, dikirim), sisa tagihan, hitung mundur masa booking. Tanpa login, lewat kode unik |
| 10 | Tagihan booking `/tagihan/[token]` | Link khusus dari admin: sisa pelunasan + biaya makan, rincian minggu, instruksi transfer, upload bukti pelunasan |

### B. Admin (9 halaman)

| No | Halaman | Isi |
| --- | --- | --- |
| 11 | Masuk `/admin/masuk` | Login satu admin (email + password), lupa password |
| 12 | Dashboard `/admin` | Angka utama (ular ready, booking aktif, pembayaran menunggu konfirmasi, omzet bulan ini), booking yang hampir jatuh tempo, aksi cepat |
| 13 | Katalog ular `/admin/ular` | Daftar ular, cari, filter, ubah status cepat, tandai sold |
| 14 | Form ular `/admin/ular/[id]` | Tambah/edit: nama, slug, morph + het/pos het, jenis kelamin, usia, berat (gram), harga, status, CB/WC, garansi, deskripsi, **upload foto dan video**, catatan internal (asal, induk, riwayat makan, kesehatan), tombol **Analisis AI** (lihat aturan bisnis) |
| 15 | Transaksi `/admin/transaksi` | **Satu halaman, sub-halaman:** Pembelian · Menunggu (konfirmasi pembayaran) · PO · Booking. Filter, cari, acc pembayaran sekali klik |
| 16 | Detail transaksi `/admin/transaksi/[id]` | Data pembeli, bukti bayar, riwayat status, ubah status (dikirim, selesai, batal), no resi, tombol WA siap kirim. Untuk booking: hitung biaya makan, buat dan salin **link tagihan khusus**, tombol batalkan dan kembalikan DP |
| 17 | Pengaturan toko `/admin/pengaturan` | No rekening dan nama bank, nomor WA, **ongkir: mode tampilan (per provinsi atau Jawa/Luar Jawa) + edit tarif**, opsi DP, biaya makan per minggu, durasi maksimal booking, durasi tahan ular saat menunggu bayar |
| 18 | Konten dan data gen `/admin/konten` | Edit tata cara merawat, FAQ, testimoni dan galeri terkirim, beranda; kelola dataset gen untuk kalkulator (tambah/edit morph dan aturan kawin) |
| 19 | Data penjualan `/admin/laporan` | Laporan bulanan ala perusahaan: omzet, jumlah terjual, rata-rata harga, per morph, per provinsi, order vs booking vs PO, konversi booking, tren bulanan; diagram batang/garis/donat, pilih periode, ekspor CSV/PDF |

## Aturan bisnis

### Status ular (dihitung dari transaksi)
| Status | Arti | Tampil di katalog |
| --- | --- | --- |
| Ready | Bisa dibeli atau dibooking | Normal |
| Ditahan | Ada order/booking menunggu pembayaran, dikunci sementara | Label "Diproses", tombol nonaktif |
| PO | Belum ada fisik, dipesan dulu, estimasi tersedia | Label PO + estimasi |
| Sold | Sudah laku | Tetap tampil, foto grayscale |

Satu ular adalah satu barang unik (stok 1), jadi pemesan pertama mengunci ular selama batas waktu bayar. Lewat batas tanpa bukti bayar, ular kembali Ready.

### Ongkir
`ongkir = berat ular dalam kg (dibulatkan ke atas) × tarif wilayah`. Berat disimpan dalam gram. Contoh: 1.250 g → 2 kg → 2 × tarif wilayah. Minimal 1 kg.

Dua mode, **admin memilih mode mana yang tampil di web utama**:
- **Per provinsi:** pembeli memilih provinsi, tarif per provinsi.
- **Kelompok pulau:** pembeli memilih Pulau Jawa atau Luar Pulau Jawa, tarif per kelompok.

Daftar seluruh provinsi Indonesia dan penandaan Jawa/Luar Jawa **sudah ditanam di database** (seed), admin tidak mengetik ulang. Yang diisi admin hanya angka tarif (per provinsi dan per kelompok) dan mode tampilan. Tarif bisa diubah kapan saja dan hanya berlaku untuk order baru; order lama menyimpan ongkir saat dibuat.

### Order
Menunggu pembayaran → Bukti masuk (menunggu konfirmasi) → Dibayar → Dikirim → Selesai. Cabang: Batal/Kedaluwarsa. Pembayaran transfer manual dan dikonfirmasi admin, tanpa payment gateway.

### Booking
1. Pembeli memilih DP 30–90% (kelipatan 10) dari harga ular, lalu transfer dan upload bukti. Admin acc, ular berstatus Dibooking.
2. Selama booking ada **biaya makan Rp15.000 per minggu**, **dibulatkan ke atas** (10 hari = 2 minggu), dibayar di akhir bersama pelunasan. Nominal bisa diatur admin.
3. Maksimal **5 minggu (35 hari)**, bisa diatur admin. Lewat batas tanpa pelunasan: booking kedaluwarsa, **DP dikembalikan**, ular kembali Ready. Aturan ini tertulis di halaman booking dan FAQ.
4. Saat pembeli siap melunasi, admin membuat **link tagihan khusus** (sisa harga + ongkir + biaya makan) dan mengirimnya lewat WA.

Pembeli dapat pengingat (tombol WA siap kirim di admin) sebelum batas booking habis (H-3). Dengan batas 5 minggu, biaya makan maksimal 5 × Rp15.000 = Rp75.000.

### Analisis AI ular (admin)
Meniru pola analisis berita Journalyze (`useNewsAI` + `/api/ai-proxy`): owner mengisi dulu, AI baru dipanggil saat tombol diklik.

1. Di form ular, owner mengisi **nama/morph ular** (dan opsional jenis kelamin, usia, berat, asal), lalu klik **Analisis AI**. Tanpa klik, tidak ada panggilan ke AI.
2. Server mengirim data itu ke **Gemini** memakai prompt tetap. Hasil: **penjelasan singkat** ular (ciri visual morph, sifat/gen, catatan perawatan singkat, nilai/kelangkaan) dalam bahasa Indonesia dan nada toko.
3. Hasil masuk ke kolom deskripsi sebagai **draft**; owner boleh mengedit sebelum disimpan. Tombol "Buat ulang" tersedia.
4. **Cache** per kombinasi morph (hash), seperti `newsHash`: morph yang sama tidak memanggil AI dua kali, dan tombol punya batas pemakaian per hari supaya kuota Gemini tidak jebol.
5. **API key Gemini hanya di server** (variabel lingkungan, tanpa awalan `NEXT_PUBLIC_`), dipanggil lewat route khusus admin yang mengecek login. Key tidak disimpan di browser dan tidak ditulis di kode (belajar dari Journalyze yang menyimpan key di `localStorage`).
6. Bila AI gagal atau key belum diisi, form tetap bisa disimpan dengan deskripsi manual; pesan error ramah, tanpa deskripsi palsu.
7. Hasil AI berupa perkiraan umum, bukan klaim pasti soal kesehatan atau gen ular tertentu. Prompt menginstruksikan jangan mengarang, dan owner tetap yang memutuskan isi akhir.

### Kalkulator gen
Data perkawinan **ditanam di backend** (tabel gen dan aturan pewarisan), bukan input manual user. Sumber data: riset yang Ferdy kumpulkan lewat AI lain (output PDF) memakai `PROMPT-data-gen.md`, lalu diolah jadi dataset. Hasil ditampilkan sebagai perkiraan peluang. Sampai PDF datang, kalkulator memakai data contoh kecil agar UI bisa dibangun.

## Skema data (usulan, dikunci di Arsitektur)

| Tabel | Kolom utama | Fungsi |
| --- | --- | --- |
| `snakes` | id, slug, nama, morph, het_info, jenis_kelamin, usia, berat_gram, harga, status, asal (CB/WC), garansi, deskripsi, catatan_internal | Data ular |
| `snake_media` | snake_id, tipe (foto/video), url, urutan | Galeri |
| `orders` | id, kode, snake_id, tipe (order/booking/po), nama, alamat, hp, email, provinsi, harga, ongkir, dp_persen, dp_nominal, biaya_makan, status, booking_mulai, booking_batas, token_tagihan | Order dan booking |
| `payments` | order_id, jenis (penuh/dp/pelunasan), nominal, bukti_url, status (menunggu/acc/ditolak), dikonfirmasi_pada | Bukti dan konfirmasi bayar |
| `regions` | provinsi, pulau (jawa/luar_jawa) | Seed seluruh provinsi, tidak diedit admin |
| `shipping_rates` | jenis (provinsi/kelompok), kunci, tarif_per_kg | Tarif ongkir, diedit admin |
| `settings` | rekening, bank, wa, biaya_makan_mingguan, booking_maks_hari (35), dp_opsi, po_dp_persen (50), tahan_jam (24), ongkir_mode (provinsi/kelompok) | Pengaturan |
| `genes` | id, nama, tipe_pewarisan, super_form, lethal, allelic_dengan, sumber | Dataset gen |
| `pairing_rules` | gen_a, gen_b, hasil (JSON persentase) | Aturan kawin |
| `ai_cache` | morph_hash, hasil, dibuat_pada, jumlah_pakai | Cache analisis AI per morph |
| `content` | kunci (merawat/faq/testimoni/beranda), isi | Konten yang diedit admin |

Status order dan booking aktif/kedaluwarsa dihitung dari tanggal dan pembayaran saat ditampilkan (fungsi tunggal), kolom status di tabel hanya salinan untuk filter.

## Tampilan

Aesthetic dan clean. **Palet inti dari logo:** cokelat tua (≈#2E1A05) untuk teks, logo, dan tombol utama; krem (≈#FFF1DC) untuk latar. Warna pendukung dibatasi **1–2** dan menyatu: usulan karamel/tan hangat dan hijau zaitun redup, hanya untuk interaksi (hover, badge status, tombol sekunder). Nilai pasti diambil dari file logo dan dikunci di tahap Desain.

- Satu aksi utama per layar. Di detail ular, Order paling menonjol, Booking dan WA sekunder.
- Mobile-first, tabel admin berubah jadi kartu di HP.
- Jarak kelipatan 8px, maksimal dua ukuran huruf per kartu.
- Status memakai warna dan teks, bukan warna saja.
- Foto ular besar dan lega, sudut membulat halus, transisi halus. Loading memakai kerangka kosong. Video diputar senyap dulu dan tidak otomatis berat di HP.
- Layar kosong punya ajakan ("Belum ada ular. Tambah ular pertama").

## Fase pengembangan (urutan pengerjaan)

Fokus fase 1–3 adalah web utama. Lama pengerjaan perkiraan kasar, tergantung jam kerja harian.

1. **Fase 0, fondasi (±0,5 hari).** Arsitektur dan skema data, tema warna dari logo, kerangka layout, proyek Next.js + Supabase, storage foto/video.
2. **Fase 1, katalog (±1–1,5 hari).** Admin minimal (login + form ular + upload) supaya katalog bisa diisi, lalu halaman 1 Beranda, 2 Katalog, 3 Detail (tanpa tombol order dulu), status Ready/Sold/PO.
3. **Fase 2, order dan ongkir (±1–1,5 hari).** Tarif ongkir, halaman 7 Order, 9 Lacak, konfirmasi pembayaran di admin (transaksi minimal), penguncian ular saat menunggu bayar.
4. **Fase 3, booking (±1–1,5 hari).** Halaman 8 Booking, 10 Tagihan, hitung DP dan biaya makan, kedaluwarsa 5 minggu, DP kembali, pengingat WA. **Di sini web utama selesai = target 50%.**
5. **Fase 4, kalkulator dan konten (±1 hari).** Halaman 4 Kalkulator (dataset dari PDF Ferdy), 5 Merawat, 6 FAQ, testimoni, polish animasi, dan **tombol Analisis AI Gemini** di form ular (route server + cache + batas harian).
6. **Fase 5, admin lengkap (±2–3 hari).** Halaman 12–19: dashboard, transaksi dengan sub-halaman, detail, pengaturan, konten dan data gen, **data penjualan dengan diagram**.
7. **Fase 6, uji dan rilis.** Test alur utama, review keamanan (upload bukti, link token, login admin), SEO ringan, rilis.

**Syarat lanjut Fase 5:** web utama di-acc Ferdy dan klien (lihat langsung, bukan hanya screenshot).

## Di luar scope

Payment gateway, multi-admin, multi-penjual/marketplace, akun pembeli, notifikasi WA otomatis (sementara tombol link WA siap kirim), cek legal satwa (dilewati, ini project teman).

## Risiko dan pertanyaan terbuka

### Risiko
- **Data gen salah** → peluang kawin menyesatkan. Ditekan dengan sumber bertanda, label "perkiraan", dan data diedit admin.
- **Ular ganda terjual** (dua pembeli, satu ular). Ditekan dengan penguncian saat order/booking dibuat.
- **Upload video berat** di HP pembeli. Ditekan dengan kompresi dan pemutaran senyap.
- **Biaya/kuota Gemini dan key bocor.** Ditekan dengan cache, batas harian, dan key hanya di server.
- **Waktu.** Target 50% dalam seminggu, jadi cakupan web utama dijaga ketat; kalkulator tergantung PDF dari Ferdy.

### Keputusan yang sudah dikunci (2026-11-28)
- Ular ditahan 24 jam saat menunggu bayar.
- DP dihitung dari harga ular saja, ongkir dibayar saat pelunasan.
- Booking maksimal 5 minggu (35 hari), biaya makan maksimal Rp75.000.
- PO bayar DP (default 50%, bisa diatur admin), sisa saat ular ready.
- Ongkir: provinsi ditanam, admin atur tarif dan pilih mode tampilan (per provinsi atau Jawa/Luar Jawa).
- Nama web mengikuti logo (Presiden Ball Phyton). Tagline belum ada, diisi nanti.

### Pertanyaan terbuka
- [x] Tarif ongkir awal: diisi admin lewat halaman pengaturan (seed hanya daftar provinsi + penanda pulau).
- [x] Nomor WA toko: **+62 822-4183-4495** (`6282241834495` untuk link wa.me), bisa diubah admin. Rekening: diisi admin di halaman pengaturan.
- [x] Repo: push ke GitHub dulu; **deploy dan domain diurus Ferdy**, bukan agent.
- [x] Data gen: `aset/data/ball-python-genes.json` (78 gen, kompleks allelic, kombinasi letal, daftar sama-morph) sudah ada. Kalau kurang lengkap, agent cari tambahan sendiri dan catat sumbernya; dikerjakan di Fase 4.
- [x] API key Gemini: Ferdy yang masukkan sendiri nanti (environment). Agent cukup siapkan `.env.example` dengan `GEMINI_API_KEY=` kosong.
