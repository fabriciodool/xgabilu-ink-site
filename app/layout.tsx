import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "xgabilu.ink · Gabriel Paulino · Tatuador · ZL, SP",
  description:
    "Tatuagens autorais em Black Work, Pontilhismo, Colorido e Cobertura. Estúdio Privado — ZL/SP. Atendimento exclusivo, higiene total, desenho autoral. Agende pelo WhatsApp.",
  openGraph: {
    title: "xgabilu.ink — Gabriel Paulino",
    description: "Black Work & Pontilhismo — Estúdio Privado · ZL, SP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
