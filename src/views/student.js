import { t } from "../i18n/language.js";
import { store } from "../store/localStore.js";
import {
  YEARS,
  SEMESTERS,
  COURSES_PER_SEMESTER,
  COURSE_SECTIONS,
  makeCourseId,
  defaultCourseName,
} from "../data/studyPlan.js";
import { renderSavedResources } from "./library.js";

const LIST_SECTIONS = ["terminology", "people", "references", "databases"];
const PARAGRAPH_SECTIONS = COURSE_SECTIONS.filter(
  (s) => !LIST_SECTIONS.includes(s) && s !== "quiz" && s !== "related"
);

export function renderStudentPlan(root, lang) {
  const saved = store.getSavedCourses();
  root.innerHTML = `
    <h2 class="section-title">${t(lang, "student.title")}</h2>
    <p class="section-lead">${t(lang, "student.lead")}</p>
    <div class="notice notice-inline" role="note">
      <p class="empty-title">${t(lang, "student.noticeTitle")}</p>
      <p>${t(lang, "student.noticeBody")}</p>
    </div>

    <h3 class="subsection-title">${t(lang, "student.savedCoursesHeading")}</h3>
    <div data-saved-courses>
      ${
        saved.length
          ? `<ul class="saved-list">${saved
              .map((id) => {
                const name = courseDisplayName(id, lang);
                return `<li><a href="#student/${id}">${name}</a></li>`;
              })
              .join("")}</ul>`
          : `<div class="empty-state"><p>${t(lang, "student.planEmpty")}</p></div>`
      }
    </div>

    <h3 class="subsection-title">${t(lang, "student.bookmarkedHeading")}</h3>
    <div data-saved-resources></div>

    <div class="plan-years">
      ${YEARS.map((year) => {
        const yearCourses = store.getSavedCourses().filter((id) => id.startsWith(`y${year}-`));
        return `
        <section class="plan-year" aria-label="${t(lang, "student.yearLabel")} ${year}">
          <h3 class="year-title">${t(lang, "student.yearLabel")} ${year}</h3>
          <div class="semester-row">
            ${SEMESTERS.map(
              (sem) => `
            <div class="semester-card">
              <h4>${t(lang, "student.semesterLabel")} ${sem}</h4>
              <ul class="course-list">
                ${Array.from({ length: COURSES_PER_SEMESTER }, (_, i) => {
                  const id = makeCourseId(year, sem, i);
                  const name = courseDisplayName(id, lang);
                  const isSaved = yearCourses.includes(id);
                  return `
                  <li class="course-row">
                    <a href="#student/${id}" class="course-link">${name}</a>
                    <button type="button" class="btn ${isSaved ? "btn-soft" : "btn-ghost-dark"} btn-sm" data-save-course="${id}" aria-pressed="${isSaved}">
                      ${isSaved ? "★" : "☆"}
                      <span class="visually-hidden">${isSaved ? "★" : "☆"} ${name}</span>
                    </button>
                  </li>`;
                }).join("")}
              </ul>
            </div>`
            ).join("")}
          </div>
        </section>`;
      }).join("")}
    </div>
  `;

  root.querySelectorAll("[data-save-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.toggleSavedCourse(btn.dataset.saveCourse);
      renderStudentPlan(root, lang);
    });
  });

  renderSavedResources(root.querySelector("[data-saved-resources]"), lang);
}

export function courseDisplayName(courseId, lang) {
  const names = store.getCourseNames();
  const match = courseId.match(/^y(\d)-s(\d)-c(\d)$/);
  if (!match) return courseId;
  const [, y, s, c] = match;
  return (
    names[courseId] ||
    defaultCourseName(lang, Number(y), Number(s), Number(c))
  );
}

