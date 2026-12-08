// Tiny hash router. Routes:
//   #home | #library | #library/:id | #student | #student/:courseId
//   #opportunities | #about
import { renderLibrary, renderResourceDetail, renderSavedResources } from "./views/library.js";
import { renderStudentPlan, renderCourse } from "./views/student.js";
import { renderDatabases, renderDatabaseDetail, renderTools, renderToolDetail } from "./views/directories.js";
import { renderOpportunities, renderOpportunityDetail } from "./views/opportunities.js";
import { renderAdmin } from "./views/admin.js";
import { renderAbout } from "./components/sections.js";

export function currentRoute() {
  return window.location.hash.replace(/^#/, "") || "home";
}

function makeRoute(sectionId, rootId) {
  return {
    section: document.getElementById(sectionId),
    root: document.getElementById(rootId),
  };
}

export function routeView(hash, lang) {
  const [head, param] = hash.split("/");

  const routes = {
    home: [makeRoute("home", "hero"), makeRoute(null, "audiences-content"), makeRoute(null, "features-content")],
    library: [makeRoute("library", "library-root")],
    "library-detail": [makeRoute("library-detail", "library-detail-root")],
    databases: [makeRoute("databases", "databases-root")],
    "databases-detail": [makeRoute("databases-detail", "databases-detail-root")],
    tools: [makeRoute("tools", "tools-root")],
    "tools-detail": [makeRoute("tools-detail", "tools-detail-root")],
    student: [makeRoute("student", "student-root")],
    "student-detail": [makeRoute("student-detail", "student-detail-root")],
    opportunities: [makeRoute("opportunities", "opportunities-root")],
    "opportunities-detail": [makeRoute("opportunities-detail", "opportunities-detail-root")],
    admin: [makeRoute("admin", "admin-root")],
    about: [makeRoute("about", "about-content")],
  };

  document
    .querySelectorAll("[data-page-section]")
    .forEach((el) => el.classList.add("hidden-route"));

  let key = head;
  if (head === "library" && param) key = "library-detail";
  if (head === "student" && param) key = "student-detail";
  if (head === "databases" && param) key = "databases-detail";
  if (head === "tools" && param) key = "tools-detail";
  if (head === "opportunities" && param) key = "opportunities-detail";
  if (!(key in routes)) key = "home";

  routes[key].forEach(({ section, root }) => {
    if (section) section.classList.remove("hidden-route");
    if (!root) return;
    switch (key) {
      case "home":
        // static sections already rendered in renderStatic()
        break;
      case "library":
        renderLibrary(root, lang);
        break;
      case "library-detail":
        renderResourceDetail(root, lang, param);
        break;
      case "databases":
        renderDatabases(root, lang);
        break;
      case "databases-detail":
        renderDatabaseDetail(root, lang, param);
        break;
      case "tools":
        renderTools(root, lang);
        break;
      case "tools-detail":
        renderToolDetail(root, lang, param);
        break;
      case "student":
        renderStudentPlan(root, lang);
        break;
      case "student-detail":
        renderCourse(root, lang, param);
        break;
      case "opportunities":
        renderOpportunities(root, lang);
        break;
      case "opportunities-detail":
        renderOpportunityDetail(root, lang, param);
        break;
      case "admin":
        renderAdmin(root, lang);
        break;
      case "about":
        if (!root.childElementCount) renderAbout(root, lang);
        break;
      default:
        break;
    }
  });
}

export { renderSavedResources };
