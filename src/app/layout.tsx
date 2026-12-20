import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "KORVEN — Private-label streetwear development", template: "%s — KORVEN" },
  description: SITE.description,
  applicationName: "KORVEN",
  openGraph: {
    type: "website",
    siteName: "KORVEN",
    title: "KORVEN — Make your mark.",
    description: SITE.description,
    images: [{ url: "/images/hero.jpg", width: 1800, height: 2700, alt: "Oversized hoodie against raw concrete" }],
  },
  twitter: { card: "summary_large_image", title: "KORVEN — Make your mark.", description: SITE.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#171717",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable} ${instrument.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal,.reveal-fade,.enter,.enter-fade{opacity:1!important;transform:none!important}.reveal-clip{clip-path:none!important}.line>span{transform:none!important}.draw{stroke-dashoffset:0!important}.grow-x,.grow-y{transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-[60] bg-bone px-4 py-3 text-carbon focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
