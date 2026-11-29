"use client";
import { useState } from "react";
import Image from "next/image";
import type { SnakeMedia } from "@/lib/data/types";

export function Gallery({ media, alt, sold }: { media: SnakeMedia[]; alt: string; sold?: boolean }) {
  const [i, setI] = useState(0);
  const cur = media[i];
  if (!cur) return <div className="aspect-square rounded-[var(--radius-card)] bg-cream-deep" />;
  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] border border-line bg-cream-deep">
        {cur.tipe === "video" ? (
          <video src={cur.url} controls muted playsInline preload="metadata" className={`h-full w-full object-cover ${sold ? "grayscale" : ""}`} />
        ) : (
          <Image src={cur.url} alt={alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" unoptimized={cur.url.endsWith(".svg")} className={`object-cover ${sold ? "grayscale" : ""}`} />
        )}
      </div>
      {media.length > 1 && (
        <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Pilih foto">
          {media.map((m, idx) => (
            <li key={m.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Foto ${idx + 1}`}
                aria-current={idx === i}
                className={`relative block size-16 overflow-hidden rounded-xl border-2 transition-colors sm:size-20 ${idx === i ? "border-brown" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <Image src={m.url} alt="" fill sizes="80px" unoptimized={m.url.endsWith(".svg")} className={`object-cover ${sold ? "grayscale" : ""}`} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
