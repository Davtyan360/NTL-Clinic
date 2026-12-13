# NTL Dental Clinic — website

Next.js 16 (App Router), static pages per language: `/hy` (default), `/ru`, `/en`.

## Run
npm install
npm run dev            # http://localhost:3000
npm run build && npm start

## Before going live
1. Copy `.env.example` to `.env.local` (or set in hosting) and set `NEXT_PUBLIC_SITE_URL` to the real domain.
2. Google Search Console → add property → HTML tag → put the code in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, click Verify.
3. Submit `https://YOUR-DOMAIN/sitemap.xml` in Search Console.

## Where things are
- Texts (all 3 languages): `lib/dictionaries/{hy,ru,en}.json`
- Clinic facts (phone, address, hours): `lib/site.ts`
- SEO structured data: `lib/seo.ts`; meta tags: `app/[lang]/layout.tsx`
- Page sections: `app/[lang]/page.tsx`; styles: `app/globals.css`
- Images (stored locally): `public/images/`
- Old static HTML version: `legacy-static/`
- SEO audit report: `reports/`
