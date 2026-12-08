// Local persistence for bookmarks, saved courses, notes, section
// progress, and quiz cards. Keys are namespaced under "yourguide:".
const PREFIX = "yourguide:";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage unavailable (private mode / quota) — state stays in memory only.
  }
}

export const store = {
  // --- bookmarks (resource ids) ---
  getBookmarks() {
    return read("bookmarks", []);
  },
  toggleBookmark(resourceId) {
    const list = this.getBookmarks();
    const next = list.includes(resourceId)
      ? list.filter((id) => id !== resourceId)
      : [...list, resourceId];
    write("bookmarks", next);
    return next;
  },

  // --- saved courses ---
  getSavedCourses() {
    return read("saved-courses", []);
  },
  toggleSavedCourse(courseId) {
    const list = this.getSavedCourses();
    const next = list.includes(courseId)
      ? list.filter((id) => id !== courseId)
      : [...list, courseId];
    write("saved-courses", next);
    return next;
  },

  // --- custom course names ---
  getCourseNames() {
    return read("course-names", {});
  },
  setCourseName(courseId, name) {
    const map = this.getCourseNames();
    if (name.trim()) map[courseId] = name.trim();
    else delete map[courseId];
    write("course-names", map);
    return map;
  },

  // --- section completion: { "courseId:section": true } ---
  getSectionDone() {
    return read("section-done", {});
  },
  toggleSectionDone(courseId, section) {
    const map = this.getSectionDone();
    const key = `${courseId}:${section}`;
    if (map[key]) delete map[key];
    else map[key] = true;
    write("section-done", map);
    return map;
  },

  // --- free-text notes: { "courseId:section": "text" } ---
  getNotes() {
    return read("notes", {});
  },
  setNote(courseId, section, text) {
    const map = this.getNotes();
    if (text.trim()) map[`${courseId}:${section}`] = text.trim();
    else delete map[`${courseId}:${section}`];
    write("notes", map);
    return map;
  },

  // --- structured list items: { "courseId:section": ["a | b | c"] } ---
  getListItems() {
    return read("list-items", {});
  },
  setListItems(courseId, section, items) {
    const map = this.getListItems();
    map[`${courseId}:${section}`] = items;
    write("list-items", map);
    return map;
  },

  // --- quiz cards: { courseId: [{ q, a }] } ---
  getQuiz(courseId) {
    return read(`quiz:${courseId}`, []);
  },
  setQuiz(courseId, cards) {
    write(`quiz:${courseId}`, cards);
  },
};
