import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, ShieldCheck, Sprout, Utensils } from "lucide-react";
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/katalog" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Katalog
      </Link>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Gallery media={s.media} alt={`${s.nama}, ${s.morph}`} sold={sold} />

        <div className="space-y-6">
          <div className="space-y-3">
            <StatusBadge status={status} />
            <h1 className="text-4xl font-extrabold sm:text-5xl">{s.morph}{s.het_info ? ` ${s.het_info}` : ""}</h1>
            <p className="text-lg text-brown-soft">{s.nama}</p>
            <p className={`price text-3xl font-bold ${sold ? "text-sold line-through decoration-2" : "text-caramel"}`}>{rupiah(s.harga)}</p>
            {status === "po" && s.po_estimasi && <p className="text-sm font-semibold text-brown-soft">Estimasi tersedia {tanggalPanjang(s.po_estimasi)}</p>}
            {status === "ditahan" && <p className="text-sm font-semibold text-brown-soft">Sedang diproses pembeli lain. Tanya WA kalau mau antre.</p>}
            {sold && <p className="text-sm font-semibold text-brown-soft">Ular ini sudah laku. Tanya WA untuk yang serupa.</p>}
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
            {fakta.map(([k, v]) => (
              <div key={k} className="bg-cream-soft p-4">
                <dt className="text-sm text-brown-soft">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-2 text-sm font-semibold">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5"><Sprout size={14} aria-hidden="true" />{s.asal === "CB" ? "CB" : "WC"}</li>
            {s.garansi_hidup && <li className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5"><ShieldCheck size={14} aria-hidden="true" />Garansi hidup</li>}
            {s.status_makan && <li className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5"><Utensils size={14} aria-hidden="true" />{s.status_makan}</li>}
          </ul>

          {s.deskripsi && <p className="max-w-prose text-brown-soft">{s.deskripsi}</p>}

          <div className="space-y-3 border-t border-line pt-6">
            <button disabled aria-disabled="true" className="min-h-14 w-full rounded-full bg-brown text-lg font-bold text-cream disabled:opacity-45">
              {bisa ? "Order (segera hadir)" : "Tidak tersedia"}
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button disabled aria-disabled="true" className="min-h-12 rounded-full border border-brown font-semibold disabled:opacity-45">
                Booking
              </button>
              <a
                href={waLinkForSnake(wa, s)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown font-semibold transition-colors hover:bg-cream-deep"
              >
                <MessageCircle size={18} aria-hidden="true" /> Diskusi WA
              </a>
            </div>
            <p className="text-sm text-brown-soft">Cek ongkir, Order, dan Booking aktif di fase berikutnya.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
