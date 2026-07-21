# Project Structure — Conventions

Enterprise-style static site structure. Follow this same pattern for every
new page you add (20-25 pages target).

```
project-root/
├── index.html
├── about.html            (example future page)
├── industries.html       (example future page)
│
├── assets/
│   └── images/           (all images — can be split into per-page
│                          sub-folders later if it grows too large,
│                          e.g. assets/images/homepage/, assets/images/about/)
│
├── css/
│   ├── root.css          ← REQUIRED on every page. Design tokens (:root
│   │                        variables), reset, base typography, layout
│   │                        utilities (.container, .section), reusable
│   │                        components (buttons, header, footer,
│   │                        .section-head, .card/.carousel), and the
│   │                        responsive rules for all of the above.
│   │
│   └── pages/
│       ├── homepage.css  ← only styles for sections that live on index.html
│       ├── about.css     ← only styles for sections that live on about.html
│       └── ...            (one file per page)
│
├── js/
│   ├── main.js            ← REQUIRED on every page. Global behavior:
│   │                        mobile nav toggle, lazy-image loading, and
│   │                        the reusable reveal-on-scroll engine
│   │                        (exposed as `Site.initReveal(selector)`).
│   │
│   └── pages/
│       ├── homepage.js    ← only interactions for index.html
│       │                    (filter chips, carousel, newsletter form)
│       └── ...             (one file per page)
│
└── README.md
```

## Rules for every new page

1. **HTML**: create `<page-name>.html` in the project root.
2. **CSS**: link `css/root.css` FIRST, then `css/pages/<page-name>.css`.
   Every page must load `root.css` — that's what keeps the header,
   footer, buttons, typography, and design tokens identical everywhere.
3. **JS**: include `js/main.js` FIRST, then `js/pages/<page-name>.js`
   (only if that page needs its own interactions).
4. **Never duplicate** a component's CSS/JS into a page file. If you
   notice the same class or function being copy-pasted into a second
   page's file, move it up into `root.css` / `main.js` instead so both
   pages share one source of truth.
5. Keep each page's CSS/JS file scoped to sections that only exist on
   that page (hero variants, page-only grids, page-only forms, etc.).

## Cross-page navigation convention

Every page gets a unique `id` on each of its major `<section>`s
(e.g. `about.html` has `#story`, `#capabilities`, `#industries`,
`#contact` …; `index.html` has `#insights`, `#work`, `#careers` …).

The header nav, footer links, and every CTA button link to those
real anchors — either on the same page (`#story`) or across pages
(`about.html#capabilities`) — instead of placeholder `href="#"`.
When you add a new page, give its sections real `id`s too and wire
the header/footer nav on **every** page to point at them, so the
whole site stays click-through-able like a real product.

`Privacy` / `Terms` / `Cookies` in the footer are intentionally left
as `#` — those are dedicated legal pages outside the scope of the
current 2-page build.

## What changed from the old structure

- `css/style.css` → split into `css/root.css` (shared) and
  `css/pages/homepage.css` (homepage-only sections).
- `css/responsive.css` → its rules were merged into whichever file
  owns that section (shared rules into `root.css`, homepage-section
  rules into `css/pages/homepage.css`) instead of a separate file.
- `js/script.js` → split into `js/main.js` (global: nav, lazy-load,
  reveal engine) and `js/pages/homepage.js` (homepage-only: filter
  chips, carousel, newsletter form).
