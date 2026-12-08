import { t } from "../i18n/language.js";
import { store } from "../store/localStore.js";
import { DATABASES, findDatabase, relatedDatabases } from "../data/databases.js";
import { TOOLS, TOOL_CATEGORIES, findTool, relatedTools } from "../data/tools.js";

const DB_CATEGORIES = [
  "academic-search",
  "lis-databases",
  "open-access",
  "thesis-databases",
  "library-catalogs",
  "repositories",
  "analytics",
  "data-platforms",
  "oer",
];

// A generic directory renderer for the databases and tools datasets.
// Both share: search, category filter, detail page, bookmarks,
// related entries, and the bilingual terminology glossary.

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function makeView(dataset, config) {
  const state = { query: "", category: "" };

  return function render(root, lang) {
    const terms = state.query.trim().toLowerCase();
    let list = dataset.filter((item) => {
      if (state.category && item.category !== state.category) return false;
      if (!terms) return true;
      const haystack = [
        item.name.ar,
        item.name.en,
        item.description?.[lang] || "",
        item.purpose?.[lang] || "",
        item.useCase?.[lang] || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(terms);
    });
    list = config.sort(list);

    root.innerHTML = `
      <h2 class="section-title">${t(lang, config.titleKey)}</h2>
      <p class="section-lead">${t(lang, config.leadKey)}</p>
      <div class="directory-controls">
        <div class="filter-group">
          <label for="${config.id}-search">${t(lang, "directories.searchLabel")}</label>
          <input id="${config.id}-search" type="search" placeholder="${t(lang, "directories.searchPlaceholder")}" value="${esc(state.query)}" />
        </div>
        <div class="filter-group">
          <label for="${config.id}-cat">${t(lang, "directories.categoryLabel")}</label>
          <select id="${config.id}-cat">
            <option value="">${t(lang, "directories.allCategories")}</option>
            ${config.categories
              .map(
                (c) =>
                  `<option value="${c}" ${state.category === c ? "selected" : ""}>${t(lang, `directories.${config.catKey}.${c}`)}</option>`
              )
              .join("")}
          </select>
        </div>
        <button type="button" class="btn btn-soft btn-sm" data-reset>${t(lang, "directories.reset")}</button>
      </div>
      <p class="results-count" data-count aria-live="polite"></p>
      <div class="resource-grid" data-grid></div>
      <section class="glossary-block">
        <h3 class="subsection-title">${t(lang, "directories.terms")}</h3>
        <ul class="term-grid" data-terms></ul>
      </section>
    `;

    const grid = root.querySelector("[data-grid]");
    const count = root.querySelector("[data-count]");
    count.textContent = t(lang, "directories.resultsCount").replace("{n}", String(list.length));

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">${t(lang, "directories.empty")}</p>
          <p>${t(lang, "directories.emptyHint")}</p>
        </div>`;
    } else {
      const bookmarks = store.getBookmarks();
      grid.innerHTML = list
        .map((item) => {
          const saved = bookmarks.includes(item.id);
          return `
          <article class="resource-card">
            <div class="resource-card-head">
              <span class="badge badge-type">${t(lang, `directories.${config.catKey}.${item.category}`)}</span>
              <span class="badge badge-access-${item.accessModel}">${t(lang, `directories.accessNames.${item.accessModel}`)}</span>
            </div>
            <h3><a href="#${config.route}/${item.id}">${esc(item.name[lang])}</a></h3>
            <p class="resource-desc">${esc(item.description?.[lang] || item.purpose[lang])}</p>
            <p class="resource-verified">${t(lang, "directories.verified")}: ${item.verified}</p>
            <div class="resource-foot">
              <button type="button" class="btn btn-soft btn-sm" data-bookmark="${item.id}" aria-pressed="${saved}">
                ${saved ? t(lang, "directories.bookmarked") : t(lang, "directories.bookmarkAdd")}
              </button>
            </div>
          </article>`;
        })
        .join("");
    }

    root.querySelector("[data-terms]").innerHTML = TERMINOLOGY.map(
      (term) => `
      <li class="term-card">
        <span class="term-pair">${term.ar} — ${term.en}</span>
        <span class="term-gloss">${term.gloss[lang]}</span>
      </li>`
    ).join("");

    root.querySelector(`#${config.id}-search`).addEventListener("input", (e) => {
      state.query = e.target.value;
      render(root, lang);
    });
    root.querySelector(`#${config.id}-cat`).addEventListener("change", (e) => {
      state.category = e.target.value;
      render(root, lang);
    });
    root.querySelector("[data-reset]").addEventListener("click", () => {
      state.query = "";
      state.category = "";
      render(root, lang);
    });
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bookmark]");
      if (!btn) return;
      store.toggleBookmark(btn.dataset.bookmark);
      render(root, lang);
    });
  };
}