export function renderCourse(root, lang, courseId) {
  const names = store.getCourseNames();
  const currentName = courseDisplayName(courseId, lang);
  const notes = store.getNotes();
  const done = store.getSectionDone();
  const doneCount = COURSE_SECTIONS.filter((s) => done[`${courseId}:${s}`]).length;

  root.innerHTML = `
    <a class="back-link" href="#student">← ${t(lang, "student.backToPlan")}</a>
    <div class="course-head">
      <h2 class="section-title">${currentName}</h2>
      <div class="course-progress" data-progress aria-live="polite">
        <span class="progress-label">${t(lang, "student.progress")}</span>
        <span class="progress-value">${t(lang, "student.progressCount")
          .replace("{done}", String(doneCount))
          .replace("{total}", String(COURSE_SECTIONS.length))}</span>
        <div class="progress-bar"><span style="width:${Math.round((doneCount / COURSE_SECTIONS.length) * 100)}%"></span></div>
      </div>
    </div>

    <div class="notice notice-inline" role="note">
      <p class="empty-title">${t(lang, "student.noticeTitle")}</p>
      <p>${t(lang, "student.noticeBody")}</p>
    </div>

    <form class="course-rename" data-rename-form>
      <label for="rename-input">${t(lang, "student.editCourse")}</label>
      <div class="rename-row">
        <input id="rename-input" type="text" value="${escapeHtml(currentName)}" />
        <button type="submit" class="btn btn-primary btn-sm">${t(lang, "student.saveName")}</button>
        <button type="button" class="btn btn-soft btn-sm" data-reset-name>${t(lang, "student.resetName")}</button>
      </div>
    </form>

    <div class="template-list">
      ${COURSE_SECTIONS.map((section) => renderSection(courseId, section, lang)).join("")}
    </div>
  `;

  // rename
  root.querySelector("[data-rename-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = root.querySelector("#rename-input").value;
    store.setCourseName(courseId, value);
    renderCourse(root, lang, courseId);
  });
  root.querySelector("[data-reset-name]").addEventListener("click", () => {
    store.setCourseName(courseId, "");
    renderCourse(root, lang, courseId);
  });

  // section completion
  root.querySelectorAll("[data-section-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.toggleSectionDone(courseId, btn.dataset.sectionToggle);
      renderCourse(root, lang, courseId);
    });
  });

  // notes
  root.querySelectorAll("[data-note-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const textarea = form.querySelector("textarea");
      store.setNote(courseId, form.dataset.noteForm, textarea.value);
      renderCourse(root, lang, courseId);
    });
  });

  // list items
  root.querySelectorAll("[data-list-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const value = input.value.trim();
      if (!value) return;
      const section = form.dataset.listForm;
      const items = store.getListItems()[`${courseId}:${section}`] || [];
      store.setListItems(courseId, section, [...items, value]);
      renderCourse(root, lang, courseId);
    });
  });
  root.querySelectorAll("[data-remove-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [section, indexStr] = btn.dataset.removeItem.split(":");
      const items = store.getListItems()[`${courseId}:${section}`] || [];
      items.splice(Number(indexStr), 1);
      store.setListItems(courseId, section, items);
      renderCourse(root, lang, courseId);
    });
  });

  // quiz
  root.querySelectorAll("[data-quiz-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = form.querySelector("[data-quiz-q]").value.trim();
      const a = form.querySelector("[data-quiz-a]").value.trim();
      if (!q || !a) return;
      const cards = store.getQuiz(courseId);
      store.setQuiz(courseId, [...cards, { q, a }]);
      renderCourse(root, lang, courseId);
    });
  });
  root.querySelectorAll("[data-reveal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const hidden = answer.hasAttribute("hidden");
      if (hidden) answer.removeAttribute("hidden");
      else answer.setAttribute("hidden", "");
      btn.textContent = hidden
        ? t(lang, "student.quiz.hide")
        : t(lang, "student.quiz.reveal");
    });
  });

  // relationships visual
  const related = (store.getListItems()[`${courseId}:related`] || []).join(" ");
  const relatedBox = root.querySelector("[data-relations]");
  if (relatedBox) {
    relatedBox.innerHTML = related
      ? `<ul class="relation-list">${related
          .split(/[,،]/)
          .map((name) => name.trim())
          .filter(Boolean)
          .map((name) => `<li>${escapeHtml(name)}</li>`)
          .join("")}</ul>`
      : `<p>${t(lang, "student.relationsEmpty")}</p>`;
  }
}

