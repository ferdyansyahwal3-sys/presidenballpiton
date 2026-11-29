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
    <Link
      href={`/ular/${snake.slug}`}
      className="group rise block overflow-hidden rounded-[var(--radius-card)] border border-line bg-cream-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgb(50_24_1/0.35)]"
      style={{ ["--i" as string]: index }}
    >
      <div className="relative aspect-square overflow-hidden bg-cream-deep">
        {cover && <SnakeImage src={cover.url} alt={`${snake.nama}, ${snake.morph}`} sold={sold} />}
        <StatusBadge status={status} className="absolute left-3 top-3" />
      </div>
      <div className="space-y-1 p-4">
        <p className="text-sm text-brown-soft">
          {JK_LABEL[snake.jenis_kelamin]} · {gram(snake.berat_gram)}
        </p>
        <h3 className="text-lg font-bold">{snake.morph}{snake.het_info ? ` ${snake.het_info}` : ""}</h3>
        <p className="text-sm text-brown-soft">{snake.nama}</p>
        <p className={`price pt-1 text-lg font-bold ${sold ? "text-sold line-through decoration-1" : "text-caramel"}`}>
          {rupiah(snake.harga)}
        </p>
      </div>
    </Link>
  );
}
