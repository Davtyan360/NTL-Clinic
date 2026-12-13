import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const size = { width: 1200, height: 630 };

/** Localized alt text per language (og:image:alt / twitter:image:alt) */
export async function generateImageMetadata({ params }: { params: { lang: string } | Promise<{ lang: string }> }) {
  const { lang } = await params;
  const d = getDictionary(hasLocale(lang) ? lang : "hy");
  return [{ id: "main", alt: d["seo.ogAlt"], size, contentType: "image/png" }];
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "hy";
  const d = getDictionary(lang);

  const [logo, armenian, manropeBold, manropeMedium] = await Promise.all([
    readFile(join(process.cwd(), "public/images/logo.jpg")),
    readFile(join(process.cwd(), "assets/fonts/Noto_Sans_Armenian_wght_800.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Manrope_wght_800.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Manrope_wght_500.ttf")),
  ]);
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #ffffff 0%, #eef1fa 60%, #fbeeee 100%)",
          fontFamily: "Manrope, NotoArmenian",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 80px", width: 740 }}>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: "#b3232a", letterSpacing: 2, textTransform: "uppercase" }}>
            {d["hero.eyebrow"]}
          </div>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 800, color: "#0b1540", lineHeight: 1.1, marginTop: 24 }}>
            {d["hero.title"]}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: "#5d6580", marginTop: 32 }}>
            {d["contact.addr"]}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              background: "#b3232a",
              color: "#fff",
              fontSize: 30,
              fontWeight: 800,
              padding: "16px 32px",
              borderRadius: 999,
              alignSelf: "flex-start",
            }}
          >
            {site.phoneDisplay}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
          <div
            style={{
              display: "flex",
              width: 380,
              height: 380,
              borderRadius: 999,
              background: "#fff",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 30px 60px -20px rgba(20,35,95,.3)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={270} height={270} alt="" />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, display: "flex" }}>
          <div style={{ flex: 1, background: "#14235f" }} />
          <div style={{ flex: 1, background: "#b3232a" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manropeBold, weight: 800, style: "normal" },
        { name: "Manrope", data: manropeMedium, weight: 500, style: "normal" },
        { name: "NotoArmenian", data: armenian, weight: 800, style: "normal" },
        { name: "NotoArmenian", data: armenian, weight: 500, style: "normal" },
      ],
    }
  );
}
