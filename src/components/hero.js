import { t } from "../i18n/language.js";

export function renderHero(root, lang) {
  root.innerHTML = `
    <p class="hero-badge">${t(lang, "hero.badge")}</p>
    <h1 class="hero-title">${t(lang, "hero.title")}</h1>
    <p class="hero-subtitle">${t(lang, "hero.subtitle")}</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="#library">${t(lang, "hero.ctaPrimary")}</a>
      <a class="btn btn-ghost" href="#student">${t(lang, "hero.ctaSecondary")}</a>
    </div>
  `;
}
