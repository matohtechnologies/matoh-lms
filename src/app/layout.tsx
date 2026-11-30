import type { Metadata, Viewport } from "next";
import { getLocale } from "next-intl/server";
import LocaleProvider from "@/components/providers/locale-provider";
import SessionProvider from "@/components/providers/session-provider";
import { DynamicAlertProvider } from "@/components/ui/dynamic-alert-provider";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { FloatingActionDock } from "@/components/ui/floating-action-dock";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0e7485" },
    { media: "(prefers-color-scheme: dark)", color: "#072830" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://www.matohtechnologies.com"),
  title: {
    default: "Matoh Technologies — Pelatihan & Pembelajaran Digital",
    template: "%s | Matoh Technologies",
  },
  description:
    "Platform pelatihan digital marketing, inovasi bisnis, dan analisis keputusan untuk UMKM & akademisi. Daftar kursus sekarang di Matoh Technologies!",
  keywords: ["matoh technologies", "pelatihan digital marketing", "kursus umkm", "mcdm ahp ism", "design thinking", "riset bisnis", "literasi digital"],
  authors: [{ name: "PT. Matoh Technologies Indonesia" }],
  creator: "PT. Matoh Technologies Indonesia",
  alternates: {
    canonical: "/",
    languages: {
      id: "/",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://www.matohtechnologies.com",
    title: "PT. Matoh Technologies Indonesia — Make You Ready on Digital",
    description:
      "Pusat pembelajaran penerapan teknologi digital terbaik bagi pelaku usaha (UMKM), akademisi, dan peserta didik.",
    siteName: "Matoh Technologies",
    images: [
      {
        url: "/images/matoh-logo-v2.png",
        width: 512,
        height: 512,
        alt: "PT. Matoh Technologies Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT. Matoh Technologies Indonesia",
    description: "Make You Ready on Digital — Empowering Innovation, Transforming the Future",
    images: ["/images/matoh-logo-v2.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/matoh-logo-v2.png",
    shortcut: "/images/matoh-logo-v2.png",
    apple: "/images/matoh-logo-v2.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <head>
        <OrganizationJsonLd />
      </head>
      <body className="font-sans antialiased">
        <LocaleProvider initialLocale={locale}>
          <SessionProvider>
            <DynamicAlertProvider>
              {children}
              <FloatingActionDock />
            </DynamicAlertProvider>
          </SessionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
