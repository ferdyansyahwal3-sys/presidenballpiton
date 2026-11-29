"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SnakeMedia } from "@/lib/data/types";

export function Gallery({ media, alt, sold }: { media: SnakeMedia[]; alt: string; sold?: boolean }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const n = media.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") setZoom(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);
  const cur = media[i];
  if (!cur) return <div className="aspect-[4/5] rounded-3xl bg-cream-deep" />;
  const gray = sold ? "grayscale" : "";
  const arrow = "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-brown shadow transition-transform hover:scale-105";
  return (
    <div className="space-y-3">
      <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream-deep sm:aspect-[5/4] lg:aspect-[4/5]">
        <button type="button" onClick={() => setZoom(true)} aria-label="Perbesar foto" className="absolute inset-0 cursor-zoom-in">
          {cur.tipe === "video" ? (
            <video src={cur.url} muted playsInline controls preload="metadata" className={`h-full w-full object-cover ${gray}`} />
          ) : (
            <Image src={cur.url} alt={alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className={`object-cover ${gray}`} />
          )}
        </button>
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`${arrow} left-3`}><ChevronLeft aria-hidden="true" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`${arrow} right-3`}><ChevronRight aria-hidden="true" /></button>
            <p className="absolute bottom-3 right-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-bold">{i + 1} / {n}</p>
          </>
        )}
      </div>
      {n > 1 && (
        <ul className="flex gap-2 overflow-x-auto no-scrollbar" aria-label="Pilih foto">
          {media.map((m, idx) => (
            <li key={m.id} className="shrink-0">
              <button type="button" onClick={() => setI(idx)} aria-label={`Foto ${idx + 1}`} aria-current={idx === i}
                className={`relative block size-16 overflow-hidden rounded-xl border-2 transition-all sm:size-20 ${idx === i ? "border-brown" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <Image src={m.url} alt="" fill sizes="80px" className={`object-cover ${gray}`} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {zoom && cur.tipe === "foto" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brown/90 p-4" role="dialog" aria-modal="true" aria-label="Foto diperbesar" onClick={() => setZoom(false)}>
          <button type="button" aria-label="Tutup" className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-cream text-brown"><X aria-hidden="true" /></button>
          {n > 1 && <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Foto sebelumnya" className={`${arrow} left-3`}><ChevronLeft aria-hidden="true" /></button>}
          <div className="relative h-full w-full max-w-5xl"><Image src={cur.url} alt={alt} fill sizes="100vw" className={`object-contain ${gray}`} /></div>
          {n > 1 && <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Foto berikutnya" className={`${arrow} right-3`}><ChevronRight aria-hidden="true" /></button>}
        </div>
      )}
    </div>
  );
}
