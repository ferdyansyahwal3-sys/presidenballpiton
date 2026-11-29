import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { waLinkGeneral } from "@/lib/wa";

const NAV = [["/", "Beranda"], ["/katalog", "Katalog"], ["/#cara-order", "Cara order"]];

export function SiteHeader({ wa }: { wa: string }) {
  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Presiden Ball Phyton, beranda" className="shrink-0">
          <Image src="/brand/logo-lockup-ink.png" alt="Presiden Ball Phyton" width={1000} height={380} className="h-10 w-auto sm:h-11" priority />
        </Link>
        <nav aria-label="Menu utama" className="hidden items-center gap-1 rounded-full bg-paper p-1 text-sm font-semibold md:flex">
          {NAV.map(([h, l]) => (
            <Link key={h} href={h} className="inline-flex min-h-10 items-center rounded-full px-5 transition-colors hover:bg-sand">{l}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/katalog" className="inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-semibold md:hidden">Katalog</Link>
          <a href={waLinkGeneral(wa)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-logo-cream transition-colors hover:bg-olive">
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
