import { t } from "../i18n/language.js";
import contentStore, { RECORD_TYPES, RECORD_STATUSES } from "../store/idb.js";
import { getAllForAdmin } from "../data/merged.js";
import { RESOURCES } from "../data/resources.js";
import { DATABASES } from "../data/databases.js";
import { TOOLS } from "../data/tools.js";
import { OPPORTUNITIES } from "../data/opportunities.js";
import { COURSE_SECTIONS } from "../data/studyPlan.js";
import { TERMINOLOGY } from "../data/databases.js";

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

const STATIC_COUNTS = () => ({
  resource: RESOURCES.length,
  database: DATABASES.length,
  tool: TOOLS.length,
  opportunity: OPPORTUNITIES.length,
});

const state = { tab: "overview", type: "resource", query: "", status: "" };

const TYPE_LABELS = {
  resource: "admin.totalResources",
  database: "admin.totalDatabases",
  tool: "admin.totalTools",
  opportunity: "admin.totalOpportunities",
  glossary: "admin.totalGlossary",
  course: "admin.totalCourses",
  announcement: "admin.totalAnnouncements",
};

export async function renderAdmin(root, lang) {
  root.innerHTML = `<p class="section-lead">${t(lang, "directories.empty")}</p>`;

  if (state.tab === "overview") await renderOverview(root, lang);
  else if (state.tab === "content") await renderContent(root, lang);
  else await renderBackup(root, lang);
}

async function renderOverview(root, lang) {
  const records = await contentStore.listRecords();
  const counts = STATIC_COUNTS();
  const adminCounts = {};
  RECORD_TYPES.forEach((type) => {
    adminCounts[type] = records.filter((r) => r.type === type).length;
  });

  const recent = records
    .slice()
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
    .slice(0, 6);
  const drafts = records.filter((r) => r.status === "draft");

  root.innerHTML = `
    <h2 class="section-title">${t(lang, "admin.title")}</h2>
    <p class="section-lead">${t(lang, "admin.lead")}</p>
    <div class="admin-tabs" role="tablist">
      <button type="button" class="admin-tab is-active" data-tab="overview">${t(lang, "admin.navOverview")}</button>
      <button type="button" class="admin-tab" data-tab="content">${t(lang, "admin.navContent")}</button>
      <button type="button" class="admin-tab" data-tab="backup">${t(lang, "admin.navData")}</button>
    </div>
    <div class="stat-grid">
      ${["resource", "database", "tool", "opportunity", "glossary", "announcement"]
        .map((type) => {
          const staticCount = type === "resource" ? counts.resource : type === "database" ? counts.database : type === "tool" ? counts.tool : type === "opportunity" ? counts.opportunity : 0;
          return `
          <div class="stat-card">
            <span class="stat-value">${staticCount + (adminCounts[type] || 0)}</span>
            <span class="stat-label">${t(lang, TYPE_LABELS[type])}</span>
          </div>`;
        })
        .join("")}
    </div>
    <div class="admin-panels">
      <section class="admin-panel">
        <h3 class="subsection-title">${t(lang, "admin.recentHeading")}</h3>
        ${
          recent.length
            ? `<ul class="saved-list">${recent
                .map(
                  (r) => `
            <li>
              <span>${esc(titleOf(r, lang))}</span>
              <span class="badge badge-type">${t(lang, TYPE_LABELS[r.type] || r.type)}</span>
              <span class="resource-verified">${esc(r.updatedAt || "")}</span>
            </li>`
                )
                .join("")}</ul>`
            : `<div class="empty-state"><p>${t(lang, "admin.emptyRecent")}</p></div>`
        }
      </section>
      <section class="admin-panel">
        <h3 class="subsection-title">${t(lang, "admin.reviewHeading")}</h3>
        ${
          drafts.length
            ? `<ul class="saved-list">${drafts
                .map(
                  (r) => `
            <li>
              <span>${esc(titleOf(r, lang))}</span>
              <span class="badge badge-access-freemium">${t(lang, "admin.statusDraft")}</span>
            </li>`
                )
                .join("")}</ul>`
            : `<div class="empty-state"><p>${t(lang, "admin.emptyReview")}</p></div>`
        }
      </section>
    </div>
  `;

  root.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      renderAdmin(root, lang);
    });
  });
}

function titleOf(record, lang) {
  if (record.title && typeof record.title === "object") return record.title[lang] || record.title.en || record.title.ar;
  return record.title || record.name || "—";
}

