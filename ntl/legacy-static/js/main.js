(function () {
  "use strict";

  var LANGS = ["hy", "ru", "en"];
  var STORAGE_KEY = "ntl-lang";
  var currentLang = "hy";

  /* ---------- Language ---------- */
  function detectLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl && LANGS.indexOf(fromUrl) > -1) return fromUrl;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) > -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || "hy").slice(0, 2).toLowerCase();
    if (nav === "ru") return "ru";
    if (nav === "en") return "en";
    return "hy";
  }

  function t(key) {
    var dict = window.I18N[currentLang] || {};
    return dict[key] != null ? dict[key] : (window.I18N.en[key] || "");
  }

  function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t("meta.title");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      var active = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active);
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    updateStatus();
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ---------- Open / closed status (Yerevan time, UTC+4) ---------- */
  function yerevanNow() {
    var now = new Date();
    var utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + 4 * 3600000);
  }

  function updateStatus() {
    var d = yerevanNow();
    var day = d.getDay();
    var mins = d.getHours() * 60 + d.getMinutes();
    var open = day !== 0 && mins >= 9 * 60 + 30 && mins < 20 * 60 + 30;

    var status = document.getElementById("status");
    status.classList.toggle("is-open", open);
    status.classList.toggle("is-closed", !open);
    document.getElementById("statusText").textContent = t(open ? "hero.open" : "hero.closed");

    document.querySelectorAll("#hoursTable tr").forEach(function (tr) {
      tr.classList.toggle("is-today", Number(tr.getAttribute("data-day")) === day);
    });
  }
  setInterval(updateStatus, 60000);

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  function closeMenu() {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  burger.addEventListener("click", function () {
    var open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  window.addEventListener("resize", function () { if (window.innerWidth > 960) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------- Header shadow ---------- */
  var header = document.querySelector(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".section__head, .card, .why__item, .steps__list li, .about__grid > *, .kids__grid > *, .contact__grid > *");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  setLang(detectLang());
})();
