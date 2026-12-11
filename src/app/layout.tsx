import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const brandFont = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Igreja Antiokya | Porto Alegre-RS",
  description:
    "Site institucional da Igreja Antiokya. Informações de visita, contato e atividades serão publicadas após confirmação da igreja.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={brandFont.variable}>
      <body>{children}</body>
    </html>
  );
}
