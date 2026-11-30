/* Language, navigation, footer and small shared helpers. */
(function () {
  const LANGS = ["pl", "en", "ru"];

  function readLang() {
    const q = new URLSearchParams(location.search).get("lang");
    const saved = localStorage.getItem("erian-lang");
    return LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : "pl";
  }

  let lang = readLang();

  function t(key) {
    const table = (window.I18N && (window.I18N[lang] || window.I18N.pl)) || {};
    const fallback = (window.I18N && window.I18N.pl) || {};
    return table[key] != null ? table[key] : fallback[key] != null ? fallback[key] : key;
  }

  const META = {
    index: {
      pl: ["Erian — grafik / graphic designer", "Portfolio grafika: identyfikacja, druk, opakowania, 3D i plakaty. Oleksandr Chechverinov, Warszawa."],
      en: ["Erian — graphic designer", "Graphic design portfolio: identity, print, packaging, 3D and posters. Oleksandr Chechverinov, Warsaw."],
      ru: ["Erian — графический дизайнер", "Портфолио графического дизайнера: айдентика, печать, упаковка, 3D и плакаты. Олександр Чечверинов, Варшава."]
    },
    works: {
      pl: ["Prace — Oleksandr Chechverinov", "Wybrane prace: branding, druk, opakowania, 3D i plakaty."],
      en: ["Works — Oleksandr Chechverinov", "Selected works: branding, print, packaging, 3D and posters."],
      ru: ["Работы — Олександр Чечверинов", "Избранные работы: брендинг, печать, упаковка, 3D и плакаты."]
    },
    services: {
      pl: ["Usługi — Oleksandr Chechverinov", "Logo, social media, druk, opakowania, retusz, 3D i skład."],
      en: ["Services — Oleksandr Chechverinov", "Logo, social media, print, packaging, retouching, 3D and layout."],
      ru: ["Услуги — Олександр Чечверинов", "Логотип, соцсети, печать, упаковка, ретушь, 3D и вёрстка."]
    },
    about: {
      pl: ["O mnie — Oleksandr Chechverinov", "Grafik z Warszawy. Wzornictwo, typografia, fotografia i 3D."],
      en: ["About — Oleksandr Chechverinov", "Graphic designer in Warsaw. Design, typography, photography and 3D."],
      ru: ["Обо мне — Олександр Чечверинов", "Графический дизайнер из Варшавы. Дизайн, типографика, фотография и 3D."]
    },
    contact: {
      pl: ["Kontakt — Oleksandr Chechverinov", "Napisz brief: dyzainbych@gmail.com, +48 883 498 370."],
      en: ["Contact — Oleksandr Chechverinov", "Send a brief: dyzainbych@gmail.com, +48 883 498 370."],
      ru: ["Контакты — Олександр Чечверинов", "Напиши бриф: dyzainbych@gmail.com, +48 883 498 370."]
    },
    cv: {
      pl: ["CV — Oleksandr Chechverinov", "CV grafika w wersji polskiej, angielskiej i rosyjskiej."],
      en: ["CV — Oleksandr Chechverinov", "Graphic designer CV in Polish, English and Russian."],
      ru: ["CV — Олександр Чечверинов", "CV графического дизайнера на польском, английском и русском."]
    },
    project: {
      pl: ["Projekt — Oleksandr Chechverinov", "Wybrany projekt z portfolio."],
      en: ["Project — Oleksandr Chechverinov", "A selected portfolio project."],
      ru: ["Проект — Олександр Чечверинов", "Избранный проект портфолио."]
    }
  };

  const page = (document.body && document.body.dataset.page) || "index";

  function navLink(href, key, active) {
    return `<a href="${href}"${active ? ' aria-current="page"' : ""} data-i18n="${key}">${t(key)}</a>`;
  }

  function renderChrome() {
    const nav = document.getElementById("nav");
    if (nav) {
      const activeWorks = page === "works" || page === "project";
      nav.className = "nav";
      nav.innerHTML =
        `<a class="brand" href="index.html">Erian<small>${t("brand.role")}</small></a>` +
        `<nav aria-label="Menu">` +
        navLink("works.html", "nav.works", activeWorks) +
        navLink("services.html", "nav.services", page === "services") +
        navLink("about.html", "nav.about", page === "about") +
        navLink("contact.html", "nav.contact", page === "contact") +
        navLink("cv.html", "nav.cv", page === "cv") +
        `</nav>` +
        `<div class="lang" role="group" aria-label="Language">` +
        LANGS.map(l => `<button type="button" data-lang="${l}" class="${l === lang ? "on" : ""}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("") +
        `</div>`;
      nav.querySelectorAll("[data-lang]").forEach(btn => {
        btn.addEventListener("click", () => applyLang(btn.dataset.lang));
      });
    }

    const foot = document.getElementById("foot");
    if (foot) {
      foot.className = "foot";
      foot.innerHTML =
        `<div class="wrap foot__in">` +
        `<div><div class="foot__name">Oleksandr Chechverinov</div><div class="foot__meta">${t("foot.role")}</div></div>` +
        `<div class="foot__meta" style="text-align:right">` +
        `<a href="mailto:dyzainbych@gmail.com">dyzainbych@gmail.com</a><br>` +
        `<a href="tel:+48883498370">+48 883 498 370</a><br>` +
        `${t("foot.rights")}` +
        `</div></div>`;
    }
  }

  function applyLang(next, updateUrl) {
    if (!LANGS.includes(next)) next = "pl";
    lang = next;
    localStorage.setItem("erian-lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.innerHTML = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-tags]").forEach(el => {
      el.innerHTML = t(el.getAttribute("data-tags")).split("|").map(x => `<span class="tag">${x}</span>`).join("");
    });

    const m = META[page] && META[page][lang];
    if (m) {
      document.title = m[0];
      const d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute("content", m[1]);
    }

    renderChrome();

    if (updateUrl !== false) {
      const u = new URL(location.href);
      if (lang === "pl") u.searchParams.delete("lang");
      else u.searchParams.set("lang", lang);
      history.replaceState({}, "", u);
    }

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach(el => io.observe(el));
  }

  window.SITE = {
    LANGS,
    get lang() { return lang; },
    t,
    applyLang,
    observeReveals
  };

  applyLang(lang, false);
  observeReveals();
})();
