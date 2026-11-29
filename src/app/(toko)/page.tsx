import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarClock, Camera, Leaf, ShieldCheck, Truck, Utensils } from "lucide-react";
import { repo } from "@/lib/data/repo";
import { computeStatus } from "@/lib/status";
import { waLinkGeneral } from "@/lib/wa";
import { gram, JK_LABEL } from "@/lib/format";
import { SnakeCard } from "@/components/toko/SnakeCard";
import { HeroBanner } from "@/components/toko/HeroBanner";

const TRUST = [
  { Icon: Leaf, t: "Captive bred", d: "Hasil breeding, bukan tangkapan alam" },
  { Icon: ShieldCheck, t: "Garansi hidup", d: "Sampai dalam kondisi sehat" },
  { Icon: Utensils, t: "Makan rutin", d: "Status makan jelas di tiap ular" },
  { Icon: Truck, t: "Kirim se-Indonesia", d: "Ongkir dihitung per provinsi" },
];
const STEPS = [
  { Icon: Camera, t: "Pilih ular", d: "Lihat foto, harga, berat, dan status tiap ular." },
  { Icon: CalendarClock, t: "Order atau booking", d: "Beli langsung, atau booking dengan DP 30–90%." },
  { Icon: Truck, t: "Transfer, kami kirim", d: "Transfer manual, kabar pengiriman lewat WhatsApp." },
];

export default async function Beranda() {
  const [all, { wa }] = await Promise.all([repo.listSnakes({ sort: "terbaru" }), repo.getSettings()]);
  const ready = all.filter((s) => computeStatus(s) === "ready");
  const hero = ready.slice(0, 5).map((s) => ({
    slug: s.slug, nama: s.nama, morph: s.morph, harga: s.harga, foto: s.media[0]?.url ?? "",
    info: `${s.nama} · ${JK_LABEL[s.jenis_kelamin]} · ${gram(s.berat_gram)}`,
  }));
  const byMorph = new Map<string, { n: number; foto: string }>();
  for (const s of all) {
    const m = byMorph.get(s.morph);
    byMorph.set(s.morph, { n: (m?.n ?? 0) + 1, foto: m?.foto ?? s.media[0]?.url ?? "" });
  }
  const morphs = [...byMorph.entries()].slice(0, 7);
  const promo = ready.find((s) => s.morph === "Citrus Bumblebee") ?? ready[0];

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 pb-4 pt-2 sm:space-y-20 sm:px-6 lg:px-8">
      <HeroBanner items={hero} readyCount={ready.length} waHref={waLinkGeneral(wa)} />

      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-4">
        {TRUST.map(({ Icon, t, d }) => (
          <li key={t} className="flex items-start gap-3 bg-paper p-4 sm:p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sage text-olive"><Icon size={20} aria-hidden="true" /></span>
            <div><p className="text-sm font-bold">{t}</p><p className="text-xs text-ink-soft sm:text-sm">{d}</p></div>
          </li>
        ))}
      </ul>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div><h2 className="text-2xl sm:text-3xl">Cari berdasarkan morph</h2><p className="mt-1 text-ink-soft">Pilih pola yang kamu suka.</p></div>
          <Link href="/katalog" className="hidden min-h-11 items-center gap-1 text-sm font-semibold hover:underline sm:inline-flex">Semua <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-7">
          {morphs.map(([m, { n, foto }]) => (
            <li key={m} className="w-32 shrink-0 sm:w-auto">
              <Link href={`/katalog?morph=${encodeURIComponent(m)}`} className="group block rounded-2xl bg-paper p-2 text-center transition-shadow hover:shadow-[0_10px_28px_-14px_rgb(44_22_3/0.4)]">
                <span className="relative block aspect-square overflow-hidden rounded-xl bg-sand">
                  <Image src={foto} alt="" fill sizes="(min-width:1024px) 14vw, 30vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </span>
                <span className="mt-2 block truncate text-sm font-semibold">{m}</span>
                <span className="block pb-1 text-xs text-ink-soft">{n} ular</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div><h2 className="text-2xl sm:text-3xl">Ready terbaru</h2><p className="mt-1 text-ink-soft">Siap kirim, foto sesuai ular aslinya.</p></div>
          <Link href="/katalog?status=ready" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline">Lihat semua <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {ready.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {ready.slice(0, 8).map((s, i) => <SnakeCard key={s.id} snake={s} index={i} />)}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-line p-10 text-center text-ink-soft">Belum ada ular ready. Tanya lewat WA untuk info terbaru.</p>
        )}
      </section>

      {promo && (
        <section className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(110deg,#1f0f02_0%,#3a1c05_55%,#6b3a10_100%)] text-logo-cream">
          <div className="grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1.2fr_1fr]">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-amber px-3 py-1 text-xs font-bold text-white">BOOKING</span>
              <h2 className="text-3xl sm:text-4xl">Belum siap bayar penuh?<br />Booking dulu dengan DP 30%.</h2>
              <p className="max-w-md text-[#e8d6bb]">Pilih DP 30–90%, ular dikunci sampai 5 minggu. Pelunasan kapan pun siap, biaya makan Rp15.000 per minggu.</p>
              <Link href="/katalog?status=ready" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-logo-cream px-6 font-semibold text-ink hover:bg-white">Pilih ular <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block">
              <Image src={promo.media[0].url} alt={`${promo.morph} ${promo.nama}`} fill sizes="35vw" className="object-cover" />
            </div>
          </div>
        </section>
      )}

      <section id="cara-order" className="scroll-mt-24 rounded-[28px] bg-sage p-6 sm:p-10">
        <h2 className="mb-6 text-2xl sm:text-3xl">Cara order</h2>
        <ol className="grid gap-3 md:grid-cols-3">
          {STEPS.map(({ Icon, t, d }, i) => (
            <li key={t} className="rounded-2xl bg-paper p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-olive text-white"><Icon size={20} aria-hidden="true" /></span>
                <span className="text-sm font-bold text-ink-soft">0{i + 1}</span>
              </div>
              <h3 className="text-lg">{t}</h3>
              <p className="mt-1 text-sm text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
