import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { repo } from "@/lib/data/repo";
import { canOrder, computeStatus } from "@/lib/status";
import { gram, JK_LABEL, rupiah, tanggalPanjang, usia } from "@/lib/format";
import { waLinkForSnake } from "@/lib/wa";
import { Gallery } from "@/components/toko/Gallery";
import { StatusBadge } from "@/components/toko/StatusBadge";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await repo.getSnake((await params).slug);
  return s ? { title: `${s.morph} ${s.nama}`, description: s.deskripsi.slice(0, 150) } : {};
}

export default async function DetailUlar({ params }: Props) {
  const { slug } = await params;
  const [s, { wa }] = await Promise.all([repo.getSnake(slug), repo.getSettings()]);
  if (!s) notFound();
  const status = computeStatus(s);
  const sold = status === "sold";
  const bisa = canOrder(status);

  const fakta: [string, string][] = [
    ["Jenis kelamin", JK_LABEL[s.jenis_kelamin]],
    ["Usia", usia(s.usia_bulan)],
    ["Berat", gram(s.berat_gram)],
    ["Asal", s.asal === "CB" ? "Captive bred" : "Wild caught"],
  ];

  const wlink = waLinkForSnake(wa, s);
  const orderBtn = "min-h-14 w-full rounded-full bg-brown text-lg font-bold text-cream disabled:opacity-40";
  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-0">
      <Link href="/katalog" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Katalog
      </Link>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="relative">
          <Gallery media={s.media} alt={`${s.morph} ${s.nama}`} sold={sold} />
          <StatusBadge status={status} className="absolute left-4 top-4 z-10" />
        </div>

        <div className="space-y-7 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-2">
            <p className="text-sm font-bold uppercase tracking-widest text-brown-soft">{s.nama}</p>
            <h1 className="display text-5xl sm:text-6xl">{s.morph}</h1>
            {s.het_info && <p className="text-lg font-bold text-brown-soft">{s.het_info}</p>}
            <p className={`price pt-2 text-3xl font-extrabold ${sold ? "text-sold line-through decoration-2" : "text-caramel"}`}>{rupiah(s.harga)}</p>
            {status === "po" && s.po_estimasi && <p className="text-sm font-bold text-brown-soft">Estimasi tersedia {tanggalPanjang(s.po_estimasi)}</p>}
            {status === "ditahan" && <p className="text-sm font-bold text-brown-soft">Sedang diproses pembeli lain. Tanya WA kalau mau antre.</p>}
            {sold && <p className="text-sm font-bold text-brown-soft">Sudah laku. Tanya WA untuk yang serupa.</p>}
          </div>

          <dl className="grid grid-cols-2 border-y border-brown sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {fakta.map(([k, v]) => (
              <div key={k} className="border-b border-line py-4 pr-3 last:border-b-0 sm:border-b-0 lg:border-b xl:border-b-0">
                <dt className="text-xs font-bold uppercase tracking-wider text-brown-soft">{k}</dt>
                <dd className="mt-0.5 font-extrabold">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            <li className="flex items-center gap-2"><span className="size-2 rounded-full bg-olive" aria-hidden="true" />{s.asal === "CB" ? "CB (captive bred)" : "WC"}</li>
            {s.garansi_hidup && <li className="flex items-center gap-2"><span className="size-2 rounded-full bg-olive" aria-hidden="true" />Garansi hidup</li>}
            {s.status_makan && <li className="flex items-center gap-2"><span className="size-2 rounded-full bg-olive" aria-hidden="true" />{s.status_makan}</li>}
          </ul>

          {s.deskripsi && <p className="max-w-prose text-lg text-brown-soft">{s.deskripsi}</p>}

          <div className="hidden space-y-3 lg:block">
            <button disabled aria-disabled="true" className={orderBtn}>{bisa ? "Order (segera hadir)" : "Tidak tersedia"}</button>
            <div className="grid grid-cols-2 gap-3">
              <button disabled aria-disabled="true" className="min-h-12 rounded-full border-2 border-brown font-bold disabled:opacity-40">Booking</button>
              <a href={wlink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brown font-bold transition-colors hover:bg-brown hover:text-cream">
                <MessageCircle size={18} aria-hidden="true" /> Diskusi WA
              </a>
            </div>
            <p className="text-sm text-brown-soft">Cek ongkir, Order, dan Booking aktif di fase berikutnya.</p>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <p className={`price min-w-0 flex-1 truncate text-lg font-extrabold ${sold ? "text-sold line-through" : "text-caramel"}`}>{rupiah(s.harga)}</p>
          <button disabled aria-disabled="true" className="min-h-12 rounded-full border-2 border-brown px-5 font-bold disabled:opacity-40">Booking</button>
          <a href={wlink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-5 font-bold text-cream">
            <MessageCircle size={18} aria-hidden="true" /> WA
          </a>
        </div>
      </div>
    </div>
  );
}
