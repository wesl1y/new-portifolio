import type { Metadata } from "next";
import localFont from "next/font/local";
import ElasticCursor from "@/components/ElasticCursor";
import AnimatedBackground from "@/components/AnimatedBackground";
import { themeInitialization } from "@/lib/theme";
import { profile } from "@/data/portfolio";
import { siteCopy } from "@/data/site-copy";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const orbitron = localFont({
  src: "../node_modules/@fontsource-variable/orbitron/files/orbitron-latin-wght-normal.woff2",
  variable: "--font-orbitron",
  weight: "400 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", style: "normal" },
    { path: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-italic.woff2", weight: "100 800", style: "italic" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Courier New", "monospace"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: siteCopy.en.metadataDescription,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrainsMono.variable}`} data-locale="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script id="portfolio-theme" dangerouslySetInnerHTML={{ __html: `${themeInitialization}\ndocument.documentElement.classList.add("has-block-reveals");` }} />
      </head>
      <body><AnimatedBackground /><LanguageProvider>{children}<ElasticCursor /></LanguageProvider></body>
    </html>
  );
}
