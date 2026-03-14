import type { Metadata } from "next";
import { Cairo, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { generateOrganizationSchema, generateWebsiteSchema, generateLocalBusinessSchema } from "@/lib/seo-engine";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zidnistore.ma"),
  title: {
    default: "Zidni Store - Votre Marketplace en Ligne au Maroc",
    template: "%s | Zidni Store",
  },
  description:
    "Zidni Store est la première plateforme e-commerce marocaine offrant des produits de qualité avec livraison rapide dans tout le Maroc. Paiement à la livraison disponible.",
  keywords: [
    "e-commerce maroc",
    "boutique en ligne maroc",
    "achat en ligne",
    "livraison maroc",
    "paiement à la livraison",
    "marketplace maroc",
    "zidni store",
  ],
  authors: [{ name: "Zidni Store" }],
  creator: "Zidni Store",
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: "ar_MA",
    url: "https://zidnistore.ma",
    siteName: "Zidni Store",
    title: "Zidni Store - Votre Marketplace en Ligne au Maroc",
    description:
      "La première plateforme e-commerce marocaine offrant des produits de qualité avec livraison rapide dans tout le Maroc.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zidni Store - E-Commerce Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zidni Store - Votre Marketplace en Ligne au Maroc",
    description:
      "La première plateforme e-commerce marocaine offrant des produits de qualité avec livraison rapide.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebsiteSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema()),
          }}
        />
      </head>
      <body
        className={`${cairo.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
