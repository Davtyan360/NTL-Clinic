"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { locales, langLabel, langName, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Labels = { sub: string; about: string; services: string; kids: string; faq: string; contact: string; book: string };

export default function Header({ lang, labels }: { lang: Locale; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onResize = () => window.innerWidth > 1180 && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => setOpen(false);
  const remember = (l: Locale) => {
    document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header__inner">
        <Link href={`/${lang}`} className="brand" aria-label={site.name}>
          <Image src="/images/logo.jpg" alt={`${site.name} logo`} className="brand__logo" width={48} height={48} priority />
          <span className="brand__text">
            <strong>NTL</strong>
            <small>{labels.sub}</small>
          </span>
        </Link>

        <nav className={`nav${open ? " is-open" : ""}`} id="nav" aria-label="Main">
          <a href="#about" onClick={close}>{labels.about}</a>
          <a href="#services" onClick={close}>{labels.services}</a>
          <a href="#kids" onClick={close}>{labels.kids}</a>
          <a href="#faq" onClick={close}>{labels.faq}</a>
          <a href="#contact" onClick={close}>{labels.contact}</a>
          <a href={`tel:${site.phone}`} className="btn btn--primary nav__cta" onClick={close}>{labels.book}</a>
        </nav>

        <div className="header__actions">
          <div className="lang" role="group" aria-label="Language">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                hrefLang={l}
                lang={l}
                title={langName[l]}
                aria-current={l === lang ? "true" : undefined}
                className={l === lang ? "is-active" : undefined}
                onClick={() => remember(l)}
              >
                {langLabel[l]}
              </Link>
            ))}
          </div>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
