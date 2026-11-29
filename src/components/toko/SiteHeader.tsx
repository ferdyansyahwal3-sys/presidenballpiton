import Image from "next/image";
import Link from "next/link";
import { waLinkGeneral } from "@/lib/wa";

export function SiteHeader({ wa }: { wa: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Presiden Ball Phyton, beranda">
          <Image src="/brand/logo-lockup.png" alt="Presiden Ball Phyton" width={1000} height={380} className="h-9 w-auto sm:h-11" priority />
        </Link>
        <nav className="flex items-center gap-1 text-sm font-bold sm:gap-2">
          <Link href="/katalog" className="inline-flex min-h-11 items-center rounded-full px-3 hover:bg-cream-deep sm:px-4">Katalog</Link>
          <Link href="/#cara-order" className="hidden min-h-11 items-center rounded-full px-4 hover:bg-cream-deep sm:inline-flex">Cara order</Link>
          <a href={waLinkGeneral(wa)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-brown px-4 text-cream transition-colors hover:bg-caramel">
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
