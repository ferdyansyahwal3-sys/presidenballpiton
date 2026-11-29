"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

const STATUS = [["", "Semua"], ["ready", "Ready"], ["po", "PO"], ["ditahan", "Diproses"], ["sold", "Sold"]] as const;
const JK = [["", "Semua"], ["jantan", "Jantan"], ["betina", "Betina"]] as const;
const HARGA = [
  ["", "", "Semua"], ["0", "1000000", "< 1 jt"], ["1000000", "3000000", "1–3 jt"],
  ["3000000", "6000000", "3–6 jt"], ["6000000", "", "> 6 jt"],
] as const;
const SORT = [["terbaru", "Terbaru"], ["termurah", "Harga terendah"], ["termahal", "Harga tertinggi"]] as const;

const chip = (on: boolean) =>
  `inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-bold transition-colors ${on ? "border-brown bg-brown text-cream" : "border-line hover:border-brown"}`;

export function FilterShell({ morphs, total, children }: { morphs: string[]; total: number; children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const sp = useSearchParams();
  const [, start] = useTransition();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(sp.get("q") ?? "");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const get = (k: string) => sp.get(k) ?? "";
  const set = (patch: Record<string, string>) => {
    const n = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) v ? n.set(k, v) : n.delete(k);
    start(() => router.replace(`${path}${n.toString() ? "?" + n : ""}`, { scroll: false }));
  };
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  const onQ = (v: string) => { setQ(v); clearTimeout(timer.current); timer.current = setTimeout(() => set({ q: v.trim() }), 300); };

  const aktif = ["jk", "morph", "min", "maks"].filter((k) => get(k)).length;
  const adaFilter = aktif > 0 || get("status") || get("q");

  const panel = (
    <div className="space-y-7">
      <fieldset><legend className="mb-3 text-xs font-bold uppercase tracking-widest text-brown-soft">Jenis kelamin</legend>
        <div className="flex flex-wrap gap-2">{JK.map(([v, l]) => <button key={v} type="button" aria-pressed={get("jk") === v} onClick={() => set({ jk: v })} className={chip(get("jk") === v)}>{l}</button>)}</div>
      </fieldset>
      <fieldset><legend className="mb-3 text-xs font-bold uppercase tracking-widest text-brown-soft">Harga</legend>
        <div className="flex flex-wrap gap-2">{HARGA.map(([mn, mx, l]) => { const mnv = mn === "0" ? "" : mn; const on = get("min") === mnv && get("maks") === mx; return <button key={l} type="button" aria-pressed={on} onClick={() => set({ min: mnv, maks: mx })} className={chip(on)}>{l}</button>; })}</div>
      </fieldset>
      <fieldset><legend className="mb-3 text-xs font-bold uppercase tracking-widest text-brown-soft">Morph</legend>
        <div className="flex max-h-72 flex-wrap gap-2 overflow-y-auto pr-1">
          <button type="button" aria-pressed={!get("morph")} onClick={() => set({ morph: "" })} className={chip(!get("morph"))}>Semua</button>
          {morphs.map((m) => <button key={m} type="button" aria-pressed={get("morph") === m} onClick={() => set({ morph: m })} className={chip(get("morph") === m)}>{m}</button>)}
        </div>
      </fieldset>
      {adaFilter && <button type="button" onClick={() => { setQ(""); start(() => router.replace(path, { scroll: false })); }} className="text-sm font-bold underline underline-offset-4">Reset semua</button>}
    </div>
  );

  return (
    <div>
      <div className="sticky top-14 z-30 -mx-4 space-y-3 border-b border-line bg-cream/95 px-4 py-3 backdrop-blur sm:top-16 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
        <div className="flex gap-2">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Cari ular</span>
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brown-soft" />
            <input value={q} onChange={(e) => onQ(e.target.value)} placeholder="Cari morph atau nama" enterKeyHint="search"
              className="min-h-11 w-full rounded-full border border-line bg-cream-soft pl-11 pr-4 text-base focus:border-brown" />
          </label>
          <label className="hidden sm:block"><span className="sr-only">Urutkan</span>
            <select value={get("sort") || "terbaru"} onChange={(e) => set({ sort: e.target.value === "terbaru" ? "" : e.target.value })} className="min-h-11 rounded-full border border-line bg-cream-soft px-4 text-sm font-bold">
              {SORT.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brown px-4 text-sm font-bold lg:hidden">
            <SlidersHorizontal size={16} aria-hidden="true" /> Filter{aktif ? ` (${aktif})` : ""}
          </button>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Status">
          {STATUS.map(([v, l]) => <button key={v} type="button" aria-pressed={get("status") === v} onClick={() => set({ status: v })} className={chip(get("status") === v)}>{l}</button>)}
        </div>
      </div>

      <div className="grid gap-8 pt-6 lg:grid-cols-[15rem_1fr] lg:gap-10">
        <aside className="hidden lg:block"><div className="sticky top-44">{panel}</div></aside>
        <div>
          <div className="mb-5 flex items-center justify-between text-sm text-brown-soft">
            <p aria-live="polite"><b className="text-brown">{total}</b> ular</p>
            <label className="sm:hidden"><span className="sr-only">Urutkan</span>
              <select value={get("sort") || "terbaru"} onChange={(e) => set({ sort: e.target.value === "terbaru" ? "" : e.target.value })} className="rounded-full border border-line bg-transparent px-3 py-2 text-sm font-bold text-brown">
                {SORT.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>
          {children}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter">
          <button type="button" aria-label="Tutup filter" className="absolute inset-0 bg-brown/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-cream p-5 pb-8 sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:max-h-none sm:w-96 sm:rounded-none">
            <div className="mb-5 flex items-center justify-between"><h2 className="text-2xl">Filter</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Tutup" className="flex size-11 items-center justify-center rounded-full hover:bg-cream-deep"><X aria-hidden="true" /></button></div>
            {panel}
            <button type="button" onClick={() => setOpen(false)} className="mt-8 min-h-12 w-full rounded-full bg-brown font-bold text-cream">Lihat {total} ular</button>
          </div>
        </div>
      )}
    </div>
  );
}
