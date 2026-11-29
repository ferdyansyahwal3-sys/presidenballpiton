import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { computeStatus } from "@/lib/status";
import { repo } from "@/lib/data/repo";
import type { JenisKelamin, ListSnakesParams, SnakeStatus } from "@/lib/data/types";
import { SnakeCard } from "@/components/toko/SnakeCard";
import { FilterShell, type Counts } from "@/components/toko/FilterShell";
import { HARGA } from "@/lib/filters";

export const metadata: Metadata = { title: "Katalog" };

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
const num = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : undefined);

export default async function Katalog({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const p: ListSnakesParams = {
    q: one(sp.q),
    status: one(sp.status) as SnakeStatus | undefined,
    jenis_kelamin: one(sp.jk) as JenisKelamin | undefined,
    morph: one(sp.morph),
    harga_min: num(one(sp.min)),
    harga_max: num(one(sp.maks)),
    sort: (one(sp.sort) as ListSnakesParams["sort"]) ?? "terbaru",
  };
  const [list, morphs, semua] = await Promise.all([repo.listSnakes(p), repo.listMorphs(), repo.listSnakes()]);
  const counts: Counts = { status: {}, jk: {}, morph: {}, harga: HARGA.slice(1).map(([mn, mx]) => semua.filter((s) => s.harga >= (mn ? Number(mn) : 0) && (!mx || s.harga < Number(mx))).length), semua: semua.length };
  for (const s of semua) {
    const st = computeStatus(s);
    counts.status[st] = (counts.status[st] ?? 0) + 1;
    counts.jk[s.jenis_kelamin] = (counts.jk[s.jenis_kelamin] ?? 0) + 1;
    counts.morph[s.morph] = (counts.morph[s.morph] ?? 0) + 1;
  }
  const aktif = Boolean(p.q || p.status || p.jenis_kelamin || p.morph || p.harga_min || p.harga_max);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-4 pt-2 sm:px-6 lg:px-8">
      <nav aria-label="Jejak" className="mb-3 text-sm text-ink-soft"><Link href="/" className="hover:underline">Beranda</Link> / <span className="text-ink">Katalog</span></nav>
      <div className="mb-8">
        <h1 className="text-5xl sm:text-7xl">Katalog</h1>
        <p className="mt-2 max-w-xl text-ink-soft">Semua ular PBP. Yang sudah laku tetap tampil sebagai arsip, tanpa tombol pesan.</p>
      </div>
      <Suspense>
        <FilterShell morphs={morphs} total={list.length} counts={counts}>
          {list.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
              {list.map((s, i) => <SnakeCard key={s.id} snake={s} index={i} />)}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-line bg-paper/60 p-12 text-center">
              <p className="text-lg font-semibold">{aktif ? "Tidak ada ular yang cocok." : "Belum ada ular."}</p>
              <p className="mt-1 text-ink-soft">{aktif ? "Coba ubah atau reset filter." : "Katalog terisi saat admin menambah ular pertama."}</p>
            </div>
          )}
        </FilterShell>
      </Suspense>
    </div>
  );
}
