import type { Metadata, Viewport } from "next";
import { Nunito, Onest } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "@/components/layout/Providers";
import { ShapeDefs } from "@/components/ui/Shapes";
import { site } from "@/config/site";
import { dictionaries } from "@/i18n";
import { asset } from "@/lib/asset";
import { bootScript } from "@/lib/prefs-shared";
import "./globals.css";

// cyrillic-ext содержит казахские буквы Ә Ғ Қ Ң Ө Ұ Ү Һ
const onest = Onest({
  variable: "--font-onest",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  display: "swap",
});
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  display: "swap",
});

const { kk, ru } = dictionaries;
// Полный адрес сайта без косой черты на конце. Его подставляет workflow.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: kk.meta.title,
  description: kk.meta.description,
  alternates: siteUrl ? { canonical: `${siteUrl}/` } : undefined,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${kk.meta.title} | ${ru.meta.title}`,
    description: kk.meta.description,
    locale: "kk_KZ",
    alternateLocale: "ru_RU",
    url: siteUrl ? `${siteUrl}/` : undefined,
    images: siteUrl
      ? [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: site.name }]
      : undefined,
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }],
    apple: asset("/apple-touch-icon.png"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1455FF",
  colorScheme: "only light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: site.name,
  telephone: "+77000808553",
  address: { "@type": "PostalAddress", streetAddress: kk.contacts.address },
  ...(siteUrl ? { url: `${siteUrl}/` } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="kk" className={`${onest.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <ShapeDefs />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
