"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { HARGA } from "@/lib/filters";
import { Search, SlidersHorizontal, X } from "lucide-react";

export interface Counts {
  status: Record<string, number>;
  jk: Record<string, number>;
  morph: Record<string, number>;
  harga: number[]; // per bucket HARGA[1..]
  semua: number;
}

const STATUS = [["", "Semua"], ["ready", "Ready"], ["po", "PO"], ["ditahan", "Diproses"], ["sold", "Sold"]] as const;
const JK = [["jantan", "Jantan"], ["betina", "Betina"]] as const;
const SORT = [["terbaru", "Terbaru"], ["termurah", "Harga terendah"], ["termahal", "Harga tertinggi"]] as const;

const pill = (on: boolean) =>
  `inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${on ? "bg-ink text-logo-cream" : "bg-paper hover:bg-sand"}`;
const row = (on: boolean) =>
  `flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold transition-colors ${on ? "bg-ink text-logo-cream" : "hover:bg-sand"}`;

export function FilterShell({ morphs, total, counts, children }: { morphs: string[]; total: number; counts: Counts; children: React.ReactNode }) {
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
  const Count = ({ n }: { n?: number }) => <span className="text-xs font-bold opacity-60">{n ?? 0}</span>;

  const panel = (
    <div className="space-y-6">
      <fieldset><legend className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-ink-soft">Jenis kelamin</legend>
        <div className="space-y-0.5">{JK.map(([v, l]) => <button key={v} type="button" aria-pressed={get("jk") === v} onClick={() => set({ jk: get("jk") === v ? "" : v })} className={row(get("jk") === v)}>{l}<Count n={counts.jk[v]} /></button>)}</div>
      </fieldset>
      <fieldset><legend className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-ink-soft">Harga</legend>
        <div className="space-y-0.5">{HARGA.map(([mn, mx, l], idx) => { const on = get("min") === mn && get("maks") === mx; return <button key={l} type="button" aria-pressed={on} onClick={() => set({ min: mn, maks: mx })} className={row(on)}>{l}<Count n={idx === 0 ? counts.semua : counts.harga[idx - 1]} /></button>; })}</div>
      </fieldset>
      <fieldset><legend className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-ink-soft">Morph</legend>
        <div className="max-h-64 space-y-0.5 overflow-y-auto">
          {morphs.map((m) => <button key={m} type="button" aria-pressed={get("morph") === m} onClick={() => set({ morph: get("morph") === m ? "" : m })} className={row(get("morph") === m)}>{m}<Count n={counts.morph[m]} /></button>)}
        </div>
      </fieldset>
      {adaFilter && <button type="button" onClick={() => { setQ(""); start(() => router.replace(path, { scroll: false })); }} className="px-3 text-sm font-bold underline underline-offset-4">Reset semua</button>}
    </div>
  );

  const sortSel = (cls: string) => (
    <label><span className="sr-only">Urutkan</span>
      <select value={get("sort") || "terbaru"} onChange={(e) => set({ sort: e.target.value === "terbaru" ? "" : e.target.value })} className={cls}>
        {SORT.map(([v, l]) => <option key={v} value={v}>Urutkan: {l}</option>)}
      </select>
    </label>
  );

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Cari ular</span>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input value={q} onChange={(e) => onQ(e.target.value)} placeholder="Cari morph atau nama ular" enterKeyHint="search"
            className="min-h-12 w-full rounded-full bg-paper pl-11 pr-4 text-base placeholder:text-ink-soft/70" />
        </label>
        <div className="flex gap-2">
          {sortSel("min-h-12 w-full rounded-full bg-paper px-4 text-sm font-semibold sm:w-auto")}
          <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-logo-cream lg:hidden">
            <SlidersHorizontal size={16} aria-hidden="true" /> Filter{aktif ? ` (${aktif})` : ""}
          </button>
        </div>
      </div>

      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Status">
        {STATUS.map(([v, l]) => <button key={v} type="button" aria-pressed={get("status") === v} onClick={() => set({ status: v })} className={pill(get("status") === v)}>{l}<span className="text-xs opacity-60">{v ? counts.status[v] ?? 0 : counts.semua}</span></button>)}
      </div>

      <div className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-8">
        <aside className="hidden lg:block"><div className="sticky top-24 rounded-3xl bg-paper p-3">{panel}</div></aside>
        <div>
          <p className="mb-4 text-sm text-ink-soft" aria-live="polite"><b className="text-ink">{total}</b> ular ditemukan</p>
          {children}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter">
          <button type="button" aria-label="Tutup filter" className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl bg-bg p-4 pb-8 sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:max-h-none sm:w-96 sm:rounded-none">
            <div className="mb-3 flex items-center justify-between px-1"><h2 className="text-xl">Filter</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Tutup" className="flex size-11 items-center justify-center rounded-full hover:bg-sand"><X aria-hidden="true" /></button></div>
            <div className="rounded-3xl bg-paper p-3">{panel}</div>
            <button type="button" onClick={() => setOpen(false)} className="mt-5 min-h-12 w-full rounded-full bg-ink font-semibold text-logo-cream">Lihat {total} ular</button>
          </div>
        </div>
      )}
    </div>
  );
}