async function renderContent(root, lang) {
  const all = await getAllForAdmin(state.type);
  const terms = state.query.trim().toLowerCase();
  let list = all.filter((r) => {
    if (state.status && (r.__status || "") !== state.status) return false;
    if (!terms) return true;
    return JSON.stringify(r.title || r.name || "").toLowerCase().includes(terms);
  });

  root.innerHTML = `
    <h2 class="section-title">${t(lang, "admin.title")}</h2>
    <p class="section-lead">${t(lang, "admin.lead")}</p>
    <div class="admin-tabs" role="tablist">
      <button type="button" class="admin-tab" data-tab="overview">${t(lang, "admin.navOverview")}</button>
      <button type="button" class="admin-tab is-active" data-tab="content">${t(lang, "admin.navContent")}</button>
      <button type="button" class="admin-tab" data-tab="backup">${t(lang, "admin.navData")}</button>
    </div>
    <div class="admin-toolbar">
      <label for="admin-type">${t(lang, "admin.typeLabel")}</label>
      <select id="admin-type">
        ${RECORD_TYPES.map((type) => `<option value="${type}" ${state.type === type ? "selected" : ""}>${t(lang, TYPE_LABELS[type])}</option>`).join("")}
      </select>
      <input type="search" id="admin-search" placeholder="${t(lang, "admin.search")}" value="${esc(state.query)}" />
      <select id="admin-status">
        <option value="">${t(lang, "admin.filterStatus")}</option>
        ${RECORD_STATUSES.map((s) => `<option value="${s}" ${state.status === s ? "selected" : ""}>${t(lang, `admin.status${s.charAt(0).toUpperCase()}${s.slice(1)}`)}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-primary btn-sm" data-new>${t(lang, "admin.addNew")}</button>
    </div>
    <p class="results-count" data-count></p>
    <div class="admin-list" data-list></div>
    <div data-editor></div>
  `;

  root.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      renderAdmin(root, lang);
    });
  });

  function listRecords() {
    const container = root.querySelector("[data-list]");
    count.textContent = String(list.length);
    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><p>${t(lang, "admin.noRecords")}</p></div>`;
      return;
    }
    container.innerHTML = list
      .map(
        (r) => `
      <article class="admin-row ${r.__source === "static" ? "is-static" : ""}">
        <div class="admin-row-main">
          <strong>${esc(titleOf(r, lang))}</strong>
          <span class="badge ${r.__status === "published" ? "badge-access-open" : r.__status === "draft" ? "badge-access-freemium" : "badge-access-institutional"}">${t(lang, `admin.status${(r.__status || "draft").charAt(0).toUpperCase()}${(r.__status || "draft").slice(1)}`)}</span>
          ${r.__source === "static" ? `<span class="badge badge-type">${t(lang, "offline.savedLocally")}</span>` : ""}
          <span class="resource-verified">${t(lang, "admin.updatedAt")}: ${esc(r.__updatedAt || "—")}</span>
        </div>
        <div class="admin-row-actions">
          ${
            r.__source === "admin"
              ? `<button type="button" class="btn btn-soft btn-sm" data-edit="${r.id}">${t(lang, "admin.edit")}</button>
                 <button type="button" class="btn btn-soft btn-sm" data-delete="${r.id}">${t(lang, "admin.delete")}</button>`
              : `<span class="resource-verified">${t(lang, "directories.verified")}: ${esc(r.verified || "—")}</span>`
          }
        </div>
      </article>`
      )
      .join("");

    container.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openEditor(root, lang, btn.dataset.edit));
    });
    container.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!window.confirm(t(lang, "admin.confirmDelete"))) return;
        await contentStore.deleteRecord(btn.dataset.delete);
        renderContent(root, lang);
      });
    });
  }

  const count = root.querySelector("[data-count]");
  root.querySelector("#admin-type").addEventListener("change", (e) => {
    state.type = e.target.value;
    renderContent(root, lang);
  });
  root.querySelector("#admin-search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderContent(root, lang);
  });
  root.querySelector("#admin-status").addEventListener("change", (e) => {
    state.status = e.target.value;
    renderContent(root, lang);
  });
  root.querySelector("[data-new]").addEventListener("click", () => openEditor(root, lang, null));

  listRecords();
}

