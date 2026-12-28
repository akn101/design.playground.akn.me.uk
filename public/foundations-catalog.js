/* ══════════════════════════════════════════════════════════════════════════
   AKN Design System — Foundations Catalog (9 interactive pages)
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  var SIG_STROKES = [
    {
      d: "M.91,202.72c-.55,1.03-1.35,2.85-.62,4.19,1.35,2.47,7.05,1.69,9.17,1.39,24.58-3.4,57.69-34,57.69-34,24.55-22.68,36.82-34.02,49.42-48.5,26.69-30.67,34.46-47.74,36.74-52.98,1.39-3.19,17-39.65,7.44-46.41-3.8-2.68-10.15.3-12.58,1.44-28.49,13.38-61.65,141.72-58.28,180.8",
      delay: 0,
      duration: 0.32,
      width: 2.0,
    },
    {
      d: "M57.02,182.88c14.9-7.97,26.55-15.77,34.66-21.64,23.63-17.1,40.21-37.27,73.37-77.62,0,0,6.73-8.19,15.73-32.24.34-.9.25-1.89.25-1.89-.03-.4-.11-1.26-.49-1.44-.84-.39-2.97,2.52-3.44,3.17-12.99,18.05-22.34,42.98-22.34,42.98-3.58,9.56-5.37,14.34-6.96,18.28-9.59,23.83-25.43,57.93-28.32,62.67-.83,1.36-1.12,2.15-1.7,3.72-.5,1.36-1.33,3.6-.72,4.02.44.3,1.5-.28,2.1-.95.49-.54.65-1.12.69-1.22,1.12-3.73,3.79-6.8,5.68-10.21,4.17-7.51,12.38-21.07,17.05-28.11,3.24-4.89,5.97-8.45,6.47-9.4.05-.09.31-.6.41-.56.08.03.02.38,0,.5-1.29,8.13-5.57,15.46-5.57,15.46s-4.35,7.44-6.29,25.05c0,0-.4,3.62,1.08,7.94.36,1.06.83,2.11,1.85,2.86,0,0,1.51,1.1,3.93.85,8.88-.94,23.01-45.73,23.24-46.61,0-.02.04-.16.13-.31.22-.4.67-.72.82-.66.28.12-.02,1.75-.84,4.37-2.59,8.24-8.12,19.22-11.78,29.99-1.01,2.97-2.61,8.08-2.22,8.23.25.1,1.21-1.83,1.48-2.37,3.57-7.08,9.05-15.07,14.14-22.49,6.51-9.5,8.21-10.34,10.27-13.61,0,0,1.19-1.89,4.09-4.67.09-.09.48-.46,1.09-.81.74-.43,1.52-.88,2.4-.65.59.16,1.12.61,1.37,1.16.33.74.09,1.52,0,1.81-3.74,11.56-5.6,15.53-5.6,15.53-1.11,2.38-5.04,11.07-2.85,20.2.57,2.36,1.45,5.81,4.39,7.56,3.78,2.25,8.62.3,10.71-.54,10.16-4.09,10.97-12.81,20.4-25.4.13-.17,2.68-3.58,3.06-8.21.16-2.02-.21-2.72-.66-3.03-1.17-.81-3.45.65-4.61,1.42-4.62,3.02-7.2,7.29-8.19,9.05-2.43,4.29-5.94,10.51-4.58,17.82.37,1.97.87,4.68,2.69,5.38,2.92,1.12,8.13-3.41,10.12-8.58.75-1.94.36-2.2,1.13-6.17,1.17-5.98,3.35-11.99,4.14-11.84.52.1.46,2.88.31,4.58-.58,6.62-3.51,8.01-4.36,13.92-.29,2.02-.9,6.27,1.6,9.83.32.45,2.87,3.97,6.45,3.87,1.97-.06,3.46-1.19,4.45-2.05,7.66-6.66,14.93-12.72,17.18-21.93,0,0,.62-11.49,2.62-16.99.15-.4.38-.85.84-1.76.4-.78.67-1.24,1.19-1.58.25-.17.65-.39.93-.31.67.2.86,5.49.82,6.37-.19,4.64-4.4,9.23-5.61,12.06-.98,2.3-1.42,4.62-2.31,9.25-3.37,17.55-3.65,42.01-10.13,64.07-5.09,17.31-12.47,27.92-15.6,32.11-1.17,1.57-11.68,15.29-28.2,21.35-3.54,1.3-7.24,2.21-10.22.45-4.26-2.51-4.99-9.28-4.38-13.64.63-4.51,2.87-7.65,3.51-8.53,29.34-40.16,46.93-55.33,46.93-55.33,16.02-13.81,30.56-29.27,46.09-43.63,21.31-19.7,53.98-49.92,82.58-82.62,16.11-18.42,37.64-45.3,59.89-81.12",
      delay: 0.24,
      duration: 0.85,
      width: 2.0,
    },
    {
      d: "M319.43,48.9c-12.89,34.89-23.61,63.66-31.56,85.12-11.82,31.89-15.75,42.78-19.99,51.09-.54,1.06-2.28,4.42-3.89,9.23-2.68,8.02-3.34,15.14-3.45,20.12",
      delay: 1.0,
      duration: 0.16,
      width: 2.0,
    },
    {
      d: "M284.64,151.16c.27-.54.78-1.32,1.65-1.64,2.27-.83,4.98,2.21,5.37,2.65,1.56,1.75,2.12,3.59,2.2,3.87,1.97,6.46,4.64,12.69,6.85,19.07,1.08,3.11,3.81,10.33,9.24,17.85,3.74,5.17,6.06,8.29,10.52,10.04.45.18,8.42,3.17,15.04-.94,2.81-1.74,4.6-5.84,8.07-13.96,6.38-14.94,6.72-23.05,8.08-26.08.06-.13.25-.54.21-1.07-.11-1.46-1.89-2.64-3.18-3.01-.9-.26-2.83-.49-6.19,1.92-5.65,4.05-8.03,10.31-10.11,15.97,0,0-3.15,8.58-2.33,14.66.14,1.06.58,2.7,1.21,4.25.63,1.56.99,1.9,1.18,2.05,1.27,1.06,3.37.96,4.77.14.41-.24.67-.49,1.75-1.84,1.09-1.37,2.32-2.98,2.68-3.52,2.66-4,7.79-17.43,9.87-26,.41-1.68,1.64-7.09,1.76-7.83,0-.03.02-.13.06-.27.13-.49.35-.82.54-1.11.08-.12.37-.55.89-1,.21-.19.32-.28.36-.26.3.14-1.01,3.62-1.13,3.94-1.55,4.13-4.69,12.57-5.76,19.93,0,0-.37,2.58.19,6.46.22,1.5.53,2.72,1.45,3.8.31.37,1.07,1.25,2.32,1.6.89.25,1.96.2,3.74-.6,1.75-.8,3.9-2.2,7.17-6.18,1.04-1.26,1.92-2.45,3.1-4.17,2.64-3.83,4.52-7.03,5.68-9.04,1.63-2.83,4.05-7.06,6.93-13,2.63-5.43,4.61-9.51,6.47-14.91,2.3-6.67,3.24-11.97,4.25-17.65.99-5.52,2.01-10.35,4.05-20.01,0,0,.55-2.61,2.34-6.11.1-.19.28-.48.48-.76.19-.26.53-.74.63-.69.15.07-.29,1.28-.34,1.42-2.25,6.27-3.23,12.93-4.91,19.39-1.91,7.37-3.41,15.8-6.39,32.65-1.31,7.38-1.52,8.57-1.52,8.57-.71,4.07-1.76,10.29-3.23,17.8-2.33,11.9-.8,2.08-2.33,9.01-.22,1-.85,3.92-3.05,6.49-1.11,1.29-1.67,1.4-2,1.31-.93-.26-1.08-2.38-1.14-3.27-.38-5.92,2.65-13.42,4.01-16.74,3.55-8.65,4.52-10.89,6.31-14.14,2.15-3.92,4.01-6.63,7.23-8.57,1.67-1,3.7-2.23,5.85-1.75,4.23.95,6.5,7.99,6.51,13.21.01,7.65-4.82,13.25-8.32,17.29-5.1,5.89-15.64,14.65-17.77,15.5-.15.06-.9.34-1.27,1.04-.29.55-.38,1.38-.08,1.68.82.85,5.15-1.77,8.31-4.21,1.26-.97,3.83-3.07,10.01-10.93,3.62-4.6,8.64-11.38,11.17-14.27,0,0,.07-.08,2.25-2.58.2-.35.46-.73.6-.69.26.09-.02,1.62-.11,2.13-.65,3.53-2.64,5.08-4.33,8.97-.26.59-.56,1.51-1.16,3.33-2.07,6.28-2.15,8.51-2.14,9.49,0,3.11.85,4.17,1.21,4.55.25.27,1.28,1.31,2.77,1.34.92.02,1.56-.35,2.55-.92.4-.23,1.13-.68,2.9-2.35.58-.54,1.33-1.26,2.14-2.14,2.23-2.44,5.35-6.73,6.93-10.5.5-1.2,1.34-2.27,1.7-3.52.07-.26.31-1.13,1.08-1.76.17-.14.62-.51.85-.39.5.27-.31,2.7-.61,3.63-2.08,6.34-4.58,12.56-6.38,18.99-.15.53-.3.75-.61,1.19-.31.43-.41.42-.44.41-.26-.06-.2-1.2-.18-1.48.18-3.18,2.19-6.09,2.19-6.09,4.93-7.13,5.77-8.03,5.77-8.03,6.12-6.59,9.18-9.89,12.05-12.44,9.99-8.88,18.83-14.07,23.82-16.96,7.7-4.46,12.26-6.23,16.77-7.37,3.07-.77,5.68-1.14,7.52-1.34",
      delay: 1.12,
      duration: 0.72,
      width: 2.0,
    },
    {
      d: "M 422,118 C 422,116 424,115 424,117 C 424,119 422,120 422,118",
      delay: 1.62,
      duration: 0.08,
      width: 2.8,
    },
    {
      d: "M31.97,241.88c4.54.99,11.33,2.19,19.65,2.59,6.94.33,11.66-.06,21.48-.79,10.48-.79,20.97-1.5,31.45-2.26,22.11-1.6,21.31-1.24,32.36-2.28,7.7-.72,6.38-.74,26.31-2.81,11.8-1.22,14.01-1.4,20.27-2.15,9.67-1.16,9.87-1.41,21.64-2.93,14-1.81,15.91-1.76,26.94-3.3,7.04-.99,8.81-1.37,18.3-2.87,10.53-1.66,19-2.84,35.95-5.21,12.8-1.78,23.18-3.23,37.16-5.02,7.45-.95,14.92-1.87,26.36-3.49,10.37-1.47,8.56-1.32,14.03-2.04,13.2-1.73,18.13-1.83,32.23-3.74,5.74-.78,4.32-.68,9.48-1.37,10.66-1.43,16.42-1.81,33.93-3.38,14.15-1.27,11.96-1.17,18.81-1.73,10.98-.9,19.18-1.38,26.6-1.81,16.32-.94,28.18-1.33,31.62-1.44,3.91-.12,7.21-.21,9.6-.26",
      delay: 1.78,
      duration: 0.36,
      width: 1.5,
    },
  ];

  var AKN_UI_ICONS = [
    ["command", '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>'],
    ["lock", '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'],
    ["sun", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
    ["moon", '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'],
    ["search", '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'],
    ["copy", '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'],
    ["check", '<path d="M5 12.5l4.5 4.5L19 7.5"/>'],
    ["arrow-right", '<path d="M5 12h14M13 6l6 6-6 6"/>'],
    ["arrow-up-right", '<path d="M7 17L17 7M9 7h8v8"/>'],
    ["chevron-right", '<path d="M9 6l6 6-6 6"/>'],
    ["chevron-down", '<path d="M6 9l6 6 6-6"/>'],
    ["close", '<path d="M6 6l12 12M18 6L6 18"/>'],
    ["menu", '<path d="M4 7h16M4 12h16M4 17h16"/>'],
    ["plus", '<path d="M12 5v14M5 12h14"/>'],
    ["minus", '<path d="M5 12h14"/>'],
    ["calendar", '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'],
    ["clock", '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'],
    ["file", '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>'],
    ["folder", '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
    ["terminal", '<path d="M4 17l6-5-6-5M12 19h8"/>'],
    ["sliders", '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'],
    ["bell", '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'],
    ["info", '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'],
    ["alert", '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>'],
  ];

  window.AKN_UI_ICONS = AKN_UI_ICONS;

  window.AKN_FOUNDATIONS = [
    /* 1. Introduction */
    {
      id: "introduction",
      title: "Introduction",
      summary: "One shared DNA uniting AKN Personal and AKN Business — warm paper and obsidian neutrals, signal orange accent, hairline structure, and a single optical motion curve.",
      render: function (ctx) {
        var featured = [
          ["button", "Button", "Primary, secondary, ghost, danger, loading & sizes"],
          ["dialog", "Dialog & Modal", "Accessible modal & destructive confirmation dialogs"],
          ["command-menu", "Command Menu", "Live ⌘K keyboard palette across all 48 pages"],
          ["table", "Table", "Sortable hairline data table with tabular-nums"],
          ["input", "Input & OTP", "Prefix/suffix, search, password & 6-digit OTP"],
          ["toast", "Toast", "Stacked notifications with action & undo"],
        ];

        ctx.mount.innerHTML =
          '<div class="doc-header">' +
          '<p class="doc-kicker"><span class="accent">Foundations</span> · Canonical reference · 2026-12-28</p>' +
          '<h1 class="doc-title">AKN Design <em>System</em></h1>' +
          '<p class="doc-lead">Built as a zero-dependency interactive catalog for <strong>akn.me.uk</strong>, <strong>akn.org.uk</strong>, <strong>id.akn.me.uk</strong>, <strong>startpage.akn.me.uk</strong>, and <strong>iris.akn.me.uk</strong>. Switch registers in the top bar at any time to preview every token and component across Personal Light, Personal Dark, and Business.</p>' +
          "</div>" +
          '<div class="metrics-strip">' +
          '<div class="metric-card"><div class="metric-val">3</div><div class="metric-lbl">Registers</div></div>' +
          '<div class="metric-card"><div class="metric-val">9</div><div class="metric-lbl">Foundations</div></div>' +
          '<div class="metric-card"><div class="metric-val">' + (window.AKN_COMPONENTS ? window.AKN_COMPONENTS.length : 38) + '</div><div class="metric-lbl">Components</div></div>' +
          '<div class="metric-card"><div class="metric-val">0</div><div class="metric-lbl">Dependencies</div></div>' +
          "</div>" +
          '<section class="doc-section">' +
          '<h2 class="doc-h2">Live surfaces</h2>' +
          '<div class="live-grid">' +
          '<a class="live-card" href="https://akn.me.uk" target="_blank" rel="noopener noreferrer"><span class="live-meta">Personal · 900px</span><span class="live-domain">akn.me.uk <span class="arr">↗</span></span><span class="live-desc">Asymmetric masthead, Ferrofluid beside bio, 3-col Work ledger, Contact hover menu, centred signature, secret clock tray.</span></a>' +
          '<a class="live-card" href="https://akn.org.uk" target="_blank" rel="noopener noreferrer"><span class="live-meta">Business · Full-bleed</span><span class="live-domain">akn.org.uk <span class="arr">↗</span></span><span class="live-desc">Colour-world takeovers, bare top-right AKN mark, zero eyebrow, horizontal footer rows, thin line-art monument.</span></a>' +
          '<a class="live-card" href="https://id.akn.me.uk" target="_blank" rel="noopener noreferrer"><span class="live-meta">Identity · 900px</span><span class="live-domain">id.akn.me.uk <span class="arr">↗</span></span><span class="live-desc">Monochrome obsidian auth card with direct &ldquo;Sign in to &lt;App&gt;&rdquo; heading and zero boxed context pills.</span></a>' +
          '<a class="live-card" href="https://startpage.akn.me.uk" target="_blank" rel="noopener noreferrer"><span class="live-meta">Deck &amp; E-Ink</span><span class="live-domain">startpage.akn.me.uk <span class="arr">↗</span></span><span class="live-desc">High-contrast command deck, TV mode, and pure matte white e-ink /display overlay.</span></a>' +
          '<a class="live-card" href="https://iris.akn.me.uk" target="_blank" rel="noopener noreferrer"><span class="live-meta">Gallery</span><span class="live-domain">iris.akn.me.uk <span class="arr">↗</span></span><span class="live-desc">Zero-chrome photography archive with aspect-honest frames and lightbox navigation.</span></a>' +
          '<div class="live-card live-card--boundary"><span class="live-meta">Entity Boundary</span><span class="live-domain">Auracare</span><span class="live-desc">Separate clinical/pharmacy company (<code>auracarehq/*</code>). Own brand system — zero shared tokens, logos, or copy.</span></div>' +
          "</div>" +
          "</section>" +
          '<section class="doc-section">' +
          '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px">' +
          '<h2 class="doc-h2" style="margin:0">Explore components</h2>' +
          '<a class="link-editorial mono-dim" href="#/components">View all components →</a>' +
          "</div>" +
          '<div class="live-grid">' +
          featured.map(function (item) {
            return (
              '<a class="live-card" href="#/components/' + item[0] + '">' +
              '<span class="live-meta">Component</span>' +
              '<span class="live-domain">' + item[1] + ' <span class="arr">→</span></span>' +
              '<span class="live-desc">' + item[2] + "</span>" +
              "</a>"
            );
          }).join("") +
          "</div>" +
          "</section>";
      },
    },

    /* 2. Colors */
    {
      id: "colors",
      title: "Colors",
      summary: "Warm stone neutrals, obsidian dark surfaces, bone editorial plates, and signal orange accents. Click any swatch to copy its value.",
      render: function (ctx) {
        var groups = [
          {
            title: "Warm Stone Neutral Ramp",
            swatches: [
              ["stone-50", "#FAFAF7", "--stone-50"],
              ["stone-100", "#F3F1EB", "--stone-100"],
              ["stone-150", "#ECE9E1", "--stone-150"],
              ["stone-200", "#E2DED3", "--stone-200"],
              ["stone-300", "#CFCBC0", "--stone-300"],
              ["stone-400", "#ABA69A", "--stone-400"],
              ["stone-500", "#878278", "--stone-500"],
              ["stone-600", "#666259", "--stone-600"],
              ["stone-700", "#4A4741", "--stone-700"],
              ["stone-800", "#2C2A26", "--stone-800"],
              ["stone-900", "#161513", "--stone-900"],
              ["stone-950", "#0A0A09", "--stone-950"],
            ],
          },
          {
            title: "Personal Light · akn.me.uk",
            swatches: [
              ["Ground", "#FAFAF7", "--bg"],
              ["Backing", "#FFFFFF", "--backing"],
              ["Surface", "#F3F1EB", "--surface"],
              ["Primary Ink", "#161513", "AAA 17.8:1"],
              ["Muted Ink", "#6E6A62", "AA 5.1:1"],
              ["Signal Accent", "#EA580C", "Primary action"],
            ],
          },
          {
            title: "Personal Dark · akn.me.uk",
            swatches: [
              ["Ground", "#0E0E0D", "--bg"],
              ["Backing", "#161513", "--backing"],
              ["Surface", "#1D1C19", "--surface"],
              ["Primary Ink", "#ECEAE3", "AAA 15.9:1"],
              ["Muted Ink", "#8E8980", "AA 5.3:1"],
              ["Signal Accent", "#FF5B12", "Primary action"],
            ],
          },
          {
            title: "Business Colour Worlds · akn.org.uk",
            swatches: [
              ["Obsidian", "#0A0A09", "Hero & footer"],
              ["Studio Charcoal", "#11100E", "Work chapters"],
              ["Bone", "#F2EDE4", "Editorial chapter"],
              ["Signal Orange", "#FF5B12", "Statement band"],
              ["Orange Ink", "#1A0A02", "AAA 6.3:1 on orange"],
            ],
          },
          {
            title: "Semantic Status (Light / Dark pair)",
            swatches: [
              ["Success (Light)", "#15803D", "--ok"],
              ["Success (Dark)", "#4ADE80", "--ok"],
              ["Warning (Light)", "#B45309", "--warn"],
              ["Warning (Dark)", "#FBBF24", "--warn"],
              ["Danger (Light)", "#B91C1C", "--danger"],
              ["Danger (Dark)", "#F87171", "--danger"],
              ["Info (Light)", "#1D4ED8", "--info"],
              ["Info (Dark)", "#60A5FA", "--info"],
            ],
          },
          {
            title: "AKN ID & E-Ink Display",
            swatches: [
              ["ID Ground", "#090910", "id.akn.me.uk"],
              ["ID Surface", "#11111B", "Auth card"],
              ["ID Ink", "#F2F2F7", "Primary text"],
              ["E-Ink Paper", "#F6F5F0", "startpage"],
              ["E-Ink White", "#FFFFFF", "/display"],
              ["E-Ink Ink", "#111111", "1.5px rules"],
            ],
          },
        ];

        ctx.mount.innerHTML =
          ctx.header("Foundations", "Colors", this.summary) +
          '<div class="palette-groups">' +
          groups.map(function (g) {
            return (
              "<div>" +
              '<h2 class="palette-group-title">' + g.title + "</h2>" +
              '<div class="swatch-grid">' +
              g.swatches.map(function (sw) {
                return (
                  '<button type="button" class="swatch" data-copy-hex="' + sw[1] + '" aria-label="Copy ' + sw[0] + " " + sw[1] + '">' +
                  '<span class="swatch-chip" style="background:' + sw[1] + '"></span>' +
                  '<span class="swatch-meta">' +
                  '<span class="swatch-name">' + sw[0] + "</span>" +
                  '<span class="swatch-hex">' + sw[1] + "</span>" +
                  '<span class="swatch-sub">' + sw[2] + "</span>" +
                  "</span></button>"
                );
              }).join("") +
              "</div></div>"
            );
          }).join("") +
          "</div>";

        ctx.mount.querySelectorAll("[data-copy-hex]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var hex = btn.getAttribute("data-copy-hex");
            ctx.copyText(hex, "Copied " + hex);
            var h = btn.querySelector(".swatch-hex");
            if (h) {
              h.textContent = "Copied";
              setTimeout(function () { h.textContent = hex; }, 1000);
            }
          });
        });
      },
    },

    /* 3. Typography */
    {
      id: "typography",
      title: "Typography",
      summary: "Three deliberate font pairings across Personal, Business, and E-Ink registers. Never fall back to generic default stacks.",
      render: function (ctx) {
        var scaleRows = [
          ["Display", "56px / 0.98", "-0.03em", "var(--display-font)", "Unusually sharp"],
          ["H1", "40px / 1.06", "-0.025em", "var(--display-font)", "Design System"],
          ["H2", "24px / 1.20", "-0.02em", "var(--display-font)", "Component tokens"],
          ["H3", "16px / 1.35", "-0.015em", "var(--sans-font)", "Interactive state"],
          ["Body", "14.5px / 1.60", "0", "var(--sans-font)", "Hairline structure across every surface."],
          ["Small", "13px / 1.50", "0", "var(--sans-font)", "Secondary descriptions and metadata"],
          ["Mono Label", "10.5px / 1.40", "0.10em", "var(--mono-font)", "FOUNDATIONS · 2026-12-28"],
        ];

        ctx.mount.innerHTML =
          ctx.header("Foundations", "Typography", this.summary) +
          '<div class="field" style="max-width:100%;margin-bottom:18px">' +
          '<label class="field-label" for="specimen-input">Live specimen text</label>' +
          '<input id="specimen-input" class="input" type="text" value="We build unusually sharp systems." maxlength="80" />' +
          "</div>" +
          '<article class="type-card"><div class="type-meta"><span class="mono-tag">Personal · akn.me.uk</span><span class="mono-dim">Newsreader · IBM Plex Sans · IBM Plex Mono</span></div><p class="type-sample-personal" data-specimen>We build unusually sharp systems.</p><p class="doc-p" style="margin:0;font-family:\'IBM Plex Sans\',sans-serif">Body copy sits in IBM Plex Sans at <code>14.5–15px / 1.62</code> with natural italics and hairline-underlined links. Tabular mono marks years, frame IDs, and clocks.</p></article>' +
          '<article class="type-card"><div class="type-meta"><span class="mono-tag">Business · akn.org.uk</span><span class="mono-dim">Instrument Serif · Bricolage Grotesque · IBM Plex Mono</span></div><p class="type-sample-business"><span data-spec-pre>We build </span><em data-spec-em>unusually sharp</em><span data-spec-suf> systems.</span></p><p class="doc-p" style="margin:0;font-family:\'Bricolage Grotesque\',sans-serif">One italic Instrument Serif phrase in <code>#FF5B12</code> inside crisp Bricolage Grotesque headlines. Uppercase mono tags carry <code>0.12–0.14em</code> tracking.</p></article>' +
          '<article class="type-card type-card--eink"><div class="type-meta"><span class="mono-tag mono-tag--eink">E-Ink · /display</span><span class="mono-dim">JetBrains Mono · tabular-nums</span></div><p class="type-sample-eink" data-specimen>We build unusually sharp systems.</p><p class="mono" style="margin:0;font-size:0.72rem;font-variant-numeric:tabular-nums;color:#525049">16:04 UTC · 194/194 PASS · 0PX RADIUS · 1.5PX #111111 RULE</p></article>' +
          '<section class="doc-section"><h2 class="doc-h2">Type scale</h2><div class="table-wrap"><table class="spec-table"><thead><tr><th>Role</th><th>Size / LH</th><th>Tracking</th><th>Sample</th></tr></thead><tbody>' +
          scaleRows.map(function (r) {
            return (
              "<tr><td><strong>" + r[0] + "</strong></td>" +
              '<td class="mono tnum" style="white-space:nowrap">' + r[1] + "</td>" +
              '<td class="mono tnum">' + r[2] + "</td>" +
              '<td style="font-family:' + r[3] + ';font-size:' + (r[0] === "Display" ? "1.65rem" : r[0] === "H1" ? "1.3rem" : r[0] === "H2" ? "1.1rem" : r[0] === "Mono Label" ? "10.5px" : "0.88rem") + ';letter-spacing:' + r[2] + '">' + r[4] + "</td></tr>"
            );
          }).join("") +
          "</tbody></table></div></section>";

        var inp = ctx.mount.querySelector("#specimen-input");
        var targets = ctx.mount.querySelectorAll("[data-specimen]");
        var pre = ctx.mount.querySelector("[data-spec-pre]");
        var em = ctx.mount.querySelector("[data-spec-em]");
        var suf = ctx.mount.querySelector("[data-spec-suf]");
        inp.addEventListener("input", function () {
          var t = inp.value || "We build unusually sharp systems.";
          targets.forEach(function (el) { el.textContent = t; });
          var words = t.trim().split(/\s+/);
          if (words.length >= 4) {
            pre.textContent = words.slice(0, 2).join(" ") + " ";
            em.textContent = words.slice(2, Math.min(4, words.length - 1)).join(" ");
            suf.textContent = " " + words.slice(Math.min(4, words.length - 1)).join(" ");
          } else if (words.length >= 2) {
            pre.textContent = words[0] + " ";
            em.textContent = words.slice(1).join(" ");
            suf.textContent = "";
          } else {
            pre.textContent = "";
            em.textContent = t;
            suf.textContent = "";
          }
        });
      },
    },

    /* 4. Grid & Layout */
    {
      id: "grid",
      title: "Grid & Layout",
      summary: "Three disciplined frame geometries, a 4px spacing scale, and breakpoints tested at 390px, 960px, and 1440px.",
      render: function (ctx) {
        var spacings = [
          ["--sp-1", "4px"], ["--sp-2", "8px"], ["--sp-3", "12px"], ["--sp-4", "16px"],
          ["--sp-5", "20px"], ["--sp-6", "24px"], ["--sp-8", "32px"], ["--sp-10", "40px"],
          ["--sp-12", "48px"], ["--sp-16", "64px"], ["--sp-24", "96px"],
        ];
        var cells = "";
        for (var i = 1; i <= 12; i++) cells += '<div class="grid-col-cell">' + i + "</div>";

        ctx.mount.innerHTML =
          ctx.header("Foundations", "Grid & Layout", this.summary) +
          '<div class="demo-card">' +
          '<div class="demo-head"><div class="demo-head-info"><div class="demo-head-title">12-column hairline grid</div><div class="demo-head-desc">Collapses to 6 columns below 640px and 1-column stacks for cards.</div></div>' +
          '<div class="demo-controls"><div class="tabs-pill" id="grid-mode-tabs"><button type="button" class="tab-pill-btn is-active" data-gm="12">12-col</button><button type="button" class="tab-pill-btn" data-gm="personal">900px Personal</button><button type="button" class="tab-pill-btn" data-gm="biz">Full-bleed Biz</button></div></div></div>' +
          '<div class="demo-stage demo-stage--col">' +
          '<div class="layout-demo-frame" id="grid-preview-frame"><div class="grid-cols-12">' + cells + "</div></div>" +
          "</div></div>" +
          '<section class="doc-section"><h2 class="doc-h2">Spacing scale</h2><div class="card">' +
          spacings.map(function (sp) {
            return '<div class="space-row"><code style="font-size:11px">' + sp[0] + '</code><span class="mono-dim tnum">' + sp[1] + '</span><div class="space-bar" style="width:' + sp[1] + '"></div></div>';
          }).join("") +
          "</div></section>" +
          '<section class="doc-section"><h2 class="doc-h2">Breakpoints</h2><div class="table-wrap"><table class="spec-table"><thead><tr><th>Token</th><th>Width</th><th>Behaviour</th></tr></thead><tbody>' +
          '<tr><td><strong>Mobile</strong></td><td class="mono tnum">390px</td><td>Drawer sidebar, 1-col grids, horizontal-scroll tables, 0px overflow</td></tr>' +
          '<tr><td><strong>Collapse</strong></td><td class="mono tnum">960px</td><td>Sticky sidebar switches to slide-over drawer; compact topbar controls</td></tr>' +
          '<tr><td><strong>Tablet</strong></td><td class="mono tnum">1080px</td><td>Component index switches from 3 columns to 2 columns</td></tr>' +
          '<tr><td><strong>Desktop</strong></td><td class="mono tnum">1440px</td><td>252px sticky sidebar + 880px centred docs column</td></tr>' +
          "</tbody></table></div></section>";

        var frame = ctx.mount.querySelector("#grid-preview-frame");
        ctx.mount.querySelectorAll("[data-gm]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            ctx.mount.querySelectorAll("[data-gm]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
            var mode = btn.getAttribute("data-gm");
            if (mode === "12") {
              frame.innerHTML = '<div class="grid-cols-12">' + cells + "</div>";
            } else if (mode === "personal") {
              frame.innerHTML =
                '<div style="max-width:560px;margin:0 auto;display:grid;grid-template-columns:1.2fr 0.8fr;gap:12px">' +
                '<div style="padding:18px;border:1px dashed var(--accent);border-radius:8px;background:var(--accent-soft);font-family:var(--mono-font);font-size:11px;color:var(--accent)">Masthead / Bio (900px max)</div>' +
                '<div style="padding:18px;border:1px dashed var(--border-strong);border-radius:8px;background:var(--backing);font-family:var(--mono-font);font-size:11px;color:var(--muted)">Ferrofluid (220px)</div>' +
                "</div>";
            } else {
              frame.innerHTML =
                '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-radius:6px;overflow:hidden;border:1px solid var(--border-strong)">' +
                '<div style="padding:20px 10px;background:#0A0A09;color:#F2EDE4;font-family:var(--mono-font);font-size:10px;text-align:center">Obsidian</div>' +
                '<div style="padding:20px 10px;background:#11100E;color:#F2EDE4;font-family:var(--mono-font);font-size:10px;text-align:center">Charcoal</div>' +
                '<div style="padding:20px 10px;background:#F2EDE4;color:#100F0D;font-family:var(--mono-font);font-size:10px;text-align:center">Bone</div>' +
                '<div style="padding:20px 10px;background:#FF5B12;color:#1A0A02;font-family:var(--mono-font);font-size:10px;text-align:center">Orange</div>' +
                "</div>";
            }
          });
        });
      },
    },

    /* 5. Surfaces & Brands */
    {
      id: "surfaces",
      title: "Surfaces & Brands",
      summary: "Architecture decisions across all 5 AKN surfaces, material elevation planes, and the strict Auracare entity boundary.",
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Foundations", "Surfaces & Brands", this.summary) +
          '<div class="table-wrap"><table class="spec-table"><thead><tr><th>Surface</th><th>Frame &amp; Header</th><th>Signature Detail</th><th>Ground / Accent</th></tr></thead><tbody>' +
          '<tr><td><strong>akn.me.uk</strong></td><td>900px frame; empty left on <code>/</code> (zero AKN logo); text-only <code>← Ahnaf Kabir</code> on subpages; borderless <code>⌘</code>, lock &amp; theme</td><td>Calm monograph, Ferrofluid specimen, 4-across <code>4:3</code> contact sheet, 3-slot footer (Contact menu, <code>82px</code> signature, secret clock tray)</td><td class="mono">#FAFAF7 / #EA580C<br/>#0E0E0D / #FF5B12</td></tr>' +
          '<tr><td><strong>akn.org.uk</strong></td><td>Full-viewport takeovers; bare floating top-right 7-polygon AKN mark; zero hero eyebrow</td><td>Obsidian → charcoal → bone → signal orange chapters; horizontal footer rows; thin wireframe <code>AKN</code> monument; grid strobe loader</td><td class="mono">#0A0A09 / #F2EDE4<br/>#FF5B12</td></tr>' +
          '<tr><td><strong>id.akn.me.uk</strong></td><td>900px portal shell, 400px sign-in card</td><td>Direct destination heading (<code>Sign in to Startpage</code>) + host subtitle; social icon row; aknPBX call-to-verify; zero boxed context pill</td><td class="mono">#090910 / #F2F2F7</td></tr>' +
          '<tr><td><strong>startpage.akn.me.uk</strong></td><td>Utility cockpit + TV mode + <code>/display</code> e-ink</td><td>Sharp 0px e-ink print rules, tabular monospace data, keyboard-scoped shortcuts</td><td class="mono">#F6F5F0 / #FFFFFF<br/>#111111</td></tr>' +
          '<tr><td><strong>iris.akn.me.uk</strong></td><td>Full-bleed masonry roll</td><td>Uncropped aspect-honest thumbnails, keyboard-navigable lightbox</td><td class="mono">Darkroom neutral</td></tr>' +
          '<tr class="row-boundary"><td><strong>Auracare</strong></td><td>Separate org (<code>auracarehq/*</code>)</td><td>Strictly separate clinical/pharmacy design system — zero shared tokens, logos, identifiers, or copy</td><td class="mono">Out of scope</td></tr>' +
          "</tbody></table></div>" +
          '<section class="doc-section"><h2 class="doc-h2">Material elevation planes</h2><div class="live-grid">' +
          '<div class="card" style="background:var(--bg)"><span class="mono-tag">00 Ground</span><div class="live-domain" style="margin-top:6px">--bg</div><p class="live-desc" style="margin:4px 0 0">Canvas base behind all documents and headers.</p></div>' +
          '<div class="card"><span class="mono-tag">01 Backing</span><div class="live-domain" style="margin-top:6px">--backing</div><p class="live-desc" style="margin:4px 0 0">Cards, tables, inputs, and stage canvases bounded by 1px hairline.</p></div>' +
          '<div class="card card--surface"><span class="mono-tag">02 Surface</span><div class="live-domain" style="margin-top:6px">--surface</div><p class="live-desc" style="margin:4px 0 0">Recessed headers, footers, chips, and segmented switch tracks.</p></div>' +
          '<div class="card" style="box-shadow:var(--shadow-popover)"><span class="mono-tag">03 Popover</span><div class="live-domain" style="margin-top:6px">--shadow-popover</div><p class="live-desc" style="margin:4px 0 0">Modals, command palette, hover menus, and tooltips.</p></div>' +
          '<div class="card" style="background:var(--socket-bg);box-shadow:var(--socket-shadow);border:0"><span class="mono-tag">04 Recessed Socket</span><div class="live-domain" style="margin-top:6px">--socket-shadow</div><p class="live-desc" style="margin:4px 0 0">Apple-depth well housing tactile hardware keycaps.</p></div>' +
          '<div class="card" style="background:#fff;color:#111;border:1.5px solid #111;border-radius:0"><span class="mono-tag mono-tag--eink">05 E-Ink Print</span><div class="live-domain" style="margin-top:6px">0px Radius</div><p class="live-desc" style="margin:4px 0 0;color:#525049">Matte high-contrast paper display surface.</p></div>' +
          "</div></section>";
      },
    },

    /* 6. Marks, Icons & Signature */
    {
      id: "icons",
      title: "Marks, Icons & Signature",
      summary: "Exact 7-polygon AKN mark (Business only), verbatim drawn personal signature (Personal footer only), and 24 crisp 1.5px UI icons.",
      render: function (ctx) {
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        ctx.mount.innerHTML =
          ctx.header("Foundations", "Marks, Icons & Signature", this.summary) +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:14px">' +
          '<span class="mono-dim">Test surface:</span>' +
          '<div class="tabs-pill" id="mark-surf-tabs">' +
          '<button type="button" class="tab-pill-btn is-active" data-ms="obsidian">Obsidian</button>' +
          '<button type="button" class="tab-pill-btn" data-ms="bone">Bone</button>' +
          '<button type="button" class="tab-pill-btn" data-ms="orange">Signal Orange</button>' +
          "</div>" +
          '<button type="button" class="btn btn--secondary btn--sm" id="replay-mark-btn">Replay stroke draw</button>' +
          "</div>" +
          '<div class="mark-grid" id="mark-grid" data-surface="obsidian">' +
          '<div class="mark-card"><div class="mark-stage"><svg class="mark-solid" viewBox="0 0 1848.34 792.34"><use href="#akn-mark"/></svg></div><div class="mark-caption"><strong>Solid corner</strong><span class="mono-dim">akn.org.uk · 42–56px</span></div></div>' +
          '<div class="mark-card"><div class="mark-stage"><svg class="mark-wire is-drawn" id="mark-wire-demo" viewBox="0 0 1848.34 792.34">' +
          '<polygon points="414 119.96 824.03 792.34 975.58 792.34 487.72 0 414 119.96"/>' +
          '<polygon points="0 792.27 151.61 792.27 460.97 285.23 386.9 163.83 0 792.27"/>' +
          '<polygon points="1149.09 0 997.53 0 774.68 365.45 849.38 486.76 910.74 387.11 1157.85 792.34 1310.07 792.34 985.65 265.44 1149.09 0"/>' +
          '<polygon points="1216.38 537.54 1339.51 737.53 1339.51 343.87 1216.38 207.95 1216.38 537.54"/>' +
          '<polygon points="1725.19 0 1725.19 448.42 1848.34 582.02 1848.34 0 1725.19 0"/>' +
          '<polygon points="1216.38 0 1216.38 125.46 1806.52 792.27 1848.34 792.27 1848.34 665.65 1259.35 0 1216.38 0"/>' +
          '<polygon points="485.77 531.51 200.12 531.51 200.12 652.72 559.68 652.72 485.77 531.51"/>' +
          "</svg></div>" +
          '<div class="mark-caption"><strong>Wireframe loader</strong><span class="mono-dim">stroke-dashoffset draw</span></div></div>' +
          '<div class="mark-card mark-card--wide"><div class="mark-stage mark-stage--monument"><svg class="mark-monument" viewBox="0 0 1848.34 792.34">' +
          '<polygon points="414 119.96 824.03 792.34 975.58 792.34 487.72 0 414 119.96"/>' +
          '<polygon points="0 792.27 151.61 792.27 460.97 285.23 386.9 163.83 0 792.27"/>' +
          '<polygon points="1149.09 0 997.53 0 774.68 365.45 849.38 486.76 910.74 387.11 1157.85 792.34 1310.07 792.34 985.65 265.44 1149.09 0"/>' +
          '<polygon points="1216.38 537.54 1339.51 737.53 1339.51 343.87 1216.38 207.95 1216.38 537.54"/>' +
          '<polygon points="1725.19 0 1725.19 448.42 1848.34 582.02 1848.34 0 1725.19 0"/>' +
          '<polygon points="1216.38 0 1216.38 125.46 1806.52 792.27 1848.34 792.27 1848.34 665.65 1259.35 0 1216.38 0"/>' +
          '<polygon points="485.77 531.51 200.12 531.51 200.12 652.72 559.68 652.72 485.77 531.51"/>' +
          "</svg></div>" +
          '<div class="mark-caption"><strong>Footer monument (hover to tint)</strong><span class="mono-dim">1.15px non-scaling-stroke · never cyan on orange</span></div></div>' +
          "</div>" +
          '<div class="sig-row">' +
          '<div class="mark-card"><div class="sig-stage" id="sig-footer-mount"></div><div class="mark-caption"><strong>Personal footer signature</strong><span class="mono-dim">82px · strokeScale 1.55 · click to redraw</span></div></div>' +
          '<div class="mark-card"><div class="sig-stage" id="sig-full-mount"></div><div class="mark-caption"><strong>Display signature</strong><span class="mono-dim">148px · strokeScale 1.0 · click to redraw</span></div></div>' +
          "</div>" +
          '<section class="doc-section">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px">' +
          '<h2 class="doc-h2" style="margin:0">UI Icon Set (24 · click to copy SVG)</h2>' +
          '<input type="search" class="input" id="icon-search" placeholder="Filter icons…" style="max-width:220px;height:32px" />' +
          "</div>" +
          '<div class="icon-grid" id="icon-grid"></div>' +
          "</section>";

        var markGrid = ctx.mount.querySelector("#mark-grid");
        ctx.mount.querySelectorAll("[data-ms]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            markGrid.setAttribute("data-surface", btn.getAttribute("data-ms"));
            ctx.mount.querySelectorAll("[data-ms]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
          });
        });

        var wire = ctx.mount.querySelector("#mark-wire-demo");
        wire.querySelectorAll("polygon").forEach(function (p) {
          try { var l = p.getTotalLength(); if (l) p.style.setProperty("--len", l); } catch (e) {}
        });
        ctx.mount.querySelector("#replay-mark-btn").addEventListener("click", function () {
          wire.classList.remove("is-drawn");
          void wire.getBoundingClientRect();
          requestAnimationFrame(function () { wire.classList.add("is-drawn"); });
        });

        function mountSig(el, width, scale) {
          function draw(anim) {
            var paths = SIG_STROKES.map(function (st) {
              return '<path class="sig-stroke" pathLength="1" d="' + st.d + '" stroke="currentColor" stroke-width="' + (st.width * scale) + '" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:' + st.delay + 's;animation-duration:' + st.duration + 's"/>';
            }).join("");
            el.innerHTML = '<button type="button" class="' + (anim ? "sig-draw" : "") + '" aria-label="Redraw Ahnaf Kabir signature" style="width:' + width + 'px;max-width:100%;background:none;border:0;padding:0;color:inherit;cursor:pointer;display:inline-block"><svg viewBox="0 0 526.13 285.84" fill="none" style="width:100%;height:auto;display:block;overflow:visible">' + paths + "</svg></button>";
            el.querySelector("button").addEventListener("click", function () { draw(true); });
          }
          draw(!reduce);
        }
        mountSig(ctx.mount.querySelector("#sig-footer-mount"), 82, 1.55);
        mountSig(ctx.mount.querySelector("#sig-full-mount"), 148, 1);

        var iconGrid = ctx.mount.querySelector("#icon-grid");
        function renderIcons(q) {
          var term = (q || "").trim().toLowerCase();
          var list = AKN_UI_ICONS.filter(function (i) { return !term || i[0].indexOf(term) !== -1; });
          iconGrid.innerHTML = list.map(function (i) {
            var svg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + i[1] + "</svg>";
            return '<button type="button" class="icon-tile" data-icon-name="' + i[0] + '" title="Copy ' + i[0] + ' SVG">' + svg + '<span class="icon-tile-name">' + i[0] + "</span></button>";
          }).join("");
          iconGrid.querySelectorAll("[data-icon-name]").forEach(function (btn) {
            btn.addEventListener("click", function () {
              var name = btn.getAttribute("data-icon-name");
              var found = AKN_UI_ICONS.find(function (x) { return x[0] === name; });
              if (!found) return;
              var markup = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + found[1] + "</svg>";
              ctx.copyText(markup, "Copied " + name + " SVG");
            });
          });
        }
        renderIcons("");
        ctx.mount.querySelector("#icon-search").addEventListener("input", function (e) { renderIcons(e.target.value); });
      },
    },

    /* 7. Motion */
    {
      id: "motion",
      title: "Motion",
      summary: "One shared optical ease-out curve across every site: cubic-bezier(0.22, 1, 0.36, 1). Zero bounce, zero sluggish ease-in.",
      render: function (ctx) {
        var timers = [];
        var miniGlyphs = [
          '<svg viewBox="0 0 100 100"><line x1="12" y1="88" x2="88" y2="12"/></svg>',
          '<svg viewBox="0 0 100 100"><polygon points="15,85 50,15 85,85"/></svg>',
          '<svg viewBox="0 0 100 100"><line x1="14" y1="50" x2="86" y2="50"/><line x1="50" y1="14" x2="50" y2="86"/></svg>',
          '<svg viewBox="0 0 100 100"><path d="M22,20 L78,50 L22,80"/></svg>',
          '<svg viewBox="0 0 100 100"><polygon points="14,14 86,14 14,86"/></svg>',
          '<svg viewBox="0 0 100 100"><path d="M20,80 L50,20 L80,80 M33,58 L67,58"/></svg>',
        ];
        ctx.mount.innerHTML =
          ctx.header("Foundations", "Motion", this.summary) +
          '<div class="demo-card">' +
          '<div class="demo-head"><div class="demo-head-info"><div class="demo-head-title">Optical curve</div><div class="demo-head-desc"><code>cubic-bezier(0.22, 1, 0.36, 1)</code> — crisp launch, calm deceleration.</div></div></div>' +
          '<div class="demo-stage" style="justify-content:space-between;gap:24px">' +
          '<svg width="160" height="160" viewBox="0 0 160 160" style="flex-shrink:0;border:1px solid var(--border);border-radius:8px;background:var(--surface)">' +
          '<line x1="20" y1="140" x2="140" y2="20" stroke="var(--border-strong)" stroke-dasharray="4 4"/>' +
          '<line x1="20" y1="140" x2="46.4" y2="20" stroke="var(--muted)" stroke-width="1"/>' +
          '<line x1="140" y1="20" x2="63.2" y2="20" stroke="var(--muted)" stroke-width="1"/>' +
          '<path d="M20 140 C46.4 20, 63.2 20, 140 20" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>' +
          '<circle cx="46.4" cy="20" r="3.5" fill="var(--accent)"/><circle cx="63.2" cy="20" r="3.5" fill="var(--accent)"/>' +
          "</svg>" +
          '<div style="flex:1;min-width:220px"><div class="dl">' +
          '<div class="dl-row"><dt>150–200ms</dt><dd>Hover colour, border ring, chevron slide</dd></div>' +
          '<div class="dl-row"><dt>220–280ms</dt><dd>Surface colour sync, popover reveal, underline draw</dd></div>' +
          '<div class="dl-row"><dt>320–360ms</dt><dd><code>aknFadeIn</code> entrance (6px rise, 55ms stagger) &amp; tray slide</dd></div>' +
          '<div class="dl-row"><dt>scale(0.96)</dt><dd>Active press feedback on buttons &amp; recessed keycaps</dd></div>' +
          "</div></div></div></div>" +
          '<div class="motion-grid">' +
          '<div class="card" style="display:flex;flex-direction:column;gap:12px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center"><strong>aknFadeIn stagger</strong><button type="button" class="btn btn--secondary btn--sm" id="replay-fade-btn">Replay</button></div>' +
          '<div class="fade-demo" id="fade-demo">' +
          '<div class="fade-block" style="--stagger:0">01 Masthead</div>' +
          '<div class="fade-block" style="--stagger:1">02 Work ledger</div>' +
          '<div class="fade-block" style="--stagger:2">03 Letters</div>' +
          '<div class="fade-block" style="--stagger:3">04 Photographs</div>' +
          "</div></div>" +
          '<div class="card" style="display:flex;flex-direction:column;gap:12px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center"><strong>Grid strobe loader</strong><button type="button" class="btn btn--secondary btn--sm" id="replay-grid-btn">Replay</button></div>' +
          '<div class="mini-grid-stage" id="mini-grid-stage"></div>' +
          '<p class="mono-dim" style="margin:0">Skipped on repeat session visits &amp; <code>prefers-reduced-motion</code>.</p>' +
          "</div></div>";

        var fadeDemo = ctx.mount.querySelector("#fade-demo");
        ctx.mount.querySelector("#replay-fade-btn").addEventListener("click", function () {
          fadeDemo.classList.remove("is-animating");
          void fadeDemo.getBoundingClientRect();
          fadeDemo.classList.add("is-animating");
        });

        var mini = ctx.mount.querySelector("#mini-grid-stage");
        var cells = [];
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 6; c++) {
            var d = document.createElement("div");
            d.className = "mini-cell" + ((r * 3 + c * 5) % 7 === 0 ? " is-accent" : "");
            d.innerHTML = miniGlyphs[(r * 6 + c * 2) % miniGlyphs.length];
            mini.appendChild(d);
            cells.push({ el: d, row: r });
          }
        }
        ctx.mount.querySelector("#replay-grid-btn").addEventListener("click", function () {
          timers.forEach(clearTimeout);
          timers = [];
          cells.forEach(function (item) {
            item.el.classList.remove("is-on");
            var rev = 2 - item.row;
            timers.push(setTimeout(function () { item.el.classList.add("is-on"); }, rev * 80 + Math.random() * 110));
            timers.push(setTimeout(function () { item.el.classList.remove("is-on"); }, 520 + item.row * 80 + Math.random() * 170));
          });
        });

        ctx.onCleanup(function () { timers.forEach(clearTimeout); });
      },
    },

    /* 8. Ferrofluid */
    {
      id: "ferrofluid",
      title: "Ferrofluid",
      summary: "Signature 7-ball square-grid pixel metaball simulation used beside the bio on akn.me.uk. Reacts to pointer and active register.",
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Foundations", "Ferrofluid", this.summary, ["akn.me.uk"]) +
          '<div class="ferro-layout">' +
          '<div class="ferro-frame" id="ferro-frame"><canvas id="ferro-canvas"></canvas></div>' +
          '<div class="ferro-controls">' +
          '<label class="ferro-control"><span>Pixel size <strong id="val-px">7</strong></span><input class="slider" type="range" id="ctrl-px" min="4" max="14" step="1" value="7"/></label>' +
          '<label class="ferro-control"><span>Ball count <strong id="val-count">7</strong></span><input class="slider" type="range" id="ctrl-count" min="3" max="12" step="1" value="7"/></label>' +
          '<label class="ferro-control"><span>Speed <strong id="val-speed">1.15</strong></span><input class="slider" type="range" id="ctrl-speed" min="0.2" max="2.6" step="0.05" value="1.15"/></label>' +
          '<label class="ferro-control"><span>Threshold <strong id="val-threshold">0.90</strong></span><input class="slider" type="range" id="ctrl-threshold" min="0.5" max="1.6" step="0.05" value="0.9"/></label>' +
          '<button type="button" class="btn btn--secondary btn--sm" id="ferro-reset">Reset defaults</button>' +
          '<p class="mono-dim" style="margin:0">Move pointer across the canvas to attract drops. Switch register in the top bar to preview light/dark palettes.</p>' +
          "</div></div>";

        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var canvas = ctx.mount.querySelector("#ferro-canvas");
        var context = canvas.getContext("2d");
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var W = 0, H = 0, cols = 0, rows = 0, balls = [];
        var DEFAULTS = { px: 7, count: 7, speed: 1.15, threshold: 0.9 };
        var P = { px: 7, count: 7, speed: 1.15, threshold: 0.9 };
        var ptr = { x: 0, y: 0, active: false };
        var rafId = null;
        var alive = true;

        function rnd(a, b) { return a + Math.random() * (b - a); }
        function makeBalls() {
          balls = [];
          var scale = Math.max(0.55, Math.min(1.0, Math.min(W, H) / 360));
          for (var i = 0; i < Math.round(P.count); i++) {
            balls.push({ x: rnd(W * 0.18, W * 0.82), y: rnd(H * 0.2, H * 0.8), vx: rnd(-P.speed, P.speed), vy: rnd(-P.speed, P.speed), r: rnd(38, 68) * scale });
          }
        }
        function structure() {
          var pxs = Math.max(3, Math.round(P.px));
          cols = Math.ceil(W / pxs);
          rows = Math.ceil(H / pxs);
          if (!balls.length) makeBalls();
        }
        function resize() {
          var r = canvas.getBoundingClientRect();
          if (r.width < 2 || r.height < 2) return;
          W = r.width; H = r.height;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          context.setTransform(dpr, 0, 0, dpr, 0, 0);
          balls = [];
          structure();
          draw();
        }
        function update() {
          var max = P.speed;
          for (var i = 0; i < balls.length; i++) {
            var b = balls[i];
            b.vx += rnd(-0.08, 0.08);
            b.vy += rnd(-0.08, 0.08);
            if (ptr.active) {
              var pdx = ptr.x - b.x, pdy = ptr.y - b.y;
              var pd = Math.sqrt(pdx * pdx + pdy * pdy) + 1;
              if (pd < 180) { b.vx += (pdx / pd) * 0.06; b.vy += (pdy / pd) * 0.06; }
            }
            var sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
            if (sp > max) { b.vx = (b.vx / sp) * max; b.vy = (b.vy / sp) * max; }
            b.x += b.vx; b.y += b.vy;
            var m = Math.min(b.r * 0.8, 56);
            if (b.x < m) { b.x = m; b.vx = Math.abs(b.vx); } else if (b.x > W - m) { b.x = W - m; b.vx = -Math.abs(b.vx); }
            if (b.y < m) { b.y = m; b.vy = Math.abs(b.vy); } else if (b.y > H - m) { b.y = H - m; b.vy = -Math.abs(b.vy); }
          }
        }
        function draw() {
          if (W < 2 || H < 2) return;
          var reg = document.documentElement.getAttribute("data-register") || "personal-light";
          var isLight = reg === "personal-light";
          var pxs = Math.max(3, Math.round(P.px));
          var th = P.threshold;
          context.fillStyle = isLight ? "#F3F1EB" : reg === "business" ? "#0A0A09" : "#151412";
          context.fillRect(0, 0, W, H);
          for (var iy = 0; iy < rows; iy++) {
            var cy = iy * pxs + pxs * 0.5;
            for (var ix = 0; ix < cols; ix++) {
              var cx = ix * pxs + pxs * 0.5;
              var f = 0;
              for (var k = 0; k < balls.length; k++) {
                var b = balls[k], dx = cx - b.x, dy = cy - b.y;
                f += (b.r * b.r) / (dx * dx + dy * dy + 50);
              }
              if (f < th) continue;
              var e = Math.min(1, (f - th) / 1.45);
              var rr, gg, bb, aa;
              if (isLight) {
                if (e < 0.5) {
                  var t1 = e / 0.5;
                  rr = Math.round(234 - t1 * 74); gg = Math.round(88 - t1 * 32); bb = Math.round(12 + t1 * 8);
                  aa = (0.45 + t1 * 0.35).toFixed(3);
                } else {
                  var t2 = (e - 0.5) / 0.5;
                  rr = Math.round(160 - t2 * 144); gg = Math.round(56 - t2 * 41); bb = Math.round(20 - t2 * 7);
                  aa = (0.8 + t2 * 0.2).toFixed(3);
                }
              } else {
                if (e < 0.5) {
                  var d1 = e / 0.5;
                  rr = 255; gg = Math.round(91 + d1 * 74); bb = Math.round(18 + d1 * 48);
                  aa = (0.48 + d1 * 0.32).toFixed(3);
                } else {
                  var d2 = (e - 0.5) / 0.5;
                  rr = Math.round(255 - d2 * 25); gg = Math.round(165 + d2 * 58); bb = Math.round(66 + d2 * 144);
                  aa = (0.8 + d2 * 0.2).toFixed(3);
                }
              }
              context.fillStyle = "rgba(" + rr + "," + gg + "," + bb + "," + aa + ")";
              context.fillRect(ix * pxs, iy * pxs, pxs - 1, pxs - 1);
            }
          }
        }
        window.__aknFerroRender = draw;

        var host = ctx.mount.querySelector("#ferro-frame");
        host.addEventListener("pointermove", function (e) {
          var r = canvas.getBoundingClientRect();
          ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.active = true;
        });
        host.addEventListener("pointerleave", function () { ptr.active = false; });

        var onResize = function () { resize(); };
        window.addEventListener("resize", onResize);
        resize();

        function tick() {
          if (!alive) return;
          update(); draw();
          rafId = requestAnimationFrame(tick);
        }
        if (reduce) {
          for (var s = 0; s < 30; s++) update();
          draw();
        } else {
          rafId = requestAnimationFrame(tick);
        }

        ["px", "count", "speed", "threshold"].forEach(function (key) {
          var input = ctx.mount.querySelector("#ctrl-" + key);
          var out = ctx.mount.querySelector("#val-" + key);
          input.addEventListener("input", function () {
            var val = parseFloat(input.value);
            P[key] = val;
            out.textContent = key === "px" || key === "count" ? String(val) : val.toFixed(2);
            if (key === "px" || key === "count") { balls = []; structure(); }
            if (reduce) draw();
          });
        });
        ctx.mount.querySelector("#ferro-reset").addEventListener("click", function () {
          Object.keys(DEFAULTS).forEach(function (key) {
            P[key] = DEFAULTS[key];
            ctx.mount.querySelector("#ctrl-" + key).value = String(DEFAULTS[key]);
            ctx.mount.querySelector("#val-" + key).textContent = key === "px" || key === "count" ? String(DEFAULTS[key]) : DEFAULTS[key].toFixed(2);
          });
          balls = []; structure(); if (reduce) draw();
        });

        ctx.onCleanup(function () {
          alive = false;
          if (rafId) cancelAnimationFrame(rafId);
          window.removeEventListener("resize", onResize);
          window.__aknFerroRender = null;
        });
      },
    },

    /* 9. Rules & Anti-Slop */
    {
      id: "rules",
      title: "Rules & Anti-Slop",
      summary: "Hard-won guardrails earned from shipping and auditing every live AKN surface.",
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Foundations", "Rules & Anti-Slop", this.summary) +
          '<div class="rules-grid">' +
          '<div class="rules-col"><h2 class="rules-head">Do</h2><ul class="rules-list">' +
          '<li>Keep copy concrete and buzzword-free (<em>&ldquo;We build unusually sharp systems.&rdquo;</em>).</li>' +
          '<li>Reserve media space up front (<code>aspect-ratio: 16 / 9</code> on letter feature images) and inject heading IDs/TOC during SSR to hold CLS at <code>0</code>.</li>' +
          '<li>Sample surface colour directly behind floating UI marks (<code>section[data-surface], footer[data-surface]</code>).</li>' +
          '<li>State geography naturally once: <em>London, Manchester, the US, Hong Kong, China, and Singapore</em>.</li>' +
          '<li>Give every interactive control clean <code>:hover</code> and <code>:focus-visible</code> states plus <code>0</code> overflow at <code>390×844</code>.</li>' +
          '<li>Keep every outside seam tested with real recordings and zero-CLS copy feedback.</li>' +
          "</ul></div>" +
          '<div class="rules-col"><h2 class="rules-head rules-head--avoid">Don&rsquo;t</h2><ul class="rules-list">' +
          '<li>No AI clichés: <em>&ldquo;AI operating system&rdquo;</em>, <em>&ldquo;Agentic&rdquo;</em>, <em>&ldquo;unleash&rdquo;</em>, pulsing eyebrow dots, or <em>&ldquo;Interactive field&rdquo;</em> badges.</li>' +
          '<li>No copying reference sites wholesale (no Paco italic opener / top blur / motto; no Fabian <code>Present</code> badges).</li>' +
          '<li>No AKN logo on <code>akn.me.uk</code>, no bordered <code>Continue to &lt;App&gt;</code> pill on <code>id.akn.me.uk</code>, no hint text inside the clock popover.</li>' +
          '<li>No <code>mix-blend-mode: difference</code> over <code>#FF5B12</code> (inverts to cyan <code>#00A4ED</code>).</li>' +
          '<li>No browser-chrome card screenshots, confidential client names, or Auracare cross-pollution.</li>' +
          '<li>No unguarded <code>requestAnimationFrame</code> or <code>setInterval</code> leaks across route changes.</li>' +
          "</ul></div></div>";
      },
    },
  ];
})();
