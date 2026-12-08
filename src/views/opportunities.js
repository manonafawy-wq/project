import { t } from "../i18n/language.js";
import { getMergedOpportunities, findMerged } from "../data/merged.js";
import {
  OPPORTUNITY_CATEGORIES,
  OPPORTUNITY_STATUSES,
  ACADEMIC_LEVELS,
  FORMATS,
  relatedOpportunities,
} from "../data/opportunities.js";
import { store } from "../store/localStore.js";

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

const state = { query: "", country: "", category: "", level: "", format: "", status: "", sort: "newest" };

function statusBadgeClass(status) {
  return {
    upcoming: "badge-type",
    open: "badge-access-open",
    "closing-soon": "badge-access-freemium",
    closed: "badge-access-restricted",
    archived: "badge-access-institutional",
  }[status] || "badge-type";
}

export async function renderOpportunities(root, lang) {
  root.innerHTML = `<p class="section-lead">${t(lang, "directories.empty")}</p>`;

  const opportunities = await getMergedOpportunities();
  const countries = [...new Set(opportunities.map((o) => o.country).filter(Boolean))];

  root.innerHTML = `
    <h2 class="section-title">${t(lang, "opportunities.title")}</h2>
    <p class="section-lead">${t(lang, "opportunities.lead")}</p>
    <div class="notice notice-inline" role="note">
      <p class="empty-title">${t(lang, "opportunities.noticeTitle")}</p>
      <p>${t(lang, "opportunities.noticeBody")}</p>
    </div>
    <div class="directory-controls">
      <div class="filter-group">
        <label for="opp-search">${t(lang, "opportunities.searchLabel")}</label>
        <input id="opp-search" type="search" placeholder="${t(lang, "opportunities.searchPlaceholder")}" value="${esc(state.query)}" />
      </div>
      <div class="filter-group">
        <label for="opp-country">${t(lang, "opportunities.countryLabel")}</label>
        <select id="opp-country">
          <option value="">${t(lang, "opportunities.allCountries")}</option>
          ${countries.map((c) => `<option value="${esc(c)}" ${state.country === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-group">
        <label for="opp-cat">${t(lang, "opportunities.categoryLabel")}</label>
        <select id="opp-cat">
          <option value="">${t(lang, "opportunities.allCategories")}</option>
          ${OPPORTUNITY_CATEGORIES.map((c) => `<option value="${c}" ${state.category === c ? "selected" : ""}>${t(lang, `opportunities.categoryNames.${c}`)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-group">
        <label for="opp-level">${t(lang, "opportunities.levelLabel")}</label>
        <select id="opp-level">
          <option value="">${t(lang, "opportunities.allLevels")}</option>
          ${ACADEMIC_LEVELS.map((l) => `<option value="${l}" ${state.level === l ? "selected" : ""}>${t(lang, `opportunities.levelNames.${l}`)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-group">
        <label for="opp-format">${t(lang, "opportunities.formatLabel")}</label>
        <select id="opp-format">
          <option value="">${t(lang, "opportunities.allFormats")}</option>
          ${FORMATS.map((f) => `<option value="${f}" ${state.format === f ? "selected" : ""}>${t(lang, `opportunities.formatNames.${f}`)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-group">
        <label for="opp-status">${t(lang, "opportunities.statusLabel")}</label>
        <select id="opp-status">
          <option value="">${t(lang, "opportunities.allStatuses")}</option>
          ${OPPORTUNITY_STATUSES.map((s) => `<option value="${s}" ${state.status === s ? "selected" : ""}>${t(lang, `opportunities.statusNames.${s}`)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-group">
        <label for="opp-sort">${t(lang, "opportunities.sortLabel")}</label>
        <select id="opp-sort">
          <option value="newest" ${state.sort === "newest" ? "selected" : ""}>${t(lang, "opportunities.sortNewest")}</option>
          <option value="deadline" ${state.sort === "deadline" ? "selected" : ""}>${t(lang, "opportunities.sortDeadline")}</option>
          <option value="title" ${state.sort === "title" ? "selected" : ""}>${t(lang, "opportunities.sortTitle")}</option>
        </select>
      </div>
      <button type="button" class="btn btn-soft btn-sm" data-reset>${t(lang, "opportunities.reset")}</button>
    </div>
    <p class="results-count" data-count aria-live="polite"></p>
    <div class="resource-grid" data-grid></div>
  `;

  const grid = root.querySelector("[data-grid]");
  const count = root.querySelector("[data-count]");

  function applyAndRender() {
    const terms = state.query.trim().toLowerCase();
    let list = opportunities.filter((o) => {
      if (state.country && o.country !== state.country) return false;
      if (state.category && o.category !== state.category) return false;
      if (state.format && o.format !== state.format) return false;
      if (state.status && o.status !== state.status) return false;
      if (state.level && !(o.levels || []).includes(state.level)) return false;
      if (!terms) return true;
      const haystack = [o.title?.[lang], o.provider?.[lang], o.country]
        .join(" ")
        .toLowerCase();
      return haystack.includes(terms);
    });

    list.sort((a, b) => {
      if (state.sort === "title") return (a.title?.[lang] || "").localeCompare(b.title?.[lang] || "", lang === "ar" ? "ar" : "en");
      if (state.sort === "deadline") {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return a.deadline.localeCompare(b.deadline);
      }
      return (b.published || "").localeCompare(a.published || "");
    });

    count.textContent = t(lang, "opportunities.resultsCount").replace("{n}", String(list.length));

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">${t(lang, "opportunities.empty")}</p>
          <p>${t(lang, "opportunities.emptyHint")}</p>
        </div>`;
      return;
    }

    grid.innerHTML = list
      .map((o) => {
        const saved = store.getBookmarks().includes(o.id);
        return `
        <article class="resource-card">
          <div class="resource-card-head">
            <span class="badge badge-type">${t(lang, `opportunities.categoryNames.${o.category}`)}</span>
            <span class="badge ${statusBadgeClass(o.status)}">${t(lang, `opportunities.statusNames.${o.status}`)}</span>
          </div>
          <h3><a href="#opportunities/${o.id}">${esc(o.title?.[lang] || "—")}</a></h3>
          <p class="resource-author">${esc(o.provider?.[lang] || "")}</p>
          <p class="resource-desc">${esc(o.country || "")} · ${t(lang, `opportunities.formatNames.${o.format}`)}</p>
          ${o.deadline ? `<p class="resource-verified">${t(lang, "opportunities.deadline")}: ${esc(o.deadline)}</p>` : ""}
          <div class="resource-foot">
            <button type="button" class="btn btn-soft btn-sm" data-bookmark="${o.id}" aria-pressed="${saved}">
              ${saved ? t(lang, "directories.bookmarked") : t(lang, "directories.bookmarkAdd")}
            </button>
          </div>
        </article>`;
      })
      .join("");
  }

  root.querySelector("#opp-search").addEventListener("input", (e) => {
    state.query = e.target.value;
    applyAndRender();
  });
  root.querySelector("#opp-country").addEventListener("change", (e) => {
    state.country = e.target.value;
    applyAndRender();
  });
  root.querySelector("#opp-cat").addEventListener("change", (e) => {
    state.category = e.target.value;
    applyAndRender();
  });
  root.querySelector("#opp-level").addEventListener("change", (e) => {
    state.level = e.target.value;
    applyAndRender();
  });
  root.querySelector("#opp-format").addEventListener("change", (e) => {
    state.format = e.target.value;
    applyAndRender();
  });
  root.querySelector("#opp-status").addEventListener("change", (e) => {
    state.status = e.target.value;
    applyAndRender();
  });
  root.querySelector("#opp-sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    applyAndRender();
  });
  root.querySelector("[data-reset]").addEventListener("click", () => {
    Object.assign(state, { query: "", country: "", category: "", level: "", format: "", status: "", sort: "newest" });
    renderOpportunities(root, lang);
  });
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bookmark]");
    if (!btn) return;
    store.toggleBookmark(btn.dataset.bookmark);
    applyAndRender();
  });

  applyAndRender();
}

export async function renderOpportunityDetail(root, lang, id) {
  const opp = await findMerged("opportunity", id);
  if (!opp) {
    root.innerHTML = `
      <div class="empty-state">
        <p class="empty-title">${t(lang, "opportunities.empty")}</p>
        <a class="btn btn-primary" href="#opportunities">${t(lang, "opportunities.backToList")}</a>
      </div>`;
    return;
  }

  const saved = store.getBookmarks().includes(opp.id);
  const na = t(lang, "opportunities.notSpecified");
  const rows = [
    ["provider", opp.provider?.[lang] || na],
    ["country", opp.country || na],
    ["category", t(lang, `opportunities.categoryNames.${opp.category}`)],
    ["levels", (opp.levels || []).map((l) => t(lang, `opportunities.levelNames.${l}`)).join(" · ") || na],
    ["disciplines", (opp.disciplines?.[lang] || []).join(" · ") || na],
    ["requirements", opp.requirements?.[lang] || na],
    ["documents", opp.documents?.[lang] || na],
    ["funding", opp.funding?.[lang] || na],
    ["format", t(lang, `opportunities.formatNames.${opp.format}`)],
    ["opens", opp.opens || na],
    ["deadline", opp.deadline || na],
    ["status", t(lang, `opportunities.statusNames.${opp.status}`)],
    ["published", opp.published || na],
    ["verified", opp.verified || na],
  ];
  const related = relatedOpportunities(opp);

  root.innerHTML = `
    <a class="back-link" href="#opportunities">← ${t(lang, "opportunities.backToList")}</a>
    <article class="resource-detail">
      <div class="resource-card-head">
        <span class="badge badge-type">${t(lang, `opportunities.categoryNames.${opp.category}`)}</span>
        <span class="badge ${statusBadgeClass(opp.status)}">${t(lang, `opportunities.statusNames.${opp.status}`)}</span>
      </div>
      <h2 class="section-title">${esc(opp.title?.[lang] || "—")}</h2>
      <dl class="detail-grid detail-grid-wide">
        ${rows
          .map(
            ([labelKey, value]) => `
          <div class="detail-row">
            <dt>${t(lang, `opportunities.${labelKey}`)}</dt>
            <dd>${esc(value)}</dd>
          </div>`
          )
          .join("")}
      </dl>
      <div class="detail-actions">
        <a class="btn btn-primary" href="${opp.url}" target="_blank" rel="noopener noreferrer">${t(lang, "opportunities.apply")}</a>
        <button type="button" class="btn ${saved ? "btn-soft" : "btn-ghost-dark"}" data-bookmark="${opp.id}" aria-pressed="${saved}">
          ${saved ? t(lang, "directories.bookmarkRemove") : t(lang, "directories.bookmarkAdd")}
        </button>
      </div>
    </article>
    ${
      related.length
        ? `<section class="related-block">
            <h3 class="subsection-title">${t(lang, "opportunities.related")}</h3>
            <div class="resource-grid">
              ${related
                .map(
                  (r) => `
                <article class="resource-card">
                  <h3><a href="#opportunities/${r.id}">${esc(r.title?.[lang] || "—")}</a></h3>
                  <p class="resource-desc">${esc(r.provider?.[lang] || "")}</p>
                </article>`
                )
                .join("")}
            </div>
          </section>`
        : ""
    }
  `;

  root.querySelector("[data-bookmark]").addEventListener("click", () => {
    store.toggleBookmark(opp.id);
    renderOpportunityDetail(root, lang, id);
  });
}
