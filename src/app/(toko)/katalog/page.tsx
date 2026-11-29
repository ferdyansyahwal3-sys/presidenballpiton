import type { Metadata } from "next";
import { Suspense } from "react";
import { repo } from "@/lib/data/repo";
import type { JenisKelamin, ListSnakesParams, SnakeStatus } from "@/lib/data/types";
import { SnakeCard } from "@/components/toko/SnakeCard";
import { FilterShell } from "@/components/toko/FilterShell";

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
  const [list, morphs] = await Promise.all([repo.listSnakes(p), repo.listMorphs()]);
  const aktif = Boolean(p.q || p.status || p.jenis_kelamin || p.morph || p.harga_min || p.harga_max);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <h1 className="display mb-6 text-6xl sm:text-8xl">Katalog</h1>
      <Suspense>
        <FilterShell morphs={morphs} total={list.length}>
          {list.length ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 xl:grid-cols-4">
              {list.map((s, i) => <SnakeCard key={s.id} snake={s} index={i} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line p-12 text-center">
              <p className="text-lg font-bold">{aktif ? "Tidak ada ular yang cocok." : "Belum ada ular."}</p>
              <p className="mt-1 text-brown-soft">{aktif ? "Coba ubah atau reset filter." : "Katalog terisi saat admin menambah ular pertama."}</p>
            </div>
          )}
        </FilterShell>
      </Suspense>
    </div>
  );
}
