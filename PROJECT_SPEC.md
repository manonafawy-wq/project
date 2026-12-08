# دليلك | YOUR GUIDE — Project Specification

## Vision

A bilingual (Arabic-first, English second) knowledge platform for Library and
Information Science (LIS). It serves students, researchers, and professionals
with a curated library, databases and tools directories, a customizable study
plan, an opportunities hub, and a local admin dashboard.

## Actual Status (implemented)

The project is a complete single-page application (SPA) built with **HTML5,
CSS3, and Vanilla JavaScript only — no frameworks** — wired together with a
hash router.

### Working, connected features

- **Home** (`#home`): hero, audience cards, feature cards, about, footer.
- **Knowledge Library** (`#library`, `#library/<id>`): search, category /
  language / access filters, sorting, bookmarks (localStorage), detail pages.
- **Databases directory** (`#databases`, `#databases/<id>`): search, category
  filter (named categories), detail pages with related entries, bookmarks,
  bilingual terminology glossary.
- **Professional tools directory** (`#tools`, `#tools/<id>`): same pattern.
- **Student Guide** (`#student`, `#student/<courseId>`): 4-year plan
  (8 semesters × 3 courses), per-course template (notes, terminology,
  people, references, databases, related courses, quiz, section completion
  progress), custom course names — all persisted in localStorage.
- **Opportunities Hub** (`#opportunities`, `#opportunities/<id>`): search,
  country / category / level / format / status filters, sorting, bookmarks,
  detail pages. Data comes from the merged layer (static datasets +
  published admin records from IndexedDB).
- **Admin dashboard** (`#admin`): linked from the footer only (not a public
  nav item). Tabs: Overview (counts, recent, drafts), Content (CRUD editor
  with duplicate-URL check), Backup (JSON export/import). Records live in
  IndexedDB.
- **Bilingual AR/EN** with instant RTL/LTR switch, persisted in localStorage.
- **PWA**: `public/manifest.webmanifest` linked from `index.html`;
  `public/sw.js` registered from `src/main.js` (precached app shell,
  network-first navigations, cache-first assets, never caches
  cross-origin responses).

## Architecture

```
index.html                 — SPA shell: one <section> per route
src/
  main.js                  — entry: renders shell, wires router, registers SW
  router.js                — hash router (#home, #library/:id, #databases/:id,
                             #tools/:id, #student/:courseId, #opportunities/:id,
                             #admin, #about)
  i18n/
    dictionary.js          — full ar/en string dictionary
    language.js            — language + direction management
  components/              — header, hero, sections (audiences/features/about), footer
  views/                   — library, directories (databases+tools), student,
                             opportunities, admin
  data/                    — static datasets (resources, databases, tools,
                             opportunities, studyPlan) + merged.js
                             (static + admin records, publish-status filter)
  store/
    localStore.js          — localStorage (bookmarks, courses, notes, quiz)
    idb.js                 — IndexedDB (admin records, recent, settings)
  styles/                  — base tokens, layout, components, views, responsive
public/
  manifest.webmanifest     — PWA manifest (theme #17324D, bg #F8F7F2)
  sw.js                    — service worker
```

## Brand

| Token        | Value     | Usage                        |
|--------------|-----------|------------------------------|
| `--navy`     | `#17324D` | Headings, dark surfaces      |
| `--teal`     | `#168C8C` | Primary actions, accents     |
| `--ivory`    | `#F8F7F2` | Page background (light)      |
| `--mist`     | `#EEF1F4` | Section / card backgrounds   |
| `--steel`    | `#6C8EAD` | Secondary text, borders      |

## Limitations (honest scope)

- **No authentication.** The admin dashboard is a local tool, not a secured
  area; anyone with the `#admin` link can use it in their own browser.
- **No cloud sync.** Admin records, bookmarks, and study data live in the
  user's browser (IndexedDB / localStorage) and do not sync across devices.
- **Offline support covers the app shell and previously visited content
  only.** Updating opportunities or external resources requires internet.
- Opportunity content is verified against official sources as of the
  `verified` date recorded per entry; deadlines must be confirmed on the
  official website.