function openEditor(root, lang, id) {
  const editor = root.querySelector("[data-editor]");
  const isNew = !id;

  let record = {
    id: "",
    type: state.type,
    status: "draft",
    title: { ar: "", en: "" },
    description: { ar: "", en: "" },
    url: "",
    updatedAt: new Date().toISOString().slice(0, 10),
  };

  if (!isNew) {
    contentStore.getRecord(id).then((existing) => {
      if (existing) record = { ...record, ...existing };
      draw();
    });
  } else {
    draw();
  }

  function draw() {
    editor.innerHTML = `
      <form class="admin-editor" data-editor-form novalidate>
        <h3 class="subsection-title">${isNew ? t(lang, "admin.addNew") : t(lang, "admin.edit")}</h3>
        <label>${t(lang, "admin.titleAr")} <input name="titleAr" type="text" value="${esc(record.title?.ar || "")}" /></label>
        <label>${t(lang, "admin.titleEn")} <input name="titleEn" type="text" value="${esc(record.title?.en || "")}" /></label>
        <label>${t(lang, "admin.url")} <input name="url" type="url" value="${esc(record.url || "")}" dir="ltr" /></label>
        <label>${t(lang, "admin.descriptionAr")} <textarea name="descAr" rows="2">${esc(record.description?.ar || "")}</textarea></label>
        <label>${t(lang, "admin.descriptionEn")} <textarea name="descEn" rows="2">${esc(record.description?.en || "")}</textarea></label>
        <label>${t(lang, "admin.statusLabel")}
          <select name="status">
            ${RECORD_STATUSES.map((s) => `<option value="${s}" ${record.status === s ? "selected" : ""}>${t(lang, `admin.status${s.charAt(0).toUpperCase()}${s.slice(1)}`)}</option>`).join("")}
          </select>
        </label>
        <p class="section-placeholder">${t(lang, "admin.requiredFields")}</p>
        <p class="form-message" data-message role="alert"></p>
        <div class="detail-actions">
          <button type="submit" class="btn btn-primary btn-sm">${t(lang, "admin.save")}</button>
          <button type="button" class="btn btn-soft btn-sm" data-cancel>${t(lang, "admin.cancel")}</button>
        </div>
      </form>
    `;

    editor.querySelector("[data-cancel]").addEventListener("click", () => {
      editor.innerHTML = "";
    });

    editor.querySelector("[data-editor-form]").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.target;
      const message = form.querySelector("[data-message]");
      const titleAr = form.titleAr.value.trim();
      const titleEn = form.titleEn.value.trim();
      const url = form.url.value.trim();

      if (!titleAr && !titleEn) {
        message.textContent = t(lang, "admin.requiredFields");
        return;
      }
      if (!url) {
        message.textContent = t(lang, "admin.requiredFields");
        return;
      }

      // Duplicate-URL check across all records.
      const allRecords = await contentStore.listRecords();
      const duplicate = allRecords.find((r) => r.url === url && r.id !== record.id);
      if (duplicate) {
        message.textContent = t(lang, "admin.duplicateUrl");
        return;
      }

      const finalRecord = {
        ...record,
        id: record.id || `${state.type}-${Date.now()}`,
        type: state.type,
        status: form.status.value,
        title: { ar: titleAr, en: titleEn },
        description: { ar: form.descAr.value.trim(), en: form.descEn.value.trim() },
        url,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      await contentStore.putRecord(finalRecord);
      editor.innerHTML = "";
      renderContent(root, lang);
    });
  }
}

async function renderBackup(root, lang) {
  const records = await contentStore.listRecords();

  root.innerHTML = `
    <h2 class="section-title">${t(lang, "admin.title")}</h2>
    <p class="section-lead">${t(lang, "admin.lead")}</p>
    <div class="admin-tabs" role="tablist">
      <button type="button" class="admin-tab" data-tab="overview">${t(lang, "admin.navOverview")}</button>
      <button type="button" class="admin-tab" data-tab="content">${t(lang, "admin.navContent")}</button>
      <button type="button" class="admin-tab is-active" data-tab="backup">${t(lang, "admin.navData")}</button>
    </div>
    <div class="admin-panel">
      <p class="section-lead">${records.length} ${t(lang, "admin.localOnly")}</p>
      <div class="detail-actions">
        <button type="button" class="btn btn-primary btn-sm" data-export>${t(lang, "admin.exportJson")}</button>
        <label class="btn btn-soft btn-sm" for="admin-import">${t(lang, "admin.importJson")}</label>
        <input type="file" id="admin-import" accept="application/json" hidden />
      </div>
      <p class="form-message" data-backup-message role="alert"></p>
    </div>
  `;

  root.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      renderAdmin(root, lang);
    });
  });

  root.querySelector("[data-export]").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), records }, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `yourguide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  root.querySelector("#admin-import").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const message = root.querySelector("[data-backup-message]");
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed.records)) throw new Error("bad shape");
      await contentStore.bulkPutRecords(
        parsed.records.filter((r) => RECORD_TYPES.includes(r.type) && RECORD_STATUSES.includes(r.status))
      );
      message.textContent = t(lang, "admin.importSuccess");
      renderAdmin(root, lang);
    } catch {
      message.textContent = t(lang, "admin.importError");
    }
  });
}
