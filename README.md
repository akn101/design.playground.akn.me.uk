# AKN Design System

Interactive brand and design system hosted at `https://design.playground.akn.me.uk/`.

Covers **AKN Personal** (`akn.me.uk`, `id.akn.me.uk`, `startpage.akn.me.uk`, `iris.akn.me.uk`) and **AKN Business** (`akn.org.uk`). **Auracare** stays strictly independent.

## Structure

Zero-build static site served directly from `public/`:

- `public/tokens.css` — Canonical CSS custom properties for `personal-light`, `personal-dark`, and `business` registers.
- `public/styles.css` — Architectural docs shell, hairline matrix grids, Monzo/Starling-inspired ratio and voice blocks, overlays, and styles for all 38 components.
- `public/foundations-catalog.js` — 10 Foundations pages (Introduction, Design Principles, Voice & Tone, Colors, Typography, Grid & Layout, Surfaces & Brands, Marks/Icons/Signature + 24 copyable SVG icons, Motion, Ferrofluid).
- `public/components-catalog.js` — 38 interactive Component pages with live playgrounds, toggleable code snippets, and previews.
- `public/app.js` — Hash router (with legacy redirect support), searchable left sidebar, mobile drawer, global `⌘K` Command Menu, `tokens.css` export modal, and stacked Toast viewport.
