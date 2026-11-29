import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Snake } from "@/lib/data/types";
import { computeStatus } from "@/lib/status";
import { rupiah, JK_LABEL, gram } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";
import { SnakeImage } from "./SnakeImage";

export function SnakeCard({ snake, index = 0 }: { snake: Snake; index?: number }) {
  const status = computeStatus(snake);
  const sold = status === "sold";
  const cover = snake.media[0];
  return (
    <Link
      href={`/ular/${snake.slug}`}
      className="group rise block rounded-[22px] bg-paper p-2 shadow-[0_1px_0_var(--line)] transition-shadow duration-200 hover:shadow-[0_12px_32px_-14px_rgb(44_22_3/0.4)]"
      style={{ ["--i" as string]: Math.min(index, 8) }}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-sand">
        {cover && <SnakeImage src={cover.url} alt={`${snake.morph} ${snake.nama}`} sold={sold} />}
        <StatusBadge status={status} className="absolute left-2.5 top-2.5" />
      </div>
      <div className="px-2 pb-2 pt-3">
        <h3 className="truncate text-base font-semibold tracking-normal">{snake.morph}</h3>
        <p className="truncate text-sm text-ink-soft">{snake.nama} · {JK_LABEL[snake.jenis_kelamin]} · {gram(snake.berat_gram)}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className={`price min-w-0 truncate text-base font-bold sm:text-lg ${sold ? "text-ink-soft line-through decoration-1" : ""}`}>{rupiah(snake.harga)}</p>
          <span
            aria-hidden="true"
            className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${sold ? "border border-line text-ink-soft" : "bg-ink text-logo-cream"}`}
          >
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
