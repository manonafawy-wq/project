# دليلك | YOUR GUIDE — Project Specification

## Vision

A bilingual (Arabic-first, English second) knowledge platform for Library and
Information Science (LIS). It serves three audiences — **Students**,
**Researchers**, and **Professionals** — with curated guides, study resources,
opportunities, and professional tools.

## Current Status (Foundation Phase)

This repository currently contains **only the foundation**: a responsive,
bilingual homepage with working navigation and language switching. The
following are explicitly **not yet implemented**:

- The full library (guides, articles, resources catalog)
- Opportunities (jobs, scholarships, conferences, training)
- Admin panel / content management
- Offline support (PWA / offline-first caching)
- User accounts / authentication
- Search across content

Entry-point pages for Students, Researchers, and Professionals are linked from
the homepage but show a placeholder until the full platform is built.

## Brand

| Token        | Value     | Usage                        |
|--------------|-----------|------------------------------|
| `--navy`     | `#17324D` | Headings, dark surfaces      |
| `--teal`     | `#168C8C` | Primary actions, accents     |
| `--ivory`    | `#F8F7F2` | Page background (light)      |
| `--mist`     | `#EEF1F4` | Section / card backgrounds   |
| `--steel`    | `#6C8EAD` | Secondary text, borders      |

## Technical Constraints

- HTML5, CSS3, Vanilla JavaScript only. No frameworks.
- Arabic is the **default** language (`lang="ar"`, `dir="rtl"`).
- Arabic/English switch is instant and persists in `localStorage`
  (key: `yourguide-lang`). Direction (`dir`/`lang` attributes) flips with it.
- All strings live in `src/i18n/dictionary.js`; components never hardcode copy.
- Modular structure:

```
index.html            — single-page shell (semantic landmarks)
src/
  main.js             — entry: wires modules together
  i18n/dictionary.js  — ar/en string dictionary
  i18n/language.js    — language + direction management
  components/
    header.js         — brand + navigation + language switch
    hero.js           — hero section
    audiences.js      — Students / Researchers / Professionals entry cards
    features.js       — what the platform will offer (coming-soon notices)
    footer.js         — footer
  styles/
    base.css          — tokens, reset, typography
    layout.css        — header, footer, container
    components.css    — buttons, cards, nav, switch
    responsive.css    — breakpoints
```

## Navigation (working)

- Home (`#home`)
- Library (`#library`) — placeholder notice, not built yet
- Opportunities (`#opportunities`) — placeholder notice, not built yet
- About (`#about`)
- Language toggle (AR/EN) — works, updates `dir` + `lang`

Audience entry points scroll to a notice and describe what each track will
contain; no dead buttons.

## Non-Goals (this phase)

No academic content is invented. No stub buttons. No data persistence.
