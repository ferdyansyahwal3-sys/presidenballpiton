-- PBP skema dasar (Fase 0-1). Order/booking/dst menyusul di fase berikut.
create extension if not exists "pgcrypto";

create table if not exists snakes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nama text not null,
  morph text not null,
  het_info text,
  jenis_kelamin text not null default 'belum_diketahui' check (jenis_kelamin in ('jantan','betina','belum_diketahui')),
  usia_bulan int,
  berat_gram int,
  harga int not null check (harga >= 0),
  tipe_stok text not null default 'ready' check (tipe_stok in ('ready','po')),
  po_estimasi date,
  asal text not null default 'CB' check (asal in ('CB','WC')),
  garansi_hidup boolean not null default true,
  status_makan text,
  deskripsi text not null default '',
  catatan_internal text,
  status_manual text check (status_manual in ('ditahan','sold')),
  sold_at timestamptz,
  dibuat_pada timestamptz not null default now()
);

create table if not exists snake_media (
  id uuid primary key default gen_random_uuid(),
  snake_id uuid not null references snakes(id) on delete cascade,
  tipe text not null check (tipe in ('foto','video')),
  url text not null,
  urutan int not null default 0
);
create index if not exists snake_media_snake_idx on snake_media(snake_id, urutan);

create table if not exists regions (
  provinsi text primary key,
  pulau text not null check (pulau in ('jawa','luar_jawa'))
);

create table if not exists settings (
  id int primary key default 1 check (id = 1),
  wa text not null default '6282241834495',
  nama_toko text not null default 'Presiden Ball Phyton',
  rekening text,
  bank text,
  biaya_makan_mingguan int not null default 15000,
  booking_maks_hari int not null default 35,
  dp_opsi int[] not null default '{30,40,50,60,70,80,90}',
  po_dp_persen int not null default 50,
  tahan_jam int not null default 24,
  ongkir_mode text not null default 'provinsi' check (ongkir_mode in ('provinsi','kelompok'))
);
insert into settings (id) values (1) on conflict do nothing;

-- RLS: publik hanya baca; tulis lewat server (service role).
alter table snakes enable row level security;
alter table snake_media enable row level security;
alter table regions enable row level security;
alter table settings enable row level security;
create policy "publik baca snakes" on snakes for select using (true);
create policy "publik baca media" on snake_media for select using (true);
create policy "publik baca regions" on regions for select using (true);
-- settings berisi rekening: dibaca server saja (tanpa policy publik).

-- Storage bucket (jalankan di dashboard atau lewat API): 'snakes' publik.
-- insert into storage.buckets (id, name, public) values ('snakes','snakes',true) on conflict do nothing;
