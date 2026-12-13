import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { languageAlternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return locales.map((l) => ({
    url: `${SITE_URL}/${l}`,
    lastModified,
    changeFrequency: "monthly",
    priority: l === "hy" ? 1 : 0.9,
    alternates: { languages: languageAlternates(true) },
    images: [`${SITE_URL}/images/logo.jpg`],
  }));
}
