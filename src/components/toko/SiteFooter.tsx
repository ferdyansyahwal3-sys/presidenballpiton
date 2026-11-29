import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-brown-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-display text-base font-bold text-brown">Presiden Ball Phyton</p>
        <p>Ball python captive bred. Sehat, makan rutin, bergaransi hidup.</p>
        <Link href="/katalog" className="font-semibold text-brown underline-offset-4 hover:underline">Lihat katalog</Link>
      </div>
    </footer>
  );
}
