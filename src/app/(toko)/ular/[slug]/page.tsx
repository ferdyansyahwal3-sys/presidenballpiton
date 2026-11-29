import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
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
  const orderBtn = "min-h-14 w-full rounded-full bg-ink text-base font-semibold text-logo-cream disabled:opacity-40";
  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-2 sm:px-6 lg:px-8 lg:pb-4">
      <nav aria-label="Jejak" className="mb-4 text-sm text-ink-soft"><Link href="/" className="hover:underline">Beranda</Link> / <Link href="/katalog" className="hover:underline">Katalog</Link> / <span className="text-ink">{s.morph}</span></nav>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div className="relative rounded-[28px] bg-paper p-2">
          <Gallery media={s.media} alt={`${s.morph} ${s.nama}`} sold={sold} />
          <StatusBadge status={status} className="absolute left-5 top-5 z-10" />
        </div>

        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] bg-paper p-5 sm:p-7">
            <p className="text-sm font-semibold text-ink-soft">{s.nama}</p>
            <h1 className="mt-1 text-4xl sm:text-5xl">{s.morph}</h1>
            {s.het_info && <p className="mt-1 font-semibold text-ink-soft">{s.het_info}</p>}
            <p className={`price mt-4 text-3xl font-bold ${sold ? "text-ink-soft line-through decoration-2" : ""}`}>{rupiah(s.harga)}</p>
            {status === "po" && s.po_estimasi && <p className="mt-2 text-sm font-semibold text-[#a24a12]">Estimasi tersedia {tanggalPanjang(s.po_estimasi)}</p>}
            {status === "ditahan" && <p className="mt-2 text-sm font-semibold text-[#a24a12]">Sedang diproses pembeli lain. Tanya WA kalau mau antre.</p>}
            {sold && <p className="mt-2 text-sm font-semibold text-ink-soft">Sudah laku. Tanya WA untuk yang serupa.</p>}
            {s.deskripsi && <p className="mt-4 text-ink-soft">{s.deskripsi}</p>}

            <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {fakta.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-bg p-3">
                  <dd className="text-sm font-bold">{v}</dd>
                  <dt className="text-xs text-ink-soft">{k}</dt>
                </div>
              ))}
            </dl>

            <ul className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <li className="rounded-full bg-sage px-3 py-1.5 text-olive">{s.asal === "CB" ? "Captive bred" : "Wild caught"}</li>
              {s.garansi_hidup && <li className="rounded-full bg-sage px-3 py-1.5 text-olive">Garansi hidup</li>}
              {s.status_makan && <li className="rounded-full bg-amber-soft px-3 py-1.5 text-[#a24a12]">{s.status_makan}</li>}
            </ul>

            <div className="mt-6 hidden space-y-3 lg:block">
              <button disabled aria-disabled="true" className={orderBtn}>{bisa ? "Order (segera hadir)" : "Tidak tersedia"}</button>
              <div className="grid grid-cols-2 gap-3">
                <button disabled aria-disabled="true" className="min-h-12 rounded-full border border-ink font-semibold disabled:opacity-40">Booking</button>
                <a href={wlink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink font-semibold transition-colors hover:bg-ink hover:text-logo-cream">
                  <MessageCircle size={18} aria-hidden="true" /> Diskusi WA
                </a>
              </div>
              <p className="text-sm text-ink-soft">Cek ongkir, Order, dan Booking aktif di fase berikutnya.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 bg-paper/95 p-3 shadow-[0_-8px_24px_-12px_rgb(44_22_3/0.25)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <p className={`price min-w-0 flex-1 truncate text-lg font-bold ${sold ? "text-ink-soft line-through" : ""}`}>{rupiah(s.harga)}</p>
          <button disabled aria-disabled="true" className="min-h-12 rounded-full border border-ink px-5 font-semibold disabled:opacity-40">Booking</button>
          <a href={wlink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 font-semibold text-logo-cream">
            <MessageCircle size={18} aria-hidden="true" /> WA
          </a>
        </div>
      </div>
    </div>
  );
}
