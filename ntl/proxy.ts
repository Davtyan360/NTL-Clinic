import { NextResponse, type NextRequest } from "next/server";

const locales = ["hy", "ru", "en"];
const defaultLocale = "hy";

function pickLocale(req: NextRequest): string {
  const cookie = req.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && locales.includes(cookie)) return cookie;
  const header = req.headers.get("accept-language") || "";
  const prefs = header
    .split(",")
    .map((p) => {
      const [tag, q] = p.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const p of prefs) if (locales.includes(p.lang)) return p.lang;
  return defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${pathname === "/" ? "" : pathname}`;
  // 307: temporary, so Google keeps indexing each language URL itself
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip Next internals, API, and any file with an extension (sitemap.xml, robots.txt, images, icons…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
