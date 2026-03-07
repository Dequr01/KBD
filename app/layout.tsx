import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khanabadoosh | Music for the Soul That Has No Fixed Abode",
  description: "A journey through sound, unity, and healing. Khanabadoosh — a band driven by passion, unity, and a shared musical vision.",
  keywords: ["Khanabadoosh", "Indie Rock", "Pop Rock", "Nomadic Music", "Soulful Music", "Healing Sound"],
  openGraph: {
    title: "Khanabadoosh | Official Website",
    description: "Experience the journey of Khanabadoosh. Music for the soul that has no fixed abode.",
    type: "website",
    url: "https://khanabadoosh.com",
    siteName: "Khanabadoosh",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E0E12",
  width: "device-width",
  initialScale: 1,
};

import SmoothScroll from "@/components/motion/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="bg-background text-foreground selection:bg-nomad-gold/30">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
