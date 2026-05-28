import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colchão Vogue | Durma Como Merece",
  description: "Colchões e camas box de alta qualidade. Tecnologia de conforto para uma noite de sono perfeita. Solteiro, casal, queen e king size.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
