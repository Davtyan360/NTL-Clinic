export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ntldental.am").replace(/\/$/, "");

export const site = {
  name: "NTL Dental Clinic",
  legalName: "«ԷՆ ՏԵ ԷԼ» ատամնաբուժարան",
  phone: "+37410221812",
  phoneDisplay: "+374 10 22 18 12",
  foundingYear: "2006",
  facebook: "https://www.facebook.com/NTLdentalclinic/",
  spyur: "https://www.spyur.am/en/companies/ntl-dental-clinic/80542/",
  address: {
    street: { hy: "Կոմիտասի պող. 38", ru: "пр. Комитаса 38", en: "38 Komitas Ave" },
    locality: { hy: "Երևան", ru: "Ереван", en: "Yerevan" },
    region: { hy: "Արաբկիր", ru: "Арабкир", en: "Arabkir" },
    postalCode: "0051",
    country: "AM",
  },
  mapsQuery: "Komitas Ave 38, Yerevan 0051, Armenia",
  opens: "09:30",
  closes: "20:30",
  // Mon..Sat (0 = Sunday)
  workDays: [1, 2, 3, 4, 5, 6],
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;
