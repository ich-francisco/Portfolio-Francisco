import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { parseSafeSiteUrl } from "@/domain/portfolio/portfolio.validator";
import "@/styles/tokens.css";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const safeSiteUrl = parseSafeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const metadata: Metadata = {
  title: "Francisco Oliveira | Engenheiro de Software Full-Stack & Mobile",
  description:
    "Portfólio de Francisco Oliveira — Engenheiro de Software Full-Stack & Mobile focado em arquiteturas escaláveis, Next.js, Flutter, Axum e sistemas de alta confiabilidade.",
  ...(safeSiteUrl ? { metadataBase: safeSiteUrl } : {}),
  openGraph: {
    title: "Francisco Oliveira | Engenheiro de Software Full-Stack & Mobile",
    description:
      "Arquitetando sistemas escaláveis e criando experiências digitais intuitivas através de código limpo.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F0C14",
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
