import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paniko | Sandwich & Boneless — Bogotá",
  description:
    "Sabores que no encuentras en otro lado. Sandwiches, boneless y salsas originales en Bogotá. Pide por WhatsApp.",
  keywords: [
    "Paniko",
    "sandwich",
    "boneless",
    "Bogotá",
    "comida urbana",
    "delivery",
    "WhatsApp",
  ],
  authors: [{ name: "Paniko" }],
  openGraph: {
    title: "Paniko | Sandwich & Boneless — Bogotá",
    description:
      "Sabores que no encuentras en otro lado. Sandwiches, boneless y salsas originales en Bogotá.",
    url: "https://paniko.com.co",
    siteName: "Paniko",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paniko | Sandwich & Boneless — Bogotá",
    description:
      "Sabores que no encuentras en otro lado. Sandwiches, boneless y salsas originales en Bogotá.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#0A0A0A] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
