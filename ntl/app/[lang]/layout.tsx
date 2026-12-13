import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Manrope, Noto_Sans_Armenian } from "next/font/google";
import { locales, hasLocale, getDictionary, hreflang, ogLocale } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";
import { SITE_URL, site } from "@/lib/site";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const armenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-armenian",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14235f",
  colorScheme: "light",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  const url = `${SITE_URL}/${lang}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d["seo.title"], template: `%s | ${site.name}` },
    description: d["seo.description"],
    keywords: d["seo.keywords"].split(",").map((k) => k.trim()),
    applicationName: site.name,
    authors: [{ name: site.name, url: SITE_URL }],
    creator: site.name,
    publisher: site.name,
    category: "health",
    classification: "Dental clinic",
    referrer: "origin-when-cross-origin",
    alternates: {
      canonical: url,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: d["seo.title"],
      description: d["seo.description"],
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      countryName: "Armenia",
      phoneNumbers: [site.phoneDisplay],
    },
    twitter: {
      card: "summary_large_image",
      title: d["seo.title"],
      description: d["seo.description"],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : undefined,
    },
    formatDetection: { telephone: false, email: false, address: false },
    appleWebApp: { capable: true, title: "NTL Dental", statusBarStyle: "default" },
    other: {
      "geo.region": "AM-ER",
      "geo.placename": site.address.locality[lang],
      "business:contact_data:street_address": site.address.street[lang],
      "business:contact_data:locality": site.address.locality[lang],
      "business:contact_data:postal_code": site.address.postalCode,
      "business:contact_data:country_name": "Armenia",
      "business:contact_data:phone_number": site.phoneDisplay,
      "business:contact_data:website": SITE_URL,
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={hreflang[lang]} className={`${manrope.variable} ${armenian.variable}`}>
      <body>{children}</body>
    </html>
  );
}
