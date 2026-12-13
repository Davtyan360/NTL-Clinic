"use client";

import { useEffect } from "react";

const SELECTOR =
  ".section__head, .card, .why__item, .steps__list li, .faq__item, .about__grid > *, .kids__grid > *, .contact__grid > *";

/** Adds a gentle fade-in on scroll. Content is fully visible without JS (good for crawlers). */
export default function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("js-reveal");
    const els = document.querySelectorAll<HTMLElement>(SELECTOR);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
