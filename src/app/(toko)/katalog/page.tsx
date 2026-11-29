import type { Metadata } from "next";
import { Search } from "lucide-react";
import { repo } from "@/lib/data/repo";
import type { JenisKelamin, ListSnakesParams, SnakeStatus } from "@/lib/data/types";
import { SnakeCard } from "@/components/toko/SnakeCard";

export const metadata: Metadata = { title: "Katalog" };

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
const num = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : undefined);

const field = "min-h-11 w-full rounded-xl border border-line bg-cream-soft px-3 text-base focus:border-brown";

export default async function Katalog({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const p: ListSnakesParams = {
    q: one(sp.q),
    status: one(sp.status) as SnakeStatus | undefined,
    jenis_kelamin: one(sp.jk) as JenisKelamin | undefined,
    morph: one(sp.morph),
    harga_max: num(one(sp.maks)),
    sort: (one(sp.sort) as ListSnakesParams["sort"]) ?? "terbaru",
  };
  const [list, morphs] = await Promise.all([repo.listSnakes(p), repo.listMorphs()]);
  const aktif = Boolean(p.q || p.status || p.jenis_kelamin || p.morph || p.harga_max);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-4xl font-extrabold sm:text-5xl">Katalog</h1>
      <p className="mb-8 text-brown-soft">Ular yang sudah laku tetap tampil sebagai arsip, tanpa tombol pesan.</p>

      <form method="get" className="mb-8 grid gap-3 rounded-[var(--radius-card)] border border-line bg-cream-soft p-4 sm:grid-cols-2 lg:grid-cols-6">
        <label className="relative sm:col-span-2">
          <span className="sr-only">Cari ular</span>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brown-soft" />
          <input name="q" defaultValue={p.q} placeholder="Cari nama atau morph" className={`${field} pl-10`} />
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select name="status" defaultValue={p.status ?? ""} className={field}>
            <option value="">Semua status</option>
            <option value="ready">Ready</option>
            <option value="po">PO</option>
            <option value="ditahan">Diproses</option>
            <option value="sold">Sold</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Jenis kelamin</span>
          <select name="jk" defaultValue={p.jenis_kelamin ?? ""} className={field}>
            <option value="">Semua kelamin</option>
            <option value="jantan">Jantan</option>
            <option value="betina">Betina</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Morph</span>
          <select name="morph" defaultValue={p.morph ?? ""} className={field}>
            <option value="">Semua morph</option>
            {morphs.map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Urutkan</span>
          <select name="sort" defaultValue={p.sort} className={field}>
            <option value="terbaru">Terbaru</option>
            <option value="termurah">Harga terendah</option>
            <option value="termahal">Harga tertinggi</option>
          </select>
        </label>
        <label className="sm:col-span-2 lg:col-span-2">
          <span className="sr-only">Harga maksimal (rupiah)</span>
          <input name="maks" inputMode="numeric" pattern="[0-9]*" defaultValue={p.harga_max} placeholder="Harga maks (angka, rupiah)" className={field} />
        </label>
        <div className="flex gap-2 sm:col-span-2 lg:col-span-4 lg:justify-end">
          {aktif && <a href="/katalog" className="inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold hover:bg-cream-deep">Reset</a>}
          <button className="min-h-11 rounded-full bg-brown px-6 text-sm font-semibold text-cream transition-colors hover:bg-caramel">Terapkan</button>
        </div>
      </form>

      <p className="mb-4 text-sm text-brown-soft" aria-live="polite">{list.length} ular</p>
      {list.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {list.map((s, i) => <SnakeCard key={s.id} snake={s} index={i} />)}
        </div>
      ) : (
        <div className="rounded-[var(--radius-card)] border border-dashed border-line p-12 text-center">
          <p className="text-lg font-bold">{aktif ? "Tidak ada ular yang cocok." : "Belum ada ular."}</p>
          <p className="mt-1 text-brown-soft">{aktif ? "Coba ubah atau reset filter." : "Katalog akan terisi saat admin menambah ular pertama."}</p>
        </div>
      )}
    </div>
  );
}