function renderDetail(root, lang, item, config) {
  if (!item) {
    root.innerHTML = `
      <div class="empty-state">
        <p class="empty-title">${t(lang, "directories.empty")}</p>
        <a class="btn btn-primary" href="#${config.route}">${t(lang, "directories.backToList")}</a>
      </div>`;
    return;
  }

  const saved = store.getBookmarks().includes(item.id);
  const rows = config.detailRows(item, lang);
  const related = config.related(item);

  root.innerHTML = `
    <a class="back-link" href="#${config.route}">← ${t(lang, "directories.backToList")}</a>
    <article class="resource-detail">
      <div class="resource-card-head">
        <span class="badge badge-type">${t(lang, `directories.${config.catKey}.${item.category}`)}</span>
        <span class="badge badge-access-${item.accessModel}">${t(lang, `directories.accessNames.${item.accessModel}`)}</span>
      </div>
      <h2 class="section-title">${esc(item.name[lang])}</h2>
      <dl class="detail-grid detail-grid-wide">
        ${rows
          .map(
            ([labelKey, value]) => `
          <div class="detail-row">
            <dt>${t(lang, `directories.${labelKey}`)}</dt>
            <dd>${esc(value)}</dd>
          </div>`
          )
          .join("")}
      </dl>
      <div class="detail-actions">
        <a class="btn btn-primary" href="${item.url}" target="_blank" rel="noopener noreferrer">${t(lang, "directories.visit")}</a>
        <button type="button" class="btn ${saved ? "btn-soft" : "btn-ghost-dark"}" data-bookmark="${item.id}" aria-pressed="${saved}">
          ${saved ? t(lang, "directories.bookmarkRemove") : t(lang, "directories.bookmarkAdd")}
        </button>
      </div>
    </article>
    ${
      related.length
        ? `<section class="related-block">
            <h3 class="subsection-title">${t(lang, "directories.related")}</h3>
            <div class="resource-grid">
              ${related
                .map(
                  (r) => `
                <article class="resource-card">
                  <h3><a href="#${config.route}/${r.id}">${esc(r.name[lang])}</a></h3>
                  <p class="resource-desc">${esc(r.description?.[lang] || r.purpose[lang])}</p>
                </article>`
                )
                .join("")}
            </div>
          </section>`
        : ""
    }
  `;

  root.querySelector("[data-bookmark]").addEventListener("click", () => {
    store.toggleBookmark(item.id);
    renderDetail(root, lang, item, config);
  });
}

export function renderDatabases(root, lang) {
  const view = makeView(DATABASES, {
    id: "db",
    route: "databases",
    titleKey: "directories.dbTitle",
    leadKey: "directories.dbLead",
    catKey: "dbCategories",
    categories: Object.keys(DB_CATEGORIES),
    sort: (list) => [...list].sort((a, b) => a.name.en.localeCompare(b.name.en)),
    detailRows: (d, lang) => [
      ["purpose", d.purpose[lang]],
      ["coverage", d.coverage[lang]],
      ["materials", d.materials[lang]],
      ["searchFeatures", d.searchFeatures[lang]],
      ["accessModel", t(lang, `directories.accessNames.${d.accessModel}`)],
      ["registration", d.registration[lang]],
      ["fullText", d.fullText[lang]],
      ["lisUse", d.lisUse[lang]],
      ["verified", d.verified],
    ],
    related: relatedDatabases,
  });
  return view(root, lang);
}

export function renderDatabaseDetail(root, lang, id) {
  renderDetail(root, lang, findDatabase(id), DB_CONFIG);
}

export function renderTools(root, lang) {
  const view = makeView(TOOLS, {
    id: "tool",
    route: "tools",
    titleKey: "directories.toolTitle",
    leadKey: "directories.toolLead",
    catKey: "toolCategories",
    categories: TOOL_CATEGORIES,
    sort: (list) => [...list].sort((a, b) => a.name.en.localeCompare(b.name.en)),
    detailRows: (tool, lang) => [
      ["purpose", tool.purpose[lang]],
      ["accessModel", t(lang, `directories.accessNames.${tool.accessModel}`)],
      ["useCase", tool.useCase[lang]],
      ["verified", tool.verified],
    ],
    related: relatedTools,
  });
  return view(root, lang);
}

export function renderToolDetail(root, lang, id) {
  renderDetail(root, lang, findTool(id), TOOL_CONFIG);
}

const DB_CONFIG = {
  id: "db",
  route: "databases",
  catKey: "dbCategories",
  related: relatedDatabases,
};

const TOOL_CONFIG = {
  id: "tool",
  route: "tools",
  catKey: "toolCategories",
  related: relatedTools,
};

export function renderSavedEntries(root, lang) {
  const ids = store.getBookmarks();
  const entries = [
    ...DATABASES.filter((d) => ids.includes(d.id)).map((d) => ({ item: d, route: "databases" })),
    ...TOOLS.filter((tool) => ids.includes(tool.id)).map((tool) => ({ item: tool, route: "tools" })),
  ];
  root.innerHTML = `
    <h3 class="subsection-title">${t(lang, "directories.savedSection")}</h3>
    ${
      entries.length
        ? `<ul class="saved-list">${entries
            .map(
              ({ item, route }) => `
          <li>
            <a href="#${route}/${item.id}">${esc(item.name[lang])}</a>
            <span class="badge badge-access-${item.accessModel}">${t(lang, `directories.accessNames.${item.accessModel}`)}</span>
          </li>`
            )
            .join("")}</ul>`
        : `<div class="empty-state"><p class="empty-title">${t(lang, "directories.bookmarkEmpty")}</p><p>${t(lang, "directories.bookmarkEmptyHint")}</p></div>`
    }
  `;
}
