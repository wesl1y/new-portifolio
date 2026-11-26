import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wesley Vitor — Portfólio",
  description:
    "Portfólio de Wesley Vitor. Uma apresentação imersiva, guiada pelo movimento e pelo scroll.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
