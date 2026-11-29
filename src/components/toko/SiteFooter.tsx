import Image from "next/image";
import Link from "next/link";

export function SiteFooter({ wa }: { wa: string }) {
  const nomor = `+${wa.slice(0, 2)} ${wa.slice(2, 5)}-${wa.slice(5, 9)}-${wa.slice(9)}`;
  return (
    <footer className="mt-24 bg-[#1f0f02] text-[#eadcc6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Image src="/brand/logo-lockup-krem.png" alt="Presiden Ball Phyton" width={1000} height={380} className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm">Ball python captive bred. Sehat, makan rutin, bergaransi hidup.</p>
        </div>
        <nav aria-label="Jelajah">
          <p className="mb-3 text-sm font-bold text-white">Jelajah</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/katalog" className="hover:text-white">Katalog</Link></li>
            <li><Link href="/katalog?status=ready" className="hover:text-white">Ular ready</Link></li>
            <li><Link href="/katalog?status=po" className="hover:text-white">Pre-order</Link></li>
            <li><Link href="/#cara-order" className="hover:text-white">Cara order</Link></li>
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-sm font-bold text-white">Hubungi kami</p>
          <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white">WhatsApp {nomor}</a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-[#b9a88e]">© {new Date().getFullYear()} Presiden Ball Phyton</div>
    </footer>
  );
}
