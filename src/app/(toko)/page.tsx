import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search, ShoppingBag, Truck, ShieldCheck, Utensils, Sprout } from "lucide-react";
import { repo } from "@/lib/data/repo";
import { computeStatus } from "@/lib/status";
import { waLinkGeneral } from "@/lib/wa";
import { SnakeCard } from "@/components/toko/SnakeCard";

const STEPS = [
  { Icon: Search, t: "Pilih ular", d: "Lihat foto, video, harga, dan status tiap ular." },
  { Icon: ShoppingBag, t: "Order atau booking", d: "Beli langsung, atau booking dengan DP 30–90%." },
  { Icon: Truck, t: "Transfer lalu terima", d: "Transfer manual, kami kirim dan kabari lewat WA." },
];
const PERKS = [
  { Icon: Sprout, t: "Captive bred", d: "Hasil breeding sendiri, bukan tangkapan alam." },
  { Icon: ShieldCheck, t: "Garansi hidup", d: "Ular sampai dalam kondisi sehat." },
  { Icon: Utensils, t: "Makan rutin", d: "Status makan jelas di tiap halaman ular." },
];

export default async function Beranda() {
  const [all, { wa }] = await Promise.all([repo.listSnakes({ sort: "terbaru" }), repo.getSettings()]);
  const ready = all.filter((s) => computeStatus(s) === "ready").slice(0, 4);
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-2 lg:pt-16">
        <div className="rise space-y-6">
          <p className="inline-block rounded-full border border-line bg-cream-soft px-3 py-1 text-sm font-semibold text-brown-soft">Ball python pilihan</p>
          <h1 className="text-5xl font-extrabold sm:text-6xl">Ular sehat, jinak, dan jelas riwayatnya.</h1>
          <p className="max-w-md text-lg text-brown-soft">Semua detail ada di satu halaman: harga, berat, usia, foto, dan video. Tanpa tanya &ldquo;masih ready?&rdquo; berulang.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/katalog" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-6 font-semibold text-cream transition-colors hover:bg-caramel">
              Lihat katalog <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={waLinkGeneral(wa)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brown px-6 font-semibold transition-colors hover:bg-cream-deep">
              <MessageCircle size={18} aria-hidden="true" /> Tanya lewat WA
            </a>
          </div>
        </div>
        <div className="rise relative aspect-[4/3] overflow-hidden rounded-[28px] border border-line bg-cream" style={{ ["--i" as string]: 2 }}>
          <Image src="/brand/logo-lockup.png" alt="Logo Presiden Ball Phyton" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-6" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Ready terbaru</h2>
          <Link href="/katalog" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">Semua ular <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {ready.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {ready.map((s, i) => <SnakeCard key={s.id} snake={s} index={i} />)}
          </div>
        ) : (
          <p className="rounded-[var(--radius-card)] border border-dashed border-line p-8 text-center text-brown-soft">Belum ada ular ready. Cek lagi sebentar lagi, atau tanya lewat WA.</p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="mb-6 text-3xl font-bold">Cara order</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ Icon, t, d }, i) => (
            <li key={t} className="rise rounded-[var(--radius-card)] border border-line bg-cream-soft p-6" style={{ ["--i" as string]: i }}>
              <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-brown text-cream"><Icon size={20} aria-hidden="true" /></span>
              <p className="text-sm font-semibold text-brown-soft">Langkah {i + 1}</p>
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="mt-1 text-brown-soft">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 rounded-[28px] bg-brown p-8 text-cream sm:grid-cols-3 sm:p-10">
          {PERKS.map(({ Icon, t, d }) => (
            <div key={t} className="space-y-2">
              <Icon size={26} aria-hidden="true" className="text-[#e7b878]" />
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="text-[#e9d7bb]">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
