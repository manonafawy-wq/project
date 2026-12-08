import { t } from "../i18n/language.js";

export function renderAudiences(root, lang) {
  const paths = ["student", "researcher", "professional"];
  root.innerHTML = `
    <h2 class="section-title">${t(lang, "audiences.heading")}</h2>
    <p class="section-lead">${t(lang, "audiences.lead")}</p>
    <div class="audience-grid">
      ${paths
        .map(
          (path) => `
        <article class="audience-card">
          <h3>${t(lang, `audiences.${path}.title`)}</h3>
          <p>${t(lang, `audiences.${path}.description`)}</p>
          <a class="card-link" href="#${path === "student" ? "student" : path === "researcher" ? "library" : "tools"}">${t(lang, `audiences.${path}.link`)}</a>
        </article>`
        )
        .join("")}
    </div>
  `;
}

export function renderFeatures(root, lang) {
  root.innerHTML = `
    <h2 class="section-title">${t(lang, "features.heading")}</h2>
    <p class="section-lead">${t(lang, "features.lead")}</p>
    <div class="feature-grid">
      ${t(lang, "features.items")
        .map(
          (item) => `
        <article class="feature-card">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>`
        )
        .join("")}
    </div>
  `;
}

export function renderAbout(root, lang) {
  root.innerHTML = `
    <h2 class="section-title">${t(lang, "about.heading")}</h2>
    <p class="about-body">${t(lang, "about.body")}</p>
  `;
}

export function renderPlaceholder(root, lang, navKey) {
  root.innerHTML = `
    <h2 class="section-title">${t(lang, `nav.${navKey}`)}</h2>
    <p class="coming-soon" role="note">${t(lang, "audiences.comingSoon")}</p>
  `;
}
