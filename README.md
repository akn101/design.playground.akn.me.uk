# AKN Design System

Interactive design-system playground and component catalog hosted at `https://design.playground.akn.me.uk/`.

Covers **AKN Personal** (`akn.me.uk`, `id.akn.me.uk`, `startpage.akn.me.uk`, `iris.akn.me.uk`) and **AKN Business** (`akn.org.uk`). **Auracare** stays strictly separate.

## Structure (v2)

Zero-build static site served directly from `public/`:

- `public/tokens.css` — Canonical CSS custom properties for `personal-light`, `personal-dark`, and `business` registers.
- `public/styles.css` — 2-column docs shell, playground stage cards, overlays, and styles for all 38 components.
- `public/foundations-catalog.js` — 9 interactive Foundations pages (Introduction, Colors, Typography, Grid & Layout, Surfaces & Brands, Marks/Icons/Signature + 24 copyable SVG icons, Motion, Ferrofluid, Rules & Anti-Slop).
- `public/components-catalog.js` — 38 interactive Component pages with live playgrounds, toggleable code snippets, and mini-previews.
- `public/app.js` — Hash router (with legacy v1 hash mapping), searchable left sidebar, mobile drawer, global `⌘K` Command Menu, `tokens.css` export modal, and stacked Toast viewport.
