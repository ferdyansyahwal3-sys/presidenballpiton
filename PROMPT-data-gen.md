# Prompt riset data gen ball python (buat AI lain, hasil PDF)

Salin prompt di bawah ke AI yang punya akses web/deep research. Minta output **PDF** (atau tabel rapi) lalu kirim ke sesi ini.

---
Kamu peneliti genetika reptil. Susun dataset lengkap gen/morph **ball python (Python regius)** untuk kalkulator kawin. Sumber utama: World of Ball Pythons (Morph Guide), Ball Python Gene calculators/Morph Market, dan literatur breeder. Cantumkan URL sumber tiap gen.

**1. Daftar gen** — untuk tiap gen (minimal 50 paling populer di pasar, urut popularitas):
- Nama gen + alias
- Tipe pewarisan: recessive / co-dominant / dominant / incomplete-dominant
- Nama "super form" bila ada (mis. Pastel → Super Pastel)
- Kemungkinan lethal/masalah (mis. Spider wobble, Super Champagne lethal) — tandai gen bermasalah
- Gen allelic (satu lokus) bila ada (mis. Lesser, Butter, Mojave, Russo)
- Ciri visual singkat

**2. Tabel hasil kawin** — untuk tiap pasangan gen (satu gen, lalu kombinasi dua gen independen) beri persentase hasil anak:
- Normal / Het / 66% Pos Het / Single-gene / Super form
- Contoh: Pastel × Pastel = 25% Normal, 50% Pastel, 25% Super Pastel
- Jelaskan aturan umum untuk kombinasi >1 gen (probabilitas independen, kecuali allelic)

**3. Format keluaran** — JSON-ready: {gen, tipe, super_form, lethal, allelic_dengan, sumber}. Sertakan juga tabel ringkas Markdown. Beri ringkasan di akhir tentang gen yang datanya tidak pasti.

**4. Aturan**: jangan mengarang. Kalau tidak ada data, tulis "tidak diketahui". Tandai data yang berbeda antar sumber.
---
