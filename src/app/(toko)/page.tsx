import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { repo } from "@/lib/data/repo";
import { computeStatus } from "@/lib/status";
import { waLinkGeneral } from "@/lib/wa";
import { gram, JK_LABEL } from "@/lib/format";
import { SnakeCard } from "@/components/toko/SnakeCard";
import { HeroPicker } from "@/components/toko/HeroPicker";

const STEPS = [
  ["Pilih ular", "Foto, harga, berat, dan status ada di satu halaman."],
  ["Order atau booking", "Beli langsung, atau booking dengan DP 30–90%."],
  ["Transfer, kami kirim", "Transfer manual, kabar pengiriman lewat WhatsApp."],
];
const FACTS = ["Captive bred", "Garansi hidup", "Makan rutin", "Kirim ke seluruh Indonesia"];

export default async function Beranda() {
  const [all, { wa }, morphs] = await Promise.all([repo.listSnakes({ sort: "terbaru" }), repo.getSettings(), repo.listMorphs()]);
  const ready = all.filter((s) => computeStatus(s) === "ready");
  const hero = ready.slice(0, 5).map((s) => ({
    slug: s.slug, nama: s.nama, morph: s.morph, harga: s.harga, foto: s.media[0]?.url ?? "",
    info: `${s.nama} · ${JK_LABEL[s.jenis_kelamin]} · ${gram(s.berat_gram)}`,
  }));
  const strip = [...morphs, ...morphs];
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-6 sm:px-6 sm:pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pt-14">
        <div className="rise space-y-6">
          <p className="text-sm font-bold uppercase tracking-widest text-caramel">{ready.length} ular ready sekarang</p>
          <h1 className="display text-[clamp(3rem,9vw,6.5rem)]">Pilih ular<br />yang kamu mau.</h1>
          <p className="max-w-md text-lg text-brown-soft">Semua jelas di satu halaman. Ular yang sudah laku tetap kami simpan sebagai arsip.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/katalog" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-7 font-bold text-cream transition-colors hover:bg-caramel">
              Lihat katalog <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={waLinkGeneral(wa)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border-2 border-brown px-7 font-bold transition-colors hover:bg-brown hover:text-cream">
              Tanya WA
            </a>
          </div>
        </div>
        <div className="rise" style={{ ["--i" as string]: 2 }}><HeroPicker items={hero} /></div>
      </section>

      <div className="overflow-hidden border-y border-brown py-3" aria-hidden="true">
        <div className="marquee flex w-max gap-8 whitespace-nowrap">
          {strip.map((m, i) => (
            <span key={i} className="display text-3xl text-transparent [-webkit-text-stroke:1.5px_var(--brown)] sm:text-4xl">{m} <span className="text-caramel [-webkit-text-stroke:0]">✦</span></span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-4xl sm:text-5xl">Ready terbaru</h2>
          <Link href="/katalog" className="inline-flex min-h-11 items-center gap-1 text-sm font-bold underline underline-offset-4">Semua ular <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {ready.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
            {ready.slice(0, 8).map((s, i) => <SnakeCard key={s.id} snake={s} index={i} />)}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-line p-10 text-center text-brown-soft">Belum ada ular ready. Tanya lewat WA untuk info terbaru.</p>
        )}
      </section>

      <section id="cara-order" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-24 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-4xl sm:text-5xl">Cara order</h2>
        <ol className="border-t border-brown">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-b border-brown py-6 sm:grid-cols-[8rem_1fr_1.2fr] sm:gap-x-8">
              <span className="display text-5xl text-caramel sm:text-7xl">0{i + 1}</span>
              <h3 className="text-2xl sm:text-3xl">{t}</h3>
              <p className="col-span-2 mt-1 text-brown-soft sm:col-span-1 sm:mt-0">{d}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-lg font-bold">
          {FACTS.map((f) => <li key={f} className="flex items-center gap-2"><span className="size-2 rounded-full bg-olive" aria-hidden="true" />{f}</li>)}
        </ul>
      </section>
    </>
  );
}
