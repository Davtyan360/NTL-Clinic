import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NTL Dental Clinic",
    short_name: "NTL Dental",
    description: "Dental clinic for adults and children in Yerevan — 38 Komitas Ave. Since 2006.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#14235f",
    lang: "hy",
    categories: ["health", "medical"],
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
