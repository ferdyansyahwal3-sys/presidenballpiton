import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], variable: "--font-bricolage", weight: ["700", "800", "900"], style: ["normal", "italic"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: { default: "Presiden Ball Phyton", template: "%s · Presiden Ball Phyton" },
  description: "Jual ball python sehat dan jinak. Lihat katalog, booking, dan tanya langsung lewat WhatsApp.",
};
export const viewport: Viewport = { themeColor: "#fff1dd" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
