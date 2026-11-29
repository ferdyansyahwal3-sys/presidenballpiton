import { repo } from "@/lib/data/repo";
import { SiteHeader } from "@/components/toko/SiteHeader";
import { SiteFooter } from "@/components/toko/SiteFooter";

export default async function TokoLayout({ children }: { children: React.ReactNode }) {
  const { wa } = await repo.getSettings();
  return (
    <>
      <a href="#utama" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-logo-cream">Lewati ke konten</a>
      <SiteHeader wa={wa} />
      <main id="utama">{children}</main>
      <SiteFooter wa={wa} />
    </>
  );
}
