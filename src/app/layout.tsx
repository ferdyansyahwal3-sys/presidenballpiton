import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans-pj", weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: { default: "Presiden Ball Phyton", template: "%s · Presiden Ball Phyton" },
  description: "Jual ball python sehat dan jinak. Lihat katalog, booking, dan tanya langsung lewat WhatsApp.",
};
export const viewport: Viewport = { themeColor: "#fff1dd" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={sans.variable}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
