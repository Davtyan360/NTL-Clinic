import { locales, hreflang, defaultLocale, type Locale, type Dictionary } from "./i18n";
import { SITE_URL, site, mapsUrl } from "./site";

/** hreflang map: every language version + x-default */
export function languageAlternates(absolute = false) {
  const base = absolute ? SITE_URL : "";
  const languages: Record<string, string> = {};
  for (const l of locales) languages[hreflang[l]] = `${base}/${l}`;
  languages["x-default"] = `${base}/${defaultLocale}`;
  return languages;
}

const serviceKeys = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"] as const;
const faqKeys = ["1", "2", "3", "4", "5"] as const;

/** schema.org structured data (JSON-LD) for Google rich results */
export function buildJsonLd(lang: Locale, d: Dictionary) {
  const pageUrl = `${SITE_URL}/${lang}`;
  const clinicId = `${SITE_URL}/#clinic`;
  const t = (k: string) => d[k as keyof Dictionary];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": clinicId,
        name: site.name,
        alternateName: [site.legalName, "NTL", "ԷՆ ՏԵ ԷԼ ատամնաբուժարան", "Стоматологическая клиника «ЭН ТЕ ЭЛ»"],
        description: d["seo.description"],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.jpg`, width: 480, height: 480 },
        medicalSpecialty: "Dentistry",
        knowsAbout: serviceKeys.map((s) => t(`${s}.t`)),
        slogan: d["hero.title"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phone,
          contactType: "appointments",
          areaServed: "AM",
        },
        image: [`${SITE_URL}/images/logo.jpg`, `${pageUrl}/opengraph-image/main`],
        telephone: site.phone,
        foundingDate: site.foundingYear,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street[lang],
          addressLocality: site.address.locality[lang],
          addressRegion: site.address.region[lang],
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        hasMap: mapsUrl,
        areaServed: { "@type": "City", name: site.address.locality[lang] },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: site.opens,
            closes: site.closes,
          },
        ],
        availableService: serviceKeys.map((s) => ({
          "@type": "MedicalProcedure",
          name: t(`${s}.t`),
          description: t(`${s}.d`),
        })),
        sameAs: [site.facebook, site.spyur],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: site.name,
        publisher: { "@id": clinicId },
        inLanguage: locales.map((l) => hreflang[l]),
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: d["seo.title"],
        description: d["seo.description"],
        inLanguage: hreflang[lang],
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": clinicId },
        primaryImageOfPage: `${pageUrl}/opengraph-image/main`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#hero-title", "#hero-lead", ".about__lead", ".faq__item"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: hreflang[lang],
        mainEntity: faqKeys.map((n) => ({
          "@type": "Question",
          name: t(`faq.q${n}`),
          acceptedAnswer: { "@type": "Answer", text: t(`faq.a${n}`) },
        })),
      },
    ],
  };
}
