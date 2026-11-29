"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { rupiah } from "@/lib/format";

export interface HeroItem { slug: string; nama: string; morph: string; harga: number; foto: string; info: string }

export function HeroPicker({ items }: { items: HeroItem[] }) {
  const [i, setI] = useState(0);
  const cur = items[i];
  if (!cur) return null;
  return (
    <div className="space-y-3">
      <Link href={`/ular/${cur.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-cream-deep sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-[5/6]">
        {items.map((it, idx) => (
          <Image key={it.slug} src={it.foto} alt={idx === i ? `${it.morph} ${it.nama}` : ""} fill priority={idx === 0} sizes="(min-width:1024px) 45vw, 100vw"
            className={`object-cover transition-opacity duration-300 ${idx === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#321801]/80 to-transparent p-5 pt-16 text-cream">
          <div>
            <p className="text-sm font-semibold opacity-90">{cur.info}</p>
            <p className="display text-3xl sm:text-4xl">{cur.morph}</p>
            <p className="price mt-1 font-bold">{rupiah(cur.harga)}</p>
          </div>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cream text-brown transition-transform duration-200 group-hover:scale-105"><ArrowUpRight aria-hidden="true" /><span className="sr-only">Lihat {cur.morph}</span></span>
        </div>
      </Link>
      <ul className="flex gap-2 overflow-x-auto no-scrollbar" aria-label="Pilih ular unggulan">
        {items.map((it, idx) => (
          <li key={it.slug} className="shrink-0">
            <button type="button" onClick={() => setI(idx)} aria-label={`${it.morph} ${it.nama}`} aria-current={idx === i}
              className={`relative block size-16 overflow-hidden rounded-xl border-2 transition-all duration-200 sm:size-20 ${idx === i ? "border-brown" : "border-transparent opacity-60 hover:opacity-100"}`}>
              <Image src={it.foto} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
