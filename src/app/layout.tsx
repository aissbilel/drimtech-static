import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "DrimTech Services - Plomberie, Électricité, Rénovation à Paris",
    template: "%s | DrimTech Services",
  },
  description:
    "Expert en plomberie, électricité, climatisation, installation de bornes de recharge et rénovation à Paris et Île-de-France. Devis gratuit en ligne.",
  keywords: [
    "plombier Paris",
    "électricien Paris",
    "climatisation Paris",
    "borne de recharge",
    "rénovation cuisine",
    "rénovation salle de bain",
  ],
  authors: [{ name: "DrimTech Services" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "DrimTech Services",
    title: "DrimTech Services - Plomberie, Électricité, Rénovation",
    description: "Expert en travaux et rénovation à Paris et Île-de-France",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${poppins.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
