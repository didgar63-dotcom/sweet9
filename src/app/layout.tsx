import "./globals.css";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "گل بانو — کیک و شیرینی لوکس",
  description: "فروشگاه آنلاین کیک و شیرینی لوکس و خانگی — ارسال سریع در تهران",
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "گل بانو — کیک و شیرینی لوکس",
    description: "سفارش آنلاین کیک و شیرینی لاکچری با ارسال سریع",
    url: "https://example.com",
    siteName: "Golbano",
    type: "website"
  }
};

export default function RootLayout({children}:{children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="container py-10 opacity-70 text-sm">© {new Date().getFullYear()} گل بانو</footer>
      </body>
    </html>
  );
}
