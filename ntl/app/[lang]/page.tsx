import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale, getDictionary, type Dictionary } from "@/lib/i18n";
import { site, mapsUrl, mapsEmbedUrl } from "@/lib/site";
import { buildJsonLd } from "@/lib/seo";
import Header from "@/components/Header";
import OpenStatus from "@/components/OpenStatus";
import HoursTable from "@/components/HoursTable";
import Reveal from "@/components/Reveal";
import { PhoneIcon, HeartIcon, FacebookIcon, PinIcon, ClockIcon, serviceIcons } from "@/components/Icons";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = (k: string) => d[k as keyof Dictionary];
  const hours = `${site.opens}–${site.closes}`;
  const tel = `tel:${site.phone}`;

  const jsonLd = JSON.stringify(buildJsonLd(lang, d)).replace(/</g, "\\u003c");

  const hourRows = [
    { day: 1, label: d["d.mon"], value: hours },
    { day: 2, label: d["d.tue"], value: hours },
    { day: 3, label: d["d.wed"], value: hours },
    { day: 4, label: d["d.thu"], value: hours },
    { day: 5, label: d["d.fri"], value: hours },
    { day: 6, label: d["d.sat"], value: hours },
    { day: 0, label: d["d.sun"], value: d["d.closed"] },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a href="#main" className="skip">{d["skip"]}</a>

      <Header
        lang={lang}
        labels={{
          sub: d["brand.sub"],
          about: d["nav.about"],
          services: d["nav.services"],
          kids: d["nav.kids"],
          faq: d["nav.faq"],
          contact: d["nav.contact"],
          book: d["nav.book"],
        }}
      />

      <main id="main">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__content">
              <h1 id="hero-title" className="hero__h1">
                <span className="eyebrow">{d["hero.eyebrow"]}</span>{" "}
                <span className="hero__title">{d["hero.title"]}</span>
              </h1>
              <p className="lead" id="hero-lead">{d["hero.text"]}</p>
              <div className="hero__ctas">
                <a href={tel} className="btn btn--primary btn--lg">
                  <PhoneIcon />
                  <span>{d["hero.call"]}</span>
                </a>
                <a href="#services" className="btn btn--ghost btn--lg">{d["hero.services"]}</a>
              </div>
              <OpenStatus open={d["hero.open"]} closed={d["hero.closed"]} hours={d["hero.hours"]} />
            </div>

            <div className="hero__visual" aria-hidden="true">
              <div className="hero__ring" />
              <div className="hero__card">
                <Image src="/images/logo.jpg" alt="" width={320} height={320} priority />
              </div>
              <div className="float float--1">
                <strong>{site.foundingYear}</strong>
                <span>{d["hero.badge1"]}</span>
              </div>
              <div className="float float--2">
                <HeartIcon />
                <span>{d["hero.badge2"]}</span>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats" aria-label={d["nav.about"]}>
          <div className="container stats__grid">
            <div className="stat"><strong>{site.foundingYear}</strong><span>{d["stats.founded"]}</span></div>
            <div className="stat"><strong>{d["stats.daysNum"]}</strong><span>{d["stats.days"]}</span></div>
            <div className="stat"><strong>{hours}</strong><span>{d["stats.hours"]}</span></div>
            <div className="stat"><strong>{d["stats.allNum"]}</strong><span>{d["stats.all"]}</span></div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="container about__grid">
            <div>
              <p className="eyebrow">{d["about.eyebrow"]}</p>
              <h2 id="about-title">{d["about.title"]}</h2>
            </div>
            <div className="about__text">
              <p className="about__lead">{d["about.lead"]}</p>
              <p>{d["about.p1"]}</p>
              <p>{d["about.p2"]}</p>
              <ul className="checks">
                <li>{d["about.c1"]}</li>
                <li>{d["about.c2"]}</li>
                <li>{d["about.c3"]}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">{d["services.eyebrow"]}</p>
              <h2 id="services-title">{d["services.title"]}</h2>
              <p className="section__sub">{d["services.sub"]}</p>
            </div>
            <div className="cards">
              {serviceIcons.map((icon, i) => (
                <article className="card" key={i}>
                  <div className="card__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">{icon}</svg>
                  </div>
                  <h3>{t(`s${i + 1}.t`)}</h3>
                  <p>{t(`s${i + 1}.d`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* KIDS */}
        <section className="section kids" id="kids" aria-labelledby="kids-title">
          <div className="container kids__grid">
            <div className="kids__art" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="92" fill="#fff" opacity=".08" />
                <path d="M62 50c-16 0-26 13-26 29 0 19 10 29 13 48 3 17 6 39 16 39s12-19 16-35c2-7 5-10 13-10s11 3 13 10c4 16 7 35 16 35s13-22 16-39c3-19 13-29 13-48 0-16-10-29-26-29-13 0-19 6-32 6s-19-6-32-6z" fill="#fff" />
                <circle cx="82" cy="92" r="6" fill="#14235f" />
                <circle cx="118" cy="92" r="6" fill="#14235f" />
                <path d="M84 110c9 10 23 10 32 0" stroke="#b3232a" strokeWidth="5" fill="none" strokeLinecap="round" />
                <circle cx="70" cy="106" r="6" fill="#f4a3a8" opacity=".7" />
                <circle cx="130" cy="106" r="6" fill="#f4a3a8" opacity=".7" />
              </svg>
            </div>
            <div>
              <p className="eyebrow eyebrow--light">{d["kids.eyebrow"]}</p>
              <h2 id="kids-title">{d["kids.title"]}</h2>
              <p className="kids__text">{d["kids.text"]}</p>
              <ul className="checks checks--light">
                <li>{d["kids.c1"]}</li>
                <li>{d["kids.c2"]}</li>
                <li>{d["kids.c3"]}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="section why" aria-labelledby="why-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">{d["why.eyebrow"]}</p>
              <h2 id="why-title">{d["why.title"]}</h2>
            </div>
            <div className="why__grid">
              {[1, 2, 3, 4].map((n) => (
                <div className="why__item" key={n}>
                  <span className="why__num">0{n}</span>
                  <h3>{t(`w${n}.t`)}</h3>
                  <p>{t(`w${n}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="section steps" aria-labelledby="steps-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">{d["steps.eyebrow"]}</p>
              <h2 id="steps-title">{d["steps.title"]}</h2>
            </div>
            <ol className="steps__list">
              {[1, 2, 3].map((n) => (
                <li key={n}>
                  <span>{n}</span>
                  <h3>{t(`st${n}.t`)}</h3>
                  <p>{t(`st${n}.d`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">{d["faq.eyebrow"]}</p>
              <h2 id="faq-title">{d["faq.title"]}</h2>
            </div>
            <div className="faq__list">
              {[1, 2, 3, 4, 5].map((n) => (
                <details className="faq__item" key={n} open={n === 1}>
                  <summary><h3 className="faq__q">{t(`faq.q${n}`)}</h3></summary>
                  <p>{t(`faq.a${n}`)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact__grid">
            <div className="contact__info">
              <p className="eyebrow">{d["contact.eyebrow"]}</p>
              <h2 id="contact-title">{d["contact.title"]}</h2>
              <p className="section__sub">{d["contact.sub"]}</p>

              <address className="info" style={{ fontStyle: "normal" }}>
                <div className="info__row">
                  <div className="info__icon"><PinIcon /></div>
                  <div>
                    <small>{d["contact.addrLabel"]}</small>
                    <a href={mapsUrl} target="_blank" rel="noopener"><strong>{d["contact.addr"]}</strong></a>
                  </div>
                </div>
                <div className="info__row">
                  <div className="info__icon"><PhoneIcon /></div>
                  <div>
                    <small>{d["contact.phoneLabel"]}</small>
                    <a href={tel}><strong>{site.phoneDisplay}</strong></a>
                  </div>
                </div>
                <div className="info__row">
                  <div className="info__icon"><ClockIcon /></div>
                  <div>
                    <small>{d["contact.hoursLabel"]}</small>
                    <HoursTable rows={hourRows} />
                  </div>
                </div>
              </address>

              <div className="contact__ctas">
                <a href={tel} className="btn btn--primary btn--lg">{d["contact.call"]}</a>
                <a href={site.facebook} target="_blank" rel="noopener" className="btn btn--ghost btn--lg">
                  <FacebookIcon />
                  Facebook
                </a>
              </div>
            </div>

            <div className="map">
              <iframe
                title={`${site.name} — ${d["contact.addr"]}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a className="map__link" href={mapsUrl} target="_blank" rel="noopener">{d["map.open"]} ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="brand brand--footer">
            <Image src="/images/logo.jpg" alt="" className="brand__logo" width={44} height={44} />
            <span className="brand__text">
              <strong>{site.name}</strong>
              <small>{d["footer.addr"]}</small>
            </span>
          </div>
          <p className="footer__copy">
            © {new Date().getFullYear()} {site.name}. {d["footer.rights"]}
          </p>
        </div>
      </footer>

      <a href={tel} className="fab" aria-label={d["hero.call"]}>
        <PhoneIcon />
      </a>

      <Reveal />
    </>
  );
}
