# دليلك | YOUR GUIDE — Project Memory

## What this project is

A bilingual (Arabic-first) LIS knowledge platform: pure HTML/CSS/Vanilla JS
SPA (no frameworks — explicit constraint, never migrate), hash router in
`src/router.js`, i18n dictionary in `src/i18n/dictionary.js`, local
persistence via `src/store/localStore.js` (localStorage) and
`src/store/idb.js` (IndexedDB for admin records).

## Routes (all working)

`#home`, `#library`, `#library/:id`, `#databases`, `#databases/:id`,
`#tools`, `#tools/:id`, `#student`, `#student/:courseId`, `#opportunities`,
`#opportunities/:id`, `#admin`, `#about`. Unknown hashes fall back to home.

## Key architecture decisions

- Static datasets in `src/data/*.js` merge with admin-created IndexedDB
  records through `src/data/merged.js`; only `published` admin records are
  public. Opportunities fully use this layer; library/databases/tools
  render static sets directly.
- Admin (`#admin`) is linked from the footer only, not the public nav.
- PWA: `public/sw.js` registered from `src/main.js`; precached shell,
  network-first navigations, never caches cross-origin responses.

## Fixed (2026-12)

- Databases category filter was passing `Object.keys(DB_CATEGORIES)` —
  numeric indexes instead of category ids; fixed to pass `DB_CATEGORIES`.
- `merged.js` imports were root-relative (`./store/...` from `src/data/`);
  fixed to correct relative paths.
- `DB_CONFIG`/`TOOL_CONFIG` lacked `titleKey/leadKey/categories/detailRows`
  (definitions were duplicated inline instead); consolidated into configs.
- Missing `TERMINOLOGY` import in `directories.js` restored.
- Opportunities route was a placeholder and had no detail route; both are
  now wired to the existing `opportunities.js` implementation.
- Admin had no section in `index.html` and no route; added `#admin` section
  + route + styles (views.css) matching existing tokens.
- Library reset-filters no longer re-renders from stale input values; it
  clears inputs in place.
- Audience cards: student → `#student`, researcher → `#library`,
  professional → `#tools`.

## Constraints (do not violate)

- Never rebuild, redesign, or migrate to a framework; keep colors/typography
  (`--navy #17324D`, `--teal #168C8C`, `--ivory #F8F7F2`).
- No auth / no cloud sync: admin is local-only by design — document it that
  way; never claim secure authentication or synchronization exists.
- Never invent opportunity/scholarship content.
