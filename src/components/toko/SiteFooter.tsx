import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-brown text-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <p className="display text-4xl sm:text-6xl">Presiden<br />Ball Phyton</p>
          <p className="mt-4 max-w-sm text-[#e9d7bb]">Ball python captive bred. Sehat, makan rutin, bergaransi hidup.</p>
        </div>
        <nav className="flex gap-6 text-sm font-bold md:flex-col md:gap-3 md:text-right">
          <Link href="/katalog" className="hover:text-[#e7b878]">Katalog</Link>
          <Link href="/#cara-order" className="hover:text-[#e7b878]">Cara order</Link>
        </nav>
      </div>
    </footer>
  );
}
