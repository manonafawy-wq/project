import { t } from "../i18n/language.js";

export function renderFooter(root, lang) {
  root.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="brand-name">${t(lang, "brand")}</span>
        <p class="footer-tagline">${t(lang, "footer.tagline")}</p>
      </div>
      <nav class="footer-nav" aria-label="${t(lang, "brand")}">
        <a href="#home">${t(lang, "nav.home")}</a>
        <a href="#library">${t(lang, "nav.library")}</a>
        <a href="#databases">${t(lang, "nav.databases")}</a>
        <a href="#tools">${t(lang, "nav.tools")}</a>
        <a href="#about">${t(lang, "nav.about")}</a>
        <a href="#admin">${t(lang, "admin.title")}</a>
      </nav>
      <p class="footer-note">${t(lang, "footer.note")}</p>
    </div>
  `;
}