function renderSection(courseId, section, lang) {
  const done = store.getSectionDone()[`${courseId}:${section}`];
  const note = store.getNotes()[`${courseId}:${section}`] || "";
  const label = t(lang, `student.template.${section}`);
  const items = store.getListItems()[`${courseId}:${section}`] || [];

  let body = `<p class="section-placeholder">${t(lang, "student.templatePlaceholder")}</p>`;

  if (LIST_SECTIONS.includes(section)) {
    body = `
      ${
        items.length
          ? `<ul class="term-list">${items
              .map(
                (item, i) => `
            <li>
              <span>${formatListItem(section, item, lang)}</span>
              <button type="button" class="btn btn-soft btn-sm" data-remove-item="${section}:${i}" aria-label="remove">✕</button>
            </li>`
              )
              .join("")}</ul>`
          : `<p class="section-placeholder">${t(lang, `student.${section}Empty`) || t(lang, "student.templatePlaceholder")}</p>`
      }
      <form class="add-row" data-list-form="${section}">
        <input type="text" placeholder="${t(lang, `student.${section}Placeholder`) || t(lang, "student.addTermPlaceholder")}" />
        <button type="submit" class="btn btn-primary btn-sm">${t(lang, `student.${section === "terminology" ? "addTerm" : "addTerm"}`)}</button>
      </form>
    `;
  } else if (section === "quiz") {
    const cards = store.getQuiz(courseId);
    body = `
      ${
        cards.length
          ? `<ul class="quiz-list">${cards
              .map(
                (c, i) => `
            <li class="quiz-card">
              <p class="quiz-q">${i + 1}. ${escapeHtml(c.q)}</p>
              <button type="button" class="btn btn-soft btn-sm" data-reveal>${t(lang, "student.quiz.reveal")}</button>
              <p class="quiz-a" hidden>${escapeHtml(c.a)}</p>
            </li>`
              )
              .join("")}</ul>`
          : `<p class="section-placeholder">${t(lang, "student.quiz.empty")}</p>`
      }
      <form class="quiz-form" data-quiz-form>
        <label>${t(lang, "student.quiz.questionLabel")}
          <input type="text" data-quiz-q placeholder="${t(lang, "student.quiz.placeholderQ")}" />
        </label>
        <label>${t(lang, "student.quiz.answerLabel")}
          <input type="text" data-quiz-a placeholder="${t(lang, "student.quiz.placeholderA")}" />
        </label>
        <button type="submit" class="btn btn-primary btn-sm">${t(lang, "student.quiz.add")}</button>
      </form>
    `;
  } else if (section === "related") {
    body = `
      <form class="add-row" data-list-form="related">
        <input type="text" placeholder="${t(lang, "student.peoplePlaceholder")}" />
        <button type="submit" class="btn btn-primary btn-sm">${t(lang, "student.addTerm")}</button>
      </form>
      <div class="relations-box" data-relations></div>
    `;
  } else if (PARAGRAPH_SECTIONS.includes(section)) {
    body = `
      <p class="section-placeholder">${t(lang, "student.templatePlaceholder")}</p>
      <form class="note-form" data-note-form="${section}">
        <label>${t(lang, "student.noteLabel")}
          <textarea rows="3">${escapeHtml(note)}</textarea>
        </label>
        <button type="submit" class="btn btn-primary btn-sm">${t(lang, "student.saveNote")}</button>
      </form>
    `;
  }

  return `
    <section class="template-section ${done ? "is-done" : ""}" data-section="${section}">
      <div class="section-head">
        <h3>${label}</h3>
        <button type="button" class="btn ${done ? "btn-soft" : "btn-ghost-dark"} btn-sm" data-section-toggle="${section}" aria-pressed="${!!done}">
          ${done ? "✓" : "○"} ${done ? t(lang, "student.markSectionUndone") : t(lang, "student.markSectionDone")}
        </button>
      </div>
      ${body}
    </section>
  `;
}

function formatListItem(section, item, lang) {
  if (section === "terminology") {
    const [arTerm, enTerm, gloss] = item.split("|").map((s) => s.trim());
    return `${arTerm || "—"} — ${enTerm || "—"}${gloss ? `: ${escapeHtml(gloss)}` : ""}`;
  }
  return escapeHtml(item);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}
