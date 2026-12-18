import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, Public_Sans } from "next/font/google";
import { GameProvider } from "@/lib/game-context";
import { AppFrame } from "@/components/layout/AppFrame";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GeoPharma Quest — Gim Edukasi Farmasi Berbasis Lokasi",
  description:
    "Prototipe gim edukasi farmasi berbasis GIS: jelajahi peta Jember, selesaikan lima misi kontekstual, kuis dengan umpan balik edukatif, XP, level, dan lencana pencapaian.",
  keywords: ["GeoPharma Quest", "farmasi", "GIS", "edukasi", "gamifikasi", "Jember"],
};

export const viewport: Viewport = {
  themeColor: "#0b2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${archivo.variable} ${publicSans.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh antialiased">
        <GameProvider>
          <AppFrame>{children}</AppFrame>
        </GameProvider>
      </body>
    </html>
  );
}
