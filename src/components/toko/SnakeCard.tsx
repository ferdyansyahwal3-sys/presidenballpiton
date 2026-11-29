import Link from "next/link";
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
    <Link href={`/ular/${snake.slug}`} className="group rise block" style={{ ["--i" as string]: Math.min(index, 8) }}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream-deep">
        {cover && <SnakeImage src={cover.url} alt={`${snake.morph} ${snake.nama}`} sold={sold} />}
        <StatusBadge status={status} className="absolute left-2.5 top-2.5" />
      </div>
      <div className="pt-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="min-w-0 truncate text-lg font-extrabold not-italic sm:text-xl">{snake.morph}</h3>
          <p className={`price shrink-0 text-base font-bold ${sold ? "text-sold line-through" : "text-caramel"}`}>{rupiah(snake.harga)}</p>
        </div>
        <p className="truncate text-sm text-brown-soft">
          {snake.nama} · {JK_LABEL[snake.jenis_kelamin]} · {gram(snake.berat_gram)}
        </p>
      </div>
    </Link>
  );
}
