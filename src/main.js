import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/views.css";
import "./styles/responsive.css";

import { getInitialLanguage, applyLanguage, t } from "./i18n/language.js";
import { renderHeader, wireHeader } from "./components/header.js";
import { renderHero } from "./components/hero.js";
import { renderAudiences, renderFeatures, renderAbout } from "./components/sections.js";
import { renderFooter } from "./components/footer.js";
import { currentRoute, routeView } from "./router.js";

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
    // Offline support is optional — the site keeps working without it.
  });
}

let lang = getInitialLanguage();

function renderStatic() {
  applyLanguage(lang);
  renderHeader(document.querySelector("#site-header"), lang);
  renderHero(document.querySelector("#hero"), lang);
  renderAudiences(document.querySelector("#audiences-content"), lang);
  renderFeatures(document.querySelector("#features-content"), lang);
  renderAbout(document.querySelector("#about-content"), lang);
  renderFooter(document.querySelector("#site-footer"), lang);

  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", t(lang, "meta.description"));

  wireHeader(document.querySelector("#site-header"), () => {
    lang = lang === "ar" ? "en" : "ar";
    renderStatic();
    routeView(currentRoute(), lang);
  });
}

window.addEventListener("hashchange", () => routeView(currentRoute(), lang));

renderStatic();
routeView(currentRoute(), lang);
registerServiceWorker();
