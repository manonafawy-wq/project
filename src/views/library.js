import { t } from "../i18n/language.js";
import { RESOURCES } from "../data/resources.js";
import { store } from "../store/localStore.js";

const RESOURCE_TYPES = [
  "book",
  "thesis",
  "paper",
  "journal",
  "website",
  "database",
  "repository",
  "video",
  "tool",
  "terminology",
];
const ACCESS_TYPES = ["free", "open", "freemium", "institutional", "restricted"];
const ACCESS_ORDER = { free: 0, open: 1, freemium: 2, institutional: 3, restricted: 4 };

const filters = { query: "", type: "", language: "", access: "", sort: "newest" };

function localizeResource(resource, lang, key) {
  return typeof resource[key] === "object" && resource[key] !== null
    ? resource[key][lang]
    : resource[key];
}

function getResource(id) {
  return RESOURCES.find((r) => r.id === id);
}

export function renderLibrary(root, lang) {
  root.innerHTML = `
    <h2 class="section-title">${t(lang, "library.title")}</h2>
    <p class="section-lead">${t(lang, "library.lead")}</p>
    <div class="library-layout">
      <aside class="library-filters" aria-label="${t(lang, "library.categoryLabel")}">
        <div class="filter-group">
          <label for="lib-search">${t(lang, "library.searchLabel")}</label>
          <input id="lib-search" type="search" placeholder="${t(lang, "library.searchPlaceholder")}" value="${filters.query}" />
        </div>
        <div class="filter-group">
          <label for="lib-type">${t(lang, "library.categoryLabel")}</label>
          <select id="lib-type">
            <option value="">${t(lang, "library.allCategories")}</option>
            ${RESOURCE_TYPES.map(
              (type) =>
                `<option value="${type}" ${filters.type === type ? "selected" : ""}>${t(lang, `library.typeNames.${type}`)}</option>`
            ).join("")}
          </select>
        </div>
        <div class="filter-group">
          <label for="lib-lang">${t(lang, "library.languageFilter")}</label>
          <select id="lib-lang">
            <option value="">${t(lang, "library.allLanguages")}</option>
            <option value="ar" ${filters.language === "ar" ? "selected" : ""}>${t(lang, "library.languageAr")}</option>
            <option value="en" ${filters.language === "en" ? "selected" : ""}>${t(lang, "library.languageEn")}</option>
          </select>
        </div>
        <div class="filter-group">
          <label for="lib-access">${t(lang, "library.accessLabel")}</label>
          <select id="lib-access">
            <option value="">${t(lang, "library.allAccess")}</option>
            ${ACCESS_TYPES.map(
              (a) =>
                `<option value="${a}" ${filters.access === a ? "selected" : ""}>${t(lang, `library.accessNames.${a}`)}</option>`
            ).join("")}
          </select>
        </div>
        <div class="filter-group">
          <label for="lib-sort">${t(lang, "library.sortLabel")}</label>
          <select id="lib-sort">
            <option value="newest" ${filters.sort === "newest" ? "selected" : ""}>${t(lang, "library.sortNewest")}</option>
            <option value="title" ${filters.sort === "title" ? "selected" : ""}>${t(lang, "library.sortTitle")}</option>
            <option value="access" ${filters.sort === "access" ? "selected" : ""}>${t(lang, "library.sortAccess")}</option>
          </select>
        </div>
        <button type="button" class="btn btn-soft" data-reset-filters>${t(lang, "library.reset")}</button>
      </aside>
      <div class="library-results">
        <p class="results-count" data-results-count aria-live="polite"></p>
        <div class="resource-grid" data-resource-grid></div>
      </div>
    </div>
  `;

  const grid = root.querySelector("[data-resource-grid]");
  const count = root.querySelector("[data-results-count]");

  function applyAndRender() {
    const query = filters.query.trim().toLowerCase();
    let list = RESOURCES.filter((r) => {
      if (filters.type && r.type !== filters.type) return false;
      if (filters.language && r.language !== filters.language) return false;
      if (filters.access && r.access !== filters.access) return false;
      if (!query) return true;
      const haystack = [
        localizeResource(r, lang, "title"),
        localizeResource(r, lang, "author"),
        localizeResource(r, lang, "description"),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    list.sort((a, b) => {
      if (filters.sort === "title") {
        return localizeResource(a, lang, "title").localeCompare(
          localizeResource(b, lang, "title"),
          lang === "ar" ? "ar" : "en"
        );
      }
      if (filters.sort === "access") {
        return ACCESS_ORDER[a.access] - ACCESS_ORDER[b.access];
      }
      return (b.verified || "").localeCompare(a.verified || "");
    });

    count.textContent = t(lang, "library.resultsCount").replace("{n}", String(list.length));

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">${t(lang, "library.empty")}</p>
          <p>${t(lang, "library.emptyHint")}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((r) => {
        const saved = store.getBookmarks().includes(r.id);
        return `
        <article class="resource-card">
          <div class="resource-card-head">
            <span class="badge badge-type">${t(lang, `library.typeNames.${r.type}`)}</span>
            <span class="badge badge-access-${r.access}">${t(lang, `library.accessNames.${r.access}`)}</span>
          </div>
          <h3><a href="#library/${r.id}">${localizeResource(r, lang, "title")}</a></h3>
          <p class="resource-author">${localizeResource(r, lang, "author")}</p>
          <p class="resource-desc">${localizeResource(r, lang, "description")}</p>
          <div class="resource-foot">
            <button type="button" class="btn btn-soft btn-sm" data-bookmark="${r.id}" aria-pressed="${saved}">
              ${saved ? t(lang, "library.bookmarked") : t(lang, "library.bookmarkAdd")}
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  root.querySelector("#lib-search").addEventListener("input", (e) => {
    filters.query = e.target.value;
    applyAndRender();
  });
  root.querySelector("#lib-type").addEventListener("change", (e) => {
    filters.type = e.target.value;
    applyAndRender();
  });
  root.querySelector("#lib-lang").addEventListener("change", (e) => {
    filters.language = e.target.value;
    applyAndRender();
  });
  root.querySelector("#lib-access").addEventListener("change", (e) => {
    filters.access = e.target.value;
    applyAndRender();
  });
  root.querySelector("#lib-sort").addEventListener("change", (e) => {
    filters.sort = e.target.value;
    applyAndRender();
  });
  root.querySelector("[data-reset-filters]").addEventListener("click", () => {
    filters.query = "";
    filters.type = "";
    filters.language = "";
    filters.access = "";
    filters.sort = "newest";
    const searchInput = root.querySelector("#lib-search");
    if (searchInput) searchInput.value = "";
    const typeSelect = root.querySelector("#lib-type");
    if (typeSelect) typeSelect.value = "";
    const langSelect = root.querySelector("#lib-lang");
    if (langSelect) langSelect.value = "";
    const accessSelect = root.querySelector("#lib-access");
    if (accessSelect) accessSelect.value = "";
    const sortSelect = root.querySelector("#lib-sort");
    if (sortSelect) sortSelect.value = "newest";
    applyAndRender();
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bookmark]");
    if (!btn) return;
    store.toggleBookmark(btn.dataset.bookmark);
    applyAndRender();
  });

  applyAndRender();
}

export function renderResourceDetail(root, lang, id) {
  const resource = getResource(id);
  if (!resource) {
    root.innerHTML = `
      <div class="empty-state">
        <p class="empty-title">${t(lang, "library.empty")}</p>
        <a class="btn btn-primary" href="#library">${t(lang, "library.backToLibrary")}</a>
      </div>
    `;
    return;
  }

  const saved = store.getBookmarks().includes(resource.id);
  const rows = [
    ["author", localizeResource(resource, lang, "author")],
    ["type", t(lang, `library.typeNames.${resource.type}`)],
    ["subject", localizeResource(resource, lang, "subject")],
    ["language", resource.language === "ar" ? t(lang, "library.languageAr") : t(lang, "library.languageEn")],
    ["date", resource.date || t(lang, "library.dateNA")],
    ["access", t(lang, `library.accessNames.${resource.access}`)],
    ["verified", resource.verified || t(lang, "library.dateNA")],
  ];

  root.innerHTML = `
    <a class="back-link" href="#library">← ${t(lang, "library.backToLibrary")}</a>
    <article class="resource-detail">
      <div class="resource-card-head">
        <span class="badge badge-type">${t(lang, `library.typeNames.${resource.type}`)}</span>
        <span class="badge badge-access-${resource.access}">${t(lang, `library.accessNames.${resource.access}`)}</span>
      </div>
      <h2 class="section-title">${localizeResource(resource, lang, "title")}</h2>
      <p class="resource-desc">${localizeResource(resource, lang, "description")}</p>
      <dl class="detail-grid">
        ${rows
          .map(
            ([labelKey, value]) => `
          <div class="detail-row">
            <dt>${t(lang, `library.${labelKey}`)}</dt>
            <dd>${value}</dd>
          </div>`
          )
          .join("")}
      </dl>
      <div class="detail-actions">
        <a class="btn btn-primary" href="${resource.url}" target="_blank" rel="noopener noreferrer">${t(lang, "library.visit")}</a>
        <button type="button" class="btn ${saved ? "btn-soft" : "btn-ghost-dark"}" data-bookmark="${resource.id}" aria-pressed="${saved}">
          ${saved ? t(lang, "library.bookmarkRemove") : t(lang, "library.bookmarkAdd")}
        </button>
      </div>
    </article>
  `;

  root.querySelector("[data-bookmark]").addEventListener("click", (e) => {
    store.toggleBookmark(e.currentTarget.dataset.bookmark);
    renderResourceDetail(root, lang, id);
  });
}

export function renderSavedResources(root, lang) {
  const ids = store.getBookmarks();
  const saved = ids.map(getResource).filter(Boolean);
  root.innerHTML = `
    <h3 class="subsection-title">${t(lang, "library.savedSection")}</h3>
    ${
      saved.length
        ? `<ul class="saved-list">${saved
            .map(
              (r) => `
          <li>
            <a href="#library/${r.id}">${localizeResource(r, lang, "title")}</a>
            <span class="badge badge-type">${t(lang, `library.typeNames.${r.type}`)}</span>
          </li>`
            )
            .join("")}</ul>`
        : `<div class="empty-state"><p class="empty-title">${t(lang, "library.bookmarkEmpty")}</p><p>${t(lang, "library.bookmarkEmptyHint")}</p></div>`
    }
  `;
}
