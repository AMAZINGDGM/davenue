import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ============================================================
// DAVENUE — Root Layout
// SEO metadata + Google Fonts + Navbar + Footer
// EDIT: Update metadata with your real Davenue brand info
// ============================================================

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Davenue — Your Avenue to Everyday Luxury",
    template: "%s | Davenue",
  },
  description:
    "Davenue is a premium curated lifestyle store in Indonesia. Discover fragrance, preloved finds, tech accessories, and style essentials. All available on Shopee Indonesia.",
  keywords: [
    "Davenue",
    "parfum",
    "preloved",
    "aksesoris",
    "lifestyle",
    "Shopee Indonesia",
    "produk premium",
    "fragrance Indonesia",
    "tech accessories",
  ],
  authors: [{ name: "Davenue" }],
  creator: "Davenue",
  openGraph: {
    type: "website",
    locale: "id_ID",
    // EDIT: Replace with your real domain after deploying to Vercel
    url: "https://davenue.id",
    siteName: "Davenue",
    title: "Davenue — Your Avenue to Everyday Luxury",
    description:
      "Premium curated lifestyle store. Fragrance, preloved finds, tech, and style essentials. Available on Shopee Indonesia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Davenue — Your Avenue to Everyday Luxury",
    description: "Premium curated lifestyle store. Available on Shopee Indonesia.",
  },
  // EDIT: Add your real favicon to /public/favicon.ico
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  // EDIT: Replace with your real domain after deploying
  metadataBase: new URL("https://davenue.id"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {/* Subtle noise texture overlay for depth */}
        <div className="noise-overlay" aria-hidden="true" />
        <Navbar />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
