"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { rupiah } from "@/lib/format";

export interface HeroItem { slug: string; nama: string; morph: string; harga: number; foto: string; info: string }

export function HeroBanner({ items, readyCount, waHref }: { items: HeroItem[]; readyCount: number; waHref: string }) {
  const [i, setI] = useState(0);
  const cur = items[i];
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_120%_at_85%_0%,#6b3a10_0%,#3a1c05_45%,#1f0f02_100%)] text-logo-cream">
      <div className="grid items-stretch gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:p-10">
        <div className="flex flex-col justify-center gap-6 py-2 lg:py-8">
          <span className="w-fit rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur">{readyCount} ular ready sekarang</span>
          <h1 className="text-[clamp(2.2rem,6vw,4.4rem)] font-semibold">Temukan ball python<br />impianmu.</h1>
          <p className="max-w-md text-base text-[#e8d6bb] sm:text-lg">Foto, harga, berat, dan status tiap ular ada di satu halaman. Order atau booking dengan DP mulai 30%.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/katalog" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-logo-cream px-6 font-semibold text-ink transition-colors hover:bg-white">
              Lihat katalog <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 font-semibold transition-colors hover:bg-white/10">
              <MessageCircle size={18} aria-hidden="true" /> Tanya WA
            </a>
          </div>
        </div>

        {cur && (
          <div className="space-y-3">
            <Link href={`/ular/${cur.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-black/20 sm:aspect-[16/10] lg:aspect-[4/3]">
              {items.map((it, idx) => (
                <Image key={it.slug} src={it.foto} alt={idx === i ? `${it.morph} ${it.nama}` : ""} fill priority={idx === 0} sizes="(min-width:1024px) 45vw, 100vw"
                  className={`object-cover transition-opacity duration-300 ${idx === i ? "opacity-100" : "opacity-0"}`} />
              ))}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl bg-white/85 p-3 text-ink backdrop-blur-md sm:left-auto sm:w-72">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{cur.morph}</p>
                  <p className="truncate text-xs text-ink-soft">{cur.info}</p>
                  <p className="price text-sm font-bold">{rupiah(cur.harga)}</p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber text-white transition-transform duration-200 group-hover:scale-105"><ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">Lihat {cur.morph}</span></span>
              </div>
            </Link>
            <div className="flex items-center justify-center gap-2" role="group" aria-label="Pilih ular unggulan">
              {items.map((it, idx) => (
                <button key={it.slug} type="button" onClick={() => setI(idx)} aria-label={`${it.morph} ${it.nama}`} aria-current={idx === i}
                  className="flex size-6 items-center justify-center">
                  <span className={`h-2 rounded-full transition-all duration-200 ${idx === i ? "w-6 bg-amber" : "w-2 bg-white/40"}`} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
