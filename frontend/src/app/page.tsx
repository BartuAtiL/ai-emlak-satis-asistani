import type { Metadata } from "next";
import { CreavaLanding } from "@/components/creava/CreavaLanding";
import { SITE_URL } from "@/lib/creava/data";

const title = "CREAVA — Tasarımlarınızı Gerçek Ürünlere Dönüştürün";
const description =
  "Tasarımlarınızı yükleyin, talebi doğrulayın ve üretim, stok veya kargo endişesi olmadan her satıştan kazanın. Bağımsız tasarımcılar için erken erişim.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "CREAVA",
    "tasarımdan ürüne",
    "tasarımcılar için moda",
    "talep üzerine moda",
    "bağımsız tasarımcı",
    "erken erişim",
  ],
  authors: [{ name: "CREAVA" }],
  creator: "CREAVA",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "CREAVA",
    title,
    description,
    images: [
      {
        url: "/og-creava.svg",
        width: 1200,
        height: 630,
        alt: "CREAVA — Tasarımlarınızı Gerçek Ürünlere Dönüştürün",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-creava.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  return <CreavaLanding />;
}
