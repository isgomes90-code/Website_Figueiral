import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { getGoogleConsentBootstrapScript } from "@/lib/consent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  verification: {
    google: "Ug3eawv8aucN7Q93Sd2_z1mr1PClII5Ed6tMQHeowus"
  }
};

/**
 * Ficheiros latinos oficiais servidos pelo Google Fonts (v21 / v23), com OFL no mesmo diretório.
 * Um WOFF2 variável por família, declarado nos pesos que o site já usava, para o build não voltar a pedir o CSS do Google.
 */
const display = localFont({
  src: [
    { path: "../fonts/cormorant-garamond/cormorant-garamond-latin.woff2", weight: "600", style: "normal" },
    { path: "../fonts/cormorant-garamond/cormorant-garamond-latin.woff2", weight: "700", style: "normal" }
  ],
  variable: "--font-display",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman"
});

const sans = localFont({
  src: [
    { path: "../fonts/manrope/manrope-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/manrope/manrope-latin.woff2", weight: "600", style: "normal" }
  ],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial"
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-PT" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script
          id="google-consent-defaults"
          dangerouslySetInnerHTML={{ __html: getGoogleConsentBootstrapScript() }}
        />
      </head>
      <body className={`${sans.className} antialiased`}>{children}</body>
    </html>
  );
}
