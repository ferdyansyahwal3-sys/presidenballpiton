import type { Snake } from "./data/types";

export const DEFAULT_WA = "6282241834495";

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

/** Link wa.me dengan pesan otomatis berisi nama dan link ular. */
export function waLinkForSnake(wa: string, snake: Pick<Snake, "nama" | "slug" | "morph">) {
  const link = `${siteUrl()}/ular/${snake.slug}`;
  const text = `Halo Presiden Ball Phyton, saya mau tanya soal ${snake.nama} (${snake.morph}).\n${link}`;
  return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}

export function waLinkGeneral(wa: string) {
  const text = "Halo Presiden Ball Phyton, saya mau tanya ular yang ready.";
  return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}
