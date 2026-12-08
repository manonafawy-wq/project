import { t } from "../i18n/language.js";

export function renderHeader(root, lang) {
  root.innerHTML = `
    <a class="skip-link" href="#main" data-i18n-skip>${t(lang, "nav.skip")}</a>
    <div class="container header-inner">
      <a href="#home" class="brand">
        <span class="brand-mark" aria-hidden="true">د</span>
        <span class="brand-text">
          <span class="brand-name">${t(lang, "brand")}</span>
          <span class="brand-tag">${t(lang, "brandTag")}</span>
        </span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="nav-toggle-bar" aria-hidden="true"></span>
        <span class="nav-toggle-bar" aria-hidden="true"></span>
        <span class="nav-toggle-bar" aria-hidden="true"></span>
        <span class="visually-hidden">Menu</span>
      </button>
      <nav id="primary-nav" class="primary-nav" aria-label="${t(lang, "brand")}">
        <ul class="nav-list">
          <li><a class="nav-link" href="#home" data-nav="home">${t(lang, "nav.home")}</a></li>
          <li><a class="nav-link" href="#library" data-nav="library">${t(lang, "nav.library")}</a></li>
          <li><a class="nav-link" href="#databases" data-nav="databases">${t(lang, "nav.databases")}</a></li>
          <li><a class="nav-link" href="#tools" data-nav="tools">${t(lang, "nav.tools")}</a></li>
          <li><a class="nav-link" href="#student" data-nav="student">${t(lang, "nav.student")}</a></li>
          <li><a class="nav-link" href="#opportunities" data-nav="opportunities">${t(lang, "nav.opportunities")}</a></li>
          <li><a class="nav-link" href="#about" data-nav="about">${t(lang, "nav.about")}</a></li>
        </ul>
        <button class="lang-switch" type="button" data-lang-switch aria-label="${t(lang, "langLabel")}">
          ${t(lang, "langButton")}
        </button>
      </nav>
    </div>
  `;
}

export function wireHeader(root, onLanguageSwitch) {
  const toggle = root.querySelector(".nav-toggle");
  const nav = root.querySelector(".primary-nav");

  toggle.addEventListener("click", () => {
    const open = root.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      root.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  root.querySelector("[data-lang-switch]").addEventListener("click", onLanguageSwitch);
}
