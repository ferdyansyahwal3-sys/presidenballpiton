import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { waLinkGeneral } from "@/lib/wa";

export function SiteHeader({ wa }: { wa: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Presiden Ball Phyton, beranda" className="block">
          <Image src="/brand/logo-lockup.png" alt="Presiden Ball Phyton" width={1000} height={380} className="h-11 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-3">
          <Link href="/katalog" className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold hover:bg-cream-deep">Katalog</Link>
          <a
            href={waLinkGeneral(wa)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brown px-4 text-sm font-semibold text-cream transition-colors hover:bg-caramel"
          >
            <MessageCircle size={16} aria-hidden="true" /> <span className="hidden sm:inline">Tanya </span>WA
          </a>
        </nav>
      </div>
    </header>
  );
}
