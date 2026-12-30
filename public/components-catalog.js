/* ══════════════════════════════════════════════════════════════════════════
   AKN Design System — Components Catalog (38 interactive component pages)
   Each entry: { id, title, category, usedOn, summary, preview, render(ctx) }
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  var CHEV_DOWN = '<svg class="acc-chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  var CHEV_RIGHT = '<svg class="demo-chev" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.25 2.5L7.75 6L4.25 9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CMD_ICON = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>';
  var COPY_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  var CHECK_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ico"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var ic = function (n, s, c) { return window.aknIcon ? window.aknIcon(n, s, c) : ""; };
  var INFO_ICON = '<svg class="note-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>';
  var ALERT_ICON = '<svg class="note-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>';

  var COMPONENTS = [
    /* 1. Accordion */
    {
      id: "accordion",
      title: "Accordion",
      category: "Disclosure",
      usedOn: ["akn.me.uk", "akn.org.uk"],
      summary: "Vertically stacked hairline sections that smoothly expand and collapse using CSS grid-template-rows.",
      preview: '<div style="width:180px;border:1px solid var(--border);border-radius:6px;background:var(--backing);overflow:hidden;font-size:10px"><div style="padding:6px 8px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;font-weight:600"><span>Typography</span><span style="color:var(--accent)">−</span></div><div style="padding:6px 8px;color:var(--muted);font-size:9px">Newsreader &amp; IBM Plex</div><div style="padding:6px 8px;border-top:1px solid var(--border);display:flex;justify-content:space-between"><span>Motion</span><span>+</span></div></div>',
      render: function (ctx) {
        var items = [
          ["Why zero-build HTML/CSS/JS?", "It deploys instantaneously to Vercel, keeps zero dependency surface area, and lets every token inspect cleanly in DevTools."],
          ["When should I use single-open vs multi-open?", "Use single-open for FAQs or settings panels where focus matters; multi-open when readers compare adjacent specs."],
          ["Does it respect reduced motion?", "Yes. Under prefers-reduced-motion, row height snaps cleanly without sliding lag."],
        ];
        var makeAcc = function (id) {
          return '<div class="acc" id="' + id + '">' + items.map(function (it, idx) {
            return '<div class="acc-item' + (idx === 0 ? " is-open" : "") + '"><button type="button" class="acc-trigger" aria-expanded="' + (idx === 0) + '"><span>' + it[0] + "</span>" + CHEV_DOWN + '</button><div class="acc-panel"><div class="acc-panel-inner"><div class="acc-content">' + it[1] + "</div></div></div></div>";
          }).join("") + "</div>";
        };
        var code = '<div class="acc">\n  <div class="acc-item is-open">\n    <button class="acc-trigger" aria-expanded="true"><span>Question</span></button>\n    <div class="acc-panel"><div class="acc-panel-inner"><div class="acc-content">Answer.</div></div></div>\n  </div>\n</div>';
        ctx.mount.innerHTML =
          ctx.header("Components · Disclosure", "Accordion", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Interactive accordion",
            desc: "Toggle between single-open and multi-open behaviour.",
            controls: '<div class="tabs-pill" id="acc-mode"><button type="button" class="tab-pill-btn is-active" data-am="single">Single</button><button type="button" class="tab-pill-btn" data-am="multi">Multi</button></div>',
            body: makeAcc("acc-demo"),
            stageClass: "demo-stage--col",
            code: code,
          });
        var mode = "single";
        var acc = ctx.mount.querySelector("#acc-demo");
        var accModeEl = ctx.mount.querySelector("#acc-mode");
        if (window.AKN_MOTION && typeof window.AKN_MOTION.bindSlidingTabs === "function") {
          window.AKN_MOTION.bindSlidingTabs(accModeEl, {
            ctx: ctx,
            onChange: function (b) { mode = b.getAttribute("data-am"); },
          });
        } else {
          ctx.mount.querySelectorAll("[data-am]").forEach(function (b) {
            b.addEventListener("click", function () {
              mode = b.getAttribute("data-am");
              ctx.mount.querySelectorAll("[data-am]").forEach(function (x) { x.classList.toggle("is-active", x === b); });
            });
          });
        }
        acc.querySelectorAll(".acc-trigger").forEach(function (tr) {
          tr.addEventListener("click", function () {
            var item = tr.closest(".acc-item");
            var willOpen = !item.classList.contains("is-open");
            if (mode === "single" && willOpen) {
              acc.querySelectorAll(".acc-item").forEach(function (o) {
                o.classList.remove("is-open");
                o.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
              });
            }
            item.classList.toggle("is-open", willOpen);
            tr.setAttribute("aria-expanded", String(willOpen));
          });
        });
      },
    },

    /* 2. Avatar */
    {
      id: "avatar",
      title: "Avatar",
      category: "Display",
      usedOn: ["id.akn.me.uk", "startpage"],
      summary: "Monogram and square avatars with semantic tones, presence rings, and overlapping group stacks.",
      preview: '<div class="avatar-group"><span class="avatar avatar--sm avatar--ink">AK</span><span class="avatar avatar--sm avatar--accent">SL</span><span class="avatar avatar--sm">ID<span class="avatar-status"></span></span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Avatar", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Sizes & shapes",
            body: '<span class="avatar avatar--xs">AK</span><span class="avatar avatar--sm">AK</span><span class="avatar">AK</span><span class="avatar avatar--lg avatar--accent">AK</span><span class="avatar avatar--xl avatar--ink">AK</span><span class="avatar avatar--square avatar--lg">AK</span><span class="avatar avatar--lg">AK<span class="avatar-status" title="Online"></span></span>',
            code: '<span class="avatar avatar--lg avatar--accent">AK</span>\n<span class="avatar avatar--lg">AK<span class="avatar-status"></span></span>',
          }) +
          ctx.demoCard({
            title: "Avatar group stack",
            body: '<div class="avatar-group"><span class="avatar avatar--ink">AK</span><span class="avatar avatar--accent">SL</span><span class="avatar">IR</span><span class="avatar">ID</span><span class="avatar" style="font-size:10px;color:var(--muted)">+4</span></div>',
            code: '<div class="avatar-group">\n  <span class="avatar avatar--ink">AK</span>\n  <span class="avatar avatar--accent">SL</span>\n  <span class="avatar">+4</span>\n</div>',
          });
      },
    },

    /* 3. Badge & Tag */
    {
      id: "badge",
      title: "Badge & Tag",
      category: "Display",
      usedOn: ["akn.me.uk", "startpage.akn.me.uk"],
      summary: "Compact semantic labels for status, versions, and uppercase mono metadata tags.",
      preview: '<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center"><span class="badge badge--accent">Signal</span><span class="badge badge--ok">Pass</span><span class="badge badge--mono">v2</span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Badge & Tag", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Variants",
            body: '<span class="badge">Neutral</span><span class="badge badge--accent">Accent</span><span class="badge badge--ok">Success</span><span class="badge badge--warn">Warning</span><span class="badge badge--danger">Danger</span><span class="badge badge--info">Info</span><span class="badge badge--inverted">Inverted</span><span class="badge badge--outline">Outline</span>',
            code: '<span class="badge badge--accent">Accent</span>\n<span class="badge badge--ok">Success</span>\n<span class="badge badge--inverted">Inverted</span>',
          }) +
          ctx.demoCard({
            title: "Sizes & mono tags",
            body: '<span class="badge badge--sm">Small</span><span class="badge">Default</span><span class="badge badge--lg">Large</span><span class="badge badge--mono">2026-12-28</span><span class="badge badge--mono badge--accent">LIVE</span><span class="badge badge--ok"><span class="dot dot--ok" style="width:6px;height:6px"></span>Healthy</span>',
            code: '<span class="badge badge--mono badge--accent">LIVE</span>',
          });
      },
    },

    /* 4. Banner & Note */
    {
      id: "banner",
      title: "Banner & Note",
      category: "Feedback",
      usedOn: ["id.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Calm hairline callout strips for contextual notes, deprecations, warnings, and dismissible notices.",
      preview: '<div class="note note--accent" style="width:190px;padding:7px 9px;font-size:10px"><div class="note-body"><strong>Note:</strong><span>Tokens synced.</span></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Feedback", "Banner & Note", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Tones",
            stageClass: "demo-stage--col",
            body:
              '<div class="note"><div class="note-body">' + INFO_ICON + "<div><strong>Neutral:</strong> Hairline structure keeps alerts quiet until action is needed.</div></div></div>" +
              '<div class="note note--accent"><div class="note-body">' + INFO_ICON + "<div><strong>Accent:</strong> Business register uses Instrument Serif italic in signal orange.</div></div></div>" +
              '<div class="note note--ok"><div class="note-body">' + INFO_ICON + "<div><strong>Success:</strong> Deployment verified with 0 console errors.</div></div></div>" +
              '<div class="note note--warn"><div class="note-body">' + ALERT_ICON + "<div><strong>Warning:</strong> Your session expires in 5 minutes. Save drafts to keep working.</div></div></div>" +
              '<div class="note note--danger"><div class="note-body">' + ALERT_ICON + "<div><strong>Danger:</strong> Deleting this workspace removes all deployments permanently.</div></div></div>",
            code: '<div class="note note--accent">\n  <div class="note-body"><div><strong>Accent:</strong> Concise message.</div></div>\n</div>',
          }) +
          ctx.demoCard({
            title: "Dismissible with undo",
            desc: "Collapses smoothly via CSS grid-template-rows and triggers an undo toast.",
            stageClass: "demo-stage--col",
            body:
              '<div class="banner-collapse" id="banner-slot"><div class="banner-collapse-inner">' +
              '<div class="note note--warn"><div class="note-body">' + ALERT_ICON + '<div><strong>Scheduled sync:</strong> Read-only mirror refreshes at 04:00 UTC.</div></div><button type="button" class="btn btn--xs btn--ghost" id="banner-dismiss">Dismiss</button></div>' +
              '</div></div>' +
              '<button type="button" class="btn btn--secondary btn--sm" id="banner-restore" hidden style="align-self:flex-start">Restore banner</button>',
            code: '<div class="banner-collapse"><div class="banner-collapse-inner"><div class="note note--warn">...</div></div></div>',
          });
        var slot = ctx.mount.querySelector("#banner-slot");
        var restore = ctx.mount.querySelector("#banner-restore");
        function restoreBanner() {
          slot.classList.remove("is-dismissed");
          restore.hidden = true;
        }
        ctx.mount.querySelector("#banner-dismiss").addEventListener("click", function () {
          slot.classList.add("is-dismissed");
          restore.hidden = false;
          ctx.showToast("Notice dismissed", "", { label: "Undo", onClick: restoreBanner });
        });
        restore.addEventListener("click", restoreBanner);
      },
    },

    /* 5. Book & Listening Card */
    {
      id: "book",
      title: "Book & Listening Card",
      category: "Display",
      usedOn: ["akn.me.uk"],
      summary: "Compact shelf cards pairing a Swiss-editorial album sleeve with a three-dimensional reading spine.",
      preview: '<div style="display:flex;align-items:center;gap:12px"><span class="album-sleeve album-sleeve--sm"><span class="album-sleeve-band"><span class="album-sleeve-accent"></span></span><span class="album-sleeve-foot"><span>AKN</span><span>01</span></span></span><div class="book-card" style="width:38px;height:52px"><span class="book-card-meta">02</span></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Book & Listening Card", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Shelf pair",
            body:
              '<div class="shelf-demo">' +
              '<div class="shelf-slot"><span class="shelf-label">Listening</span><div class="shelf-item"><span class="album-sleeve"><span class="album-sleeve-band"><span class="album-sleeve-accent"></span></span><span class="album-sleeve-foot"><span>AKN</span><span>01</span></span></span><div class="shelf-meta"><span class="shelf-title">Rückenfigur</span><span class="shelf-sub">Dardust · S.A.D. Storm and Drugs</span><span class="mono-dim tnum">Recently played · 2h ago</span></div></div></div>' +
              '<div class="shelf-slot"><span class="shelf-label">Reading</span><div class="shelf-item"><div class="book-card"><span class="book-card-meta">2026</span></div><div class="shelf-meta"><span class="shelf-title">Letters &amp; essays</span><span class="shelf-sub">Typography, craft, and systems</span><span class="mono-dim tnum">Currently reading</span></div></div></div>' +
              "</div>",
            code: '<div class="shelf-slot">\n  <span class="shelf-label">Listening</span>\n  <div class="shelf-item">\n    <span class="album-sleeve"><span class="album-sleeve-band"><span class="album-sleeve-accent"></span></span><span class="album-sleeve-foot"><span>AKN</span><span>01</span></span></span>\n    <div class="shelf-meta"><span class="shelf-title">Rückenfigur</span></div>\n  </div>\n</div>',
          }) +
          ctx.demoCard({
            title: "Sleeve & book variants",
            body:
              '<span class="album-sleeve album-sleeve--dark" style="width:74px;height:74px"><span class="album-sleeve-band"><span class="album-sleeve-accent"></span></span><span class="album-sleeve-foot"><span>AKN</span><span>02</span></span></span>' +
              '<div class="book-card book-card--lg"><span class="book-card-title">Elements of Style</span><span class="book-card-meta">OBSIDIAN</span></div>' +
              '<div class="book-card book-card--lg book-card--orange"><span class="book-card-title">Signal &amp; Form</span><span class="book-card-meta">ORANGE</span></div>' +
              '<div class="book-card book-card--lg book-card--paper"><span class="book-card-title">Grid Systems</span><span class="book-card-meta">PAPER</span></div>',
            code: '<div class="book-card book-card--lg book-card--orange"><span class="book-card-title">Signal &amp; Form</span><span class="book-card-meta">ORANGE</span></div>',
          });
      },
    },

    /* 6. Breadcrumbs */
    {
      id: "breadcrumbs",
      title: "Breadcrumbs",
      category: "Navigation",
      usedOn: ["akn.me.uk", "startpage.akn.me.uk"],
      summary: "Compact hierarchical trail with slash or chevron separators and crisp current-page emphasis.",
      preview: '<div class="breadcrumbs" style="font-size:11px"><span>AKN</span><span class="bc-sep">/</span><span>Letters</span><span class="bc-sep">/</span><span class="bc-current">014</span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Navigation", "Breadcrumbs", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Slash & chevron trails",
            stageClass: "demo-stage--col",
            body:
              '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/introduction">AKN</a><span class="bc-sep">/</span><a href="#/components">Components</a><span class="bc-sep">/</span><span class="bc-current">Breadcrumbs</span></nav>' +
              '<hr class="sep"/>' +
              '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/introduction">Home</a><span class="bc-sep">' + ic("chevron-right", 12) + '</span><button type="button" class="btn btn--xs btn--ghost" id="bc-expand">…</button><span class="bc-sep">' + ic("chevron-right", 12) + '</span><a href="#/components">Archive</a><span class="bc-sep">' + ic("chevron-right", 12) + '</span><span class="bc-current">Letter 014</span></nav>',
            code: '<nav class="breadcrumbs">\n  <a href="/">AKN</a><span class="bc-sep">/</span>\n  <a href="/components">Components</a><span class="bc-sep">/</span>\n  <span class="bc-current">Breadcrumbs</span>\n</nav>',
          });
        ctx.mount.querySelector("#bc-expand").addEventListener("click", function () { ctx.showToast("Hidden segments: /2026/london"); });
      },
    },

    /* 7. Button */
    {
      id: "button",
      title: "Button",
      category: "Actions",
      usedOn: ["akn.me.uk", "akn.org.uk", "id.akn.me.uk"],
      summary: "Tactile actions with scale(0.96) press feedback, optical hover transitions, loading spinners, and split groups.",
      preview: '<div style="display:flex;gap:6px"><span class="btn btn--primary btn--xs">Primary</span><span class="btn btn--accent btn--xs">Accent</span><span class="btn btn--secondary btn--xs">Sec</span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Actions", "Button", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Interactive button playground",
            desc: "Switch variant, size, loading, and disabled states live.",
            controls:
              '<select class="select" id="btn-var" style="width:auto;height:30px;font-size:12px"><option value="primary">Primary</option><option value="accent">Accent</option><option value="secondary">Secondary</option><option value="ghost">Ghost</option><option value="danger">Danger</option></select>' +
              '<select class="select" id="btn-sz" style="width:auto;height:30px;font-size:12px"><option value="sm">Small</option><option value="md" selected>Medium</option><option value="lg">Large</option></select>' +
              '<label class="check-label" style="font-size:12px"><input type="checkbox" class="check-input" id="btn-load"/>Loading</label>' +
              '<label class="check-label" style="font-size:12px"><input type="checkbox" class="check-input" id="btn-dis"/>Disabled</label>',
            body: '<button type="button" class="btn btn--primary" id="btn-live">Deploy release</button>',
            stageClass: "demo-stage--center",
            code: '<button type="button" class="btn btn--primary">Deploy release</button>',
          }) +
          ctx.demoCard({
            title: "All variants & split group",
            body:
              '<button type="button" class="btn btn--primary">Primary</button>' +
              '<button type="button" class="btn btn--accent">Accent</button>' +
              '<button type="button" class="btn btn--secondary">Secondary</button>' +
              '<button type="button" class="btn btn--ghost">Ghost</button>' +
              '<button type="button" class="btn btn--danger">Danger</button>' +
              '<button type="button" class="btn btn--primary btn--pill">Pill action</button>' +
              '<div class="btn-group"><button type="button" class="btn btn--secondary">Save draft</button><button type="button" class="btn btn--secondary" aria-label="More options">' + ic("chevron-down", 13) + "</button></div>",
            code: '<button class="btn btn--accent">Accent</button>\n<div class="btn-group"><button class="btn btn--secondary">Save draft</button><button class="btn btn--secondary" aria-label="More options"><!-- chevron-down SVG --></button></div>',
          }) +
          ctx.demoCard({
            title: "Magnetic & expanding state buttons",
            desc: "Fine-pointer magnetic tracking (max 6px) and measured width morph through Save, Saving, and Saved states.",
            body:
              '<button type="button" class="btn btn--accent btn-magnetic" id="btn-magnetic-demo">Deploy release</button>' +
              '<button type="button" class="btn btn--primary btn-expand" id="btn-expand-demo">Save changes</button>',
            stageClass: "demo-stage--center",
            code: '<button type="button" class="btn btn--accent btn-magnetic">Deploy release</button>\n<button type="button" class="btn btn--primary btn-expand">Save changes</button>',
          });
        var live = ctx.mount.querySelector("#btn-live");
        var vSel = ctx.mount.querySelector("#btn-var");
        var sSel = ctx.mount.querySelector("#btn-sz");
        var lChk = ctx.mount.querySelector("#btn-load");
        var dChk = ctx.mount.querySelector("#btn-dis");
        function sync() {
          var v = vSel.value, s = sSel.value;
          var cls = "btn btn--" + v + (s !== "md" ? " btn--" + s : "");
          live.className = cls;
          live.disabled = dChk.checked;
          live.innerHTML = (lChk.checked ? '<span class="spinner spinner--sm"></span>' : "") + (lChk.checked ? "Deploying…" : "Deploy release");
          var codeEl = ctx.mount.querySelector(".demo-code-wrap code");
          if (codeEl) {
            var inner = lChk.checked ? '<span class="spinner spinner--sm"></span>Deploying…' : "Deploy release";
            var raw = '<button type="button" class="' + cls + '"' + (dChk.checked ? " disabled" : "") + ">" + inner + "</button>";
            codeEl.textContent = raw;
            var toggleBtn = ctx.mount.querySelector("[data-copy-code]");
            if (toggleBtn && ctx.setRawCode) ctx.setRawCode(toggleBtn.getAttribute("data-copy-code"), raw);
          }
        }
        [vSel, sSel, lChk, dChk].forEach(function (el) { el.addEventListener("change", sync); });
        live.addEventListener("click", function () { ctx.showToast("Action triggered (" + vSel.value + ")", "ok"); });
        var magDemo = ctx.mount.querySelector("#btn-magnetic-demo");
        var expDemo = ctx.mount.querySelector("#btn-expand-demo");
        if (window.AKN_MOTION) {
          window.AKN_MOTION.bindMagnetic(magDemo, ctx, 6);
          window.AKN_MOTION.bindExpandingButton(expDemo, {
            idleLabel: "Save changes",
            busyLabel: "Saving…",
            doneLabel: "Saved",
          }, ctx);
        }
        if (magDemo) magDemo.addEventListener("click", function () { ctx.showToast("Release deployed", "ok"); });
      },
    },

    /* 8. Calendar & Clock */
    {
      id: "calendar",
      title: "Calendar & Clock",
      category: "Date & Time",
      usedOn: ["akn.me.uk", "startpage.akn.me.uk"],
      summary: "Selectable month calendar plus the live ticking pure-CSS London analog clock.",
      preview: '<div style="display:flex;align-items:center;gap:12px"><div class="clock-dial clock-dial--lg" style="width:42px;height:42px"><span class="clock-hand clock-hand--h" style="transform:rotate(300deg)"></span><span class="clock-hand clock-hand--m" style="transform:rotate(60deg)"></span><span class="clock-hand clock-hand--s" style="transform:rotate(180deg)"></span><span class="clock-pin"></span></div><div class="mono-dim tnum" style="font-size:10px">LONDON<br/>2026-12-28</div></div>',
      render: function (ctx) {
        var now = new Date();
        var viewY = now.getFullYear(), viewM = now.getMonth();
        var selKey = viewY + "-" + (viewM + 1) + "-" + now.getDate();
        var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        ctx.mount.innerHTML =
          ctx.header("Components · Date & Time", "Calendar & Clock", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Month picker & live London clock",
            body:
              '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:32px">' +
              '<div class="cal"><div class="cal-head"><button type="button" class="icon-btn" id="cal-prev" aria-label="Previous month">' + ic("chevron-left", 14) + '</button><span class="cal-title" id="cal-title"></span><button type="button" class="icon-btn" id="cal-next" aria-label="Next month">' + ic("chevron-right", 14) + ' </button></div><div class="cal-grid" id="cal-grid"></div><div class="mono-dim tnum" id="cal-out" style="margin-top:10px;text-align:center"></div></div>' +
              '<div style="display:flex;flex-direction:column;align-items:center;gap:10px">' +
              '<div class="clock-dial clock-dial--lg" id="live-clock"><span class="clock-hand clock-hand--h" id="ch-h"></span><span class="clock-hand clock-hand--m" id="ch-m"></span><span class="clock-hand clock-hand--s" id="ch-s"></span><span class="clock-pin"></span></div>' +
              '<div class="mono tnum" id="clock-readout" style="font-size:0.86rem;font-weight:500"></div><span class="mono-dim">Europe/London</span></div></div>',
            code: '<div class="clock-dial"><span class="clock-hand clock-hand--h"></span><span class="clock-hand clock-hand--m"></span><span class="clock-hand clock-hand--s"></span><span class="clock-pin"></span></div>',
          });

        function renderCal() {
          ctx.mount.querySelector("#cal-title").textContent = months[viewM] + " " + viewY;
          var first = new Date(viewY, viewM, 1);
          var start = (first.getDay() + 6) % 7;
          var dim = new Date(viewY, viewM + 1, 0).getDate();
          var prevDim = new Date(viewY, viewM, 0).getDate();
          var html = ["M", "T", "W", "T", "F", "S", "S"].map(function (d) { return '<span class="cal-dow">' + d + "</span>"; }).join("");
          for (var i = 0; i < 42; i++) {
            var dayNum = i - start + 1;
            var isOut = dayNum < 1 || dayNum > dim;
            var label = dayNum < 1 ? prevDim + dayNum : dayNum > dim ? dayNum - dim : dayNum;
            var key = viewY + "-" + (viewM + 1) + "-" + dayNum;
            var isToday = !isOut && viewY === now.getFullYear() && viewM === now.getMonth() && dayNum === now.getDate();
            var isSel = !isOut && key === selKey;
            html += '<button type="button" class="cal-day' + (isOut ? " is-out" : "") + (isToday ? " is-today" : "") + (isSel ? " is-selected" : "") + '" ' + (isOut ? "disabled" : 'data-d="' + key + '"') + ">" + label + "</button>";
          }
          var grid = ctx.mount.querySelector("#cal-grid");
          grid.innerHTML = html;
          ctx.mount.querySelector("#cal-out").textContent = "Selected: " + selKey;
          grid.querySelectorAll("[data-d]").forEach(function (b) {
            b.addEventListener("click", function () { selKey = b.getAttribute("data-d"); renderCal(); });
          });
        }
        renderCal();
        ctx.mount.querySelector("#cal-prev").addEventListener("click", function () { viewM--; if (viewM < 0) { viewM = 11; viewY--; } renderCal(); });
        ctx.mount.querySelector("#cal-next").addEventListener("click", function () { viewM++; if (viewM > 11) { viewM = 0; viewY++; } renderCal(); });

        function tickClock() {
          var d = new Date();
          var str = d.toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour12: false });
          var parts = str.split(":").map(Number);
          var h = parts[0] % 12, m = parts[1], s = parts[2];
          var hh = ctx.mount.querySelector("#ch-h"), hm = ctx.mount.querySelector("#ch-m"), hs = ctx.mount.querySelector("#ch-s");
          if (hh) hh.style.transform = "rotate(" + (h * 30 + m * 0.5) + "deg)";
          if (hm) hm.style.transform = "rotate(" + (m * 6 + s * 0.1) + "deg)";
          if (hs) hs.style.transform = "rotate(" + (s * 6) + "deg)";
          var ro = ctx.mount.querySelector("#clock-readout");
          if (ro) ro.textContent = str;
        }
        tickClock();
        var iv = setInterval(tickClock, 1000);
        ctx.onCleanup(function () { clearInterval(iv); });
      },
    },

    /* 9. Card & Ledger Row */
    {
      id: "card",
      title: "Card & Ledger Row",
      category: "Layout",
      usedOn: ["akn.me.uk", "akn.org.uk"],
      summary: "Hairline containers plus the 3-column Work Ledger row shipped on akn.me.uk.",
      preview: '<div style="width:185px;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:7px 2px;display:flex;justify-content:space-between;font-size:10px"><strong>Slate</strong><span class="mono-dim">2026–</span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Layout", "Card & Ledger Row", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Card surfaces",
            desc: "Move the cursor over the interactive card to preview pointer spotlight illumination.",
            body:
              '<div class="live-grid" style="width:100%">' +
              '<div class="card"><span class="mono-tag">Default</span><div class="doc-h3" style="margin-top:6px">Backing Card</div><p class="live-desc" style="margin:0">Crisp 1px hairline over page ground.</p></div>' +
              '<a class="card card--interactive card--spotlight" id="card-spot-demo" href="#/components/card"><div class="card-spot-inner"><span class="mono-tag">Interactive</span><div class="doc-h3" style="margin-top:6px">Pointer Spotlight</div><p class="live-desc" style="margin:0">Hairline rim glow with subtle lift.</p></div></a>' +
              '<div class="card card--dashed"><span class="mono-tag">Boundary</span><div class="doc-h3" style="margin-top:6px">Dashed Rule</div><p class="live-desc" style="margin:0">Used for Auracare separation.</p></div>' +
              "</div>",
            code: '<a class="card card--interactive card--spotlight" href="/work">...</a>',
          }) +
          ctx.demoCard({
            title: "Expandable detail card",
            desc: "Hairline card revealing specification metadata without layout snap.",
            stageClass: "demo-stage--col",
            body:
              '<div class="card card--detail" id="card-detail-demo">' +
              '<button type="button" class="card-detail-trigger" id="card-detail-btn" aria-expanded="false">' +
              '<span><span class="mono-tag">Specification</span><span class="doc-h3" style="display:block;margin-top:4px">Zero-build asset bundle</span></span>' +
              '<span class="card-detail-chev">' + CHEV_DOWN + '</span></button>' +
              '<div class="card-detail-panel"><div class="card-detail-panel-inner">' +
              '<div class="card-detail-body"><div class="card-detail-grid">' +
              '<div><span class="mono-dim">Pipeline</span><div class="mono tnum">Static HTML/CSS/JS</div></div>' +
              '<div><span class="mono-dim">Motion</span><div class="mono tnum">cubic-bezier(0.22, 1, 0.36, 1)</div></div>' +
              '<div><span class="mono-dim">Registers</span><div class="mono tnum">Business · Dark · Light</div></div>' +
              '</div></div></div></div></div>',
            code: '<div class="card card--detail is-open">...</div>',
          }) +
          ctx.demoCard({
            title: "3-col Work Ledger (akn.me.uk)",
            body:
              '<div class="demo-ledger">' +
              '<a class="demo-ledger-row" href="https://akn.org.uk" target="_blank" rel="noopener noreferrer"><span class="demo-ledger-id"><strong>Studio</strong><span class="mono-dim">Engineering · AKN</span></span><span class="demo-ledger-scope">London, Hong Kong &amp; Singapore</span><span class="demo-ledger-right"><span class="demo-ledger-arr">' + ic("arrow-right", 13) + '</span><span class="mono-dim tnum">2026–</span></span></a>' +
              '<a class="demo-ledger-row" href="#/components/card"><span class="demo-ledger-id"><strong>Iris</strong><span class="mono-dim">Archive</span></span><span class="demo-ledger-scope">Aspect-honest photography roll</span><span class="demo-ledger-right"><span class="demo-ledger-arr">' + ic("arrow-right", 13) + '</span><span class="mono-dim tnum">2025–</span></span></a>' +
              "</div>",
            code: '<a class="demo-ledger-row" href="/studio">\n  <span class="demo-ledger-id"><strong>Studio</strong><span class="mono-dim">Engineering</span></span>\n  <span class="demo-ledger-scope">London, Hong Kong &amp; Singapore</span>\n  <span class="demo-ledger-right"><span class="demo-ledger-arr"><!-- arrow-right SVG --></span><span class="mono-dim tnum">2026–</span></span>\n</a>',
          });
        if (window.AKN_MOTION && typeof window.AKN_MOTION.bindSpotlight === "function") {
          window.AKN_MOTION.bindSpotlight(ctx.mount.querySelector("#card-spot-demo"), ctx);
        }
        var detCard = ctx.mount.querySelector("#card-detail-demo");
        var detBtn = ctx.mount.querySelector("#card-detail-btn");
        detBtn.addEventListener("click", function () {
          var open = detCard.classList.toggle("is-open");
          detBtn.setAttribute("aria-expanded", String(open));
        });
      },
    },

    /* 10. Checkbox */
    {
      id: "checkbox",
      title: "Checkbox",
      category: "Forms",
      usedOn: ["startpage.akn.me.uk", "id.akn.me.uk"],
      summary: "Accessible custom checkboxes with indeterminate parent state and crisp orange fill.",
      preview: '<div style="display:flex;flex-direction:column;gap:5px;font-size:11px"><label class="check-label"><input type="checkbox" class="check-input" checked disabled/>Enabled</label><label class="check-label"><input type="checkbox" class="check-input" disabled/>Muted</label></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Checkbox", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Parent / child indeterminate group",
            stageClass: "demo-stage--col",
            body:
              '<label class="check-label" style="font-weight:600"><input type="checkbox" class="check-input" id="chk-all"/>Select all surfaces</label>' +
              '<div style="padding-left:22px;display:flex;flex-direction:column;gap:8px">' +
              '<label class="check-label"><input type="checkbox" class="check-input chk-child" checked/>akn.me.uk</label>' +
              '<label class="check-label"><input type="checkbox" class="check-input chk-child" checked/>akn.org.uk</label>' +
              '<label class="check-label"><input type="checkbox" class="check-input chk-child"/>id.akn.me.uk</label>' +
              '<label class="check-label is-disabled"><input type="checkbox" class="check-input" disabled/>Archived projects (read-only)</label>' +
              "</div>",
            code: '<label class="check-label">\n  <input type="checkbox" class="check-input" checked />\n  <span>Include dark register</span>\n</label>',
          });
        var all = ctx.mount.querySelector("#chk-all");
        var children = Array.prototype.slice.call(ctx.mount.querySelectorAll(".chk-child"));
        function sync() {
          var n = children.filter(function (c) { return c.checked; }).length;
          all.checked = n === children.length;
          all.indeterminate = n > 0 && n < children.length;
        }
        all.addEventListener("change", function () { children.forEach(function (c) { c.checked = all.checked; }); sync(); });
        children.forEach(function (c) { c.addEventListener("change", sync); });
        sync();
      },
    },

    /* 11. Choicebox */
    {
      id: "choicebox",
      title: "Choicebox",
      category: "Forms",
      usedOn: ["startpage.akn.me.uk"],
      summary: "Card-sized selectable options for register, mode, or deployment choices.",
      preview: '<div style="display:flex;gap:6px;width:185px"><div class="choicebox is-selected" style="padding:8px;flex:1"><span class="choicebox-title" style="font-size:10px">Paper</span></div><div class="choicebox" style="padding:8px;flex:1"><span class="choicebox-title" style="font-size:10px">Dark</span></div></div>',
      render: function (ctx) {
        var opts = [
          ["personal", "Personal Register", "Newsreader serif, warm #FAFAF7 paper, calm monograph frame."],
          ["business", "Business Register", "Instrument Serif italic, obsidian ground, signal #FF5B12 bands."],
          ["eink", "E-Ink Display", "JetBrains Mono, 0px corners, pure #FFFFFF high-contrast paper."],
          ["identity", "Identity Portal", "Minimal #090910 obsidian auth card with zero context pills."],
        ];
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Choicebox", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Selectable choice cards",
            body: '<div class="choicebox-grid" id="cb-grid">' + opts.map(function (o, i) {
              return '<button type="button" class="choicebox' + (i === 0 ? " is-selected" : "") + '" data-cb="' + o[0] + '"><span><span class="choicebox-title">' + o[1] + '</span><span class="choicebox-desc">' + o[2] + '</span></span><span class="choicebox-indicator" aria-hidden="true"></span></button>';
            }).join("") + "</div>",
            code: '<button type="button" class="choicebox is-selected">\n  <span><span class="choicebox-title">Personal Register</span><span class="choicebox-desc">Warm paper.</span></span>\n  <span class="choicebox-indicator"></span>\n</button>',
          });
        ctx.mount.querySelectorAll("[data-cb]").forEach(function (btn) {
          if (window.AKN_MOTION && typeof window.AKN_MOTION.bindSpotlight === "function") {
            window.AKN_MOTION.bindSpotlight(btn, ctx);
          }
          btn.addEventListener("click", function () {
            ctx.mount.querySelectorAll("[data-cb]").forEach(function (b) { b.classList.toggle("is-selected", b === btn); });
            ctx.showToast("Selected: " + btn.getAttribute("data-cb"));
          });
        });
      },
    },

    /* 12. Code & Snippet */
    {
      id: "code",
      title: "Code & Snippet",
      category: "Display",
      usedOn: ["design.playground.akn.me.uk"],
      summary: "Inline monospace code, copyable terminal snippets, and tabbed dark code blocks.",
      preview: '<div class="snippet" style="font-size:10px;padding:6px 8px"><span><span class="snippet-prompt">$</span>vercel --prod</span></div>',
      render: function (ctx) {
        var cmd = "vercel --prod --yes --scope akn101s-projects";
        var cssCode = "html[data-register=\"personal-light\"] {\n  --bg: #FAFAF7;\n  --accent: #EA580C;\n  --ease: cubic-bezier(0.22, 1, 0.36, 1);\n}";
        var copyMorph = window.AKN_MOTION ? window.AKN_MOTION.morphHtml("copy", "check", 14) : COPY_ICON;
        var copyMorphSm = window.AKN_MOTION ? window.AKN_MOTION.morphHtml("copy", "check", 12) : COPY_ICON;
        var timers = [];
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Code & Snippet", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Inline & terminal snippet",
            desc: "Copy controls morph cleanly from copy to check with zero layout shift.",
            stageClass: "demo-stage--col",
            body:
              '<p class="doc-p" style="margin:0">Use <code>--ease</code> with <code>tabular-nums</code> on every clock and ledger readout.</p>' +
              '<div class="snippet"><span class="snippet-cmd"><span class="snippet-prompt">$</span>' + cmd + '</span><button type="button" class="icon-btn" id="snip-copy" aria-label="Copy command">' + copyMorph + "</button></div>",
            code: '<div class="snippet"><span class="snippet-cmd"><span class="snippet-prompt">$</span>' + cmd + "</span></div>",
          }) +
          ctx.demoCard({
            title: "Code block",
            stageClass: "demo-stage--flush",
            body: '<div class="codeblock" style="border:0;border-radius:0"><div class="codeblock-head"><span>tokens.css</span><button type="button" class="btn btn--xs btn--ghost code-copy-btn" id="cb-copy" style="color:#ECEAE3">' + copyMorphSm + '<span id="cb-copy-lbl">Copy</span></button></div><pre><code>' + ctx.escHtml(cssCode) + "</code></pre></div>",
            code: cssCode,
          });
        var snipBtn = ctx.mount.querySelector("#snip-copy");
        var snipMorph = snipBtn.querySelector(".icon-morph");
        var snipTimer = 0;
        snipBtn.addEventListener("click", function () {
          ctx.copyText(cmd, "Copied command");
          clearTimeout(snipTimer);
          if (snipMorph) snipMorph.classList.add("is-alt");
          snipBtn.style.color = "var(--ok)";
          snipTimer = setTimeout(function () {
            if (snipMorph) snipMorph.classList.remove("is-alt");
            snipBtn.style.color = "";
          }, 1200);
          timers.push(snipTimer);
        });
        var cbBtn = ctx.mount.querySelector("#cb-copy");
        var cbMorph = cbBtn.querySelector(".icon-morph");
        var cbLbl = ctx.mount.querySelector("#cb-copy-lbl");
        var cbTimer = 0;
        cbBtn.addEventListener("click", function () {
          ctx.copyText(cssCode, "Copied tokens.css snippet");
          clearTimeout(cbTimer);
          if (cbMorph) cbMorph.classList.add("is-alt");
          if (cbLbl) cbLbl.textContent = "Copied";
          cbTimer = setTimeout(function () {
            if (cbMorph) cbMorph.classList.remove("is-alt");
            if (cbLbl) cbLbl.textContent = "Copy";
          }, 1200);
          timers.push(cbTimer);
        });
        ctx.onCleanup(function () { timers.forEach(clearTimeout); });
      },
    },

    /* 13. Command Menu */
    {
      id: "command-menu",
      title: "Command Menu (⌘K)",
      category: "Overlays",
      usedOn: ["akn.me.uk", "startpage.akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Keyboard-first navigation palette supporting arrow keys, Enter, Escape, and instant fuzzy filtering.",
      preview: '<div style="width:175px;border:1px solid var(--border);border-radius:7px;background:var(--backing);padding:6px;font-size:10px"><div style="border-bottom:1px solid var(--border);padding-bottom:4px;margin-bottom:4px;color:var(--muted)">Search… ⌘K</div><div style="background:var(--accent-soft);padding:3px 5px;border-radius:4px">Button</div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Overlays", "Command Menu (⌘K)", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Live global palette",
            desc: "Press ⌘K / Ctrl+K anywhere, or click the trigger below.",
            stageClass: "demo-stage--center",
            body: '<button type="button" class="btn btn--primary" id="open-cmdk-demo">Open Command Menu <kbd class="kbd kbd--sm" style="margin-left:4px;background:rgba(255,255,255,0.16);color:inherit;border-color:rgba(255,255,255,0.3)">⌘K</kbd></button>',
            code: '<button type="button" class="cmdk-trigger">\n  <span>Search…</span>\n  <kbd class="kbd kbd--sm">⌘K</kbd>\n</button>',
          });
        ctx.mount.querySelector("#open-cmdk-demo").addEventListener("click", ctx.openCmdk);
      },
    },

    /* 14. Menu & Hover Contact */
    {
      id: "context-menu",
      title: "Menu & Hover Contact",
      category: "Overlays",
      usedOn: ["akn.me.uk"],
      summary: "Hover-bridged footer Contact menu (no gap flicker) and click-triggered action dropdown.",
      preview: '<div class="menu-panel" style="min-width:138px;padding:4px;font-size:10px"><div class="menu-item" style="padding:4px 7px"><span>GitHub</span>' + ic("arrow-up-right", 11, "menu-item-ico") + '</div><div class="menu-item" style="padding:4px 7px"><span>LinkedIn</span>' + ic("arrow-up-right", 11, "menu-item-ico") + "</div></div>",
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Overlays", "Menu & Hover Contact", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Hover-bridged Contact menu",
            desc: "Transparent padding-bottom: 10px bridge keeps the menu open as the pointer moves upward.",
            body:
              '<div style="padding-top:128px;display:flex;align-items:center;gap:20px;flex-wrap:wrap">' +
              '<div class="contact-menu-wrap"><a class="contact-trigger" href="https://akn.me.uk/contact" target="_blank" rel="noopener noreferrer">Contact</a>' +
              '<div class="contact-menu" role="menu"><div class="menu-panel">' +
              '<a class="menu-item" href="https://github.com/akn101" target="_blank" rel="noopener noreferrer"><span>GitHub</span>' + ic("arrow-up-right", 12, "menu-item-ico") + "</a>" +
              '<a class="menu-item" href="https://www.linkedin.com/in/akn101/" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span>' + ic("arrow-up-right", 12, "menu-item-ico") + "</a>" +
              '<a class="menu-item" href="https://www.instagram.com/ak._n7/" target="_blank" rel="noopener noreferrer"><span>Instagram</span>' + ic("arrow-up-right", 12, "menu-item-ico") + "</a>" +
              '<div class="menu-divider"></div>' +
              '<a class="menu-item" href="https://akn.me.uk/contact" target="_blank" rel="noopener noreferrer"><span>Contact page</span>' + ic("arrow-right", 12, "menu-item-ico menu-item-ico--right") + "</a>" +
              "</div></div></div>" +
              '<span class="mono-dim">Hover or focus &ldquo;Contact&rdquo;</span></div>',
            code: '<div class="contact-menu-wrap">\n  <a class="contact-trigger" href="/contact">Contact</a>\n  <div class="contact-menu"><div class="menu-panel">...</div></div>\n</div>',
          }) +
          ctx.demoCard({
            title: "Click dropdown menu",
            body:
              '<div style="padding-bottom:130px"><div class="dropdown-wrap">' +
              '<button type="button" class="btn btn--secondary" id="dd-btn">Actions ' + ic("chevron-down", 13) + "</button>" +
              '<div class="menu-panel dropdown-panel" id="dd-panel" hidden>' +
              '<button type="button" class="menu-item" data-dd="Duplicate"><span>Duplicate</span><kbd class="kbd kbd--sm">D</kbd></button>' +
              '<button type="button" class="menu-item" data-dd="Copy link"><span>Copy link</span><kbd class="kbd kbd--sm">L</kbd></button>' +
              '<div class="menu-divider"></div>' +
              '<button type="button" class="menu-item menu-item--danger" data-dd="Archive"><span>Archive</span></button>' +
              "</div></div></div>",
            code: '<div class="menu-panel">\n  <button class="menu-item">Duplicate</button>\n  <div class="menu-divider"></div>\n  <button class="menu-item menu-item--danger">Archive</button>\n</div>',
          });
        var ddBtn = ctx.mount.querySelector("#dd-btn");
        var ddPanel = ctx.mount.querySelector("#dd-panel");
        ddBtn.addEventListener("click", function (e) { e.stopPropagation(); ddPanel.hidden = !ddPanel.hidden; });
        ddPanel.querySelectorAll("[data-dd]").forEach(function (item) {
          item.addEventListener("click", function () { ddPanel.hidden = true; ctx.showToast("Action: " + item.getAttribute("data-dd")); });
        });
        var closeDd = function () { ddPanel.hidden = true; };
        document.addEventListener("click", closeDd);
        ctx.onCleanup(function () { document.removeEventListener("click", closeDd); });
      },
    },

    /* 15. Copy Button */
    {
      id: "copy-button",
      title: "Copy Button",
      category: "Actions",
      usedOn: ["akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Zero-layout-shift inline text copy (reserves fixed width so neighbours never jump) and icon copy button.",
      preview: '<div style="display:flex;align-items:center;gap:8px;font-size:11px"><span class="mono">hello@akn.me.uk</span><span class="icon-btn icon-btn--bordered" style="width:24px;height:24px">' + COPY_ICON + "</span></div>",
      render: function (ctx) {
        var copyIconHtml = window.AKN_MOTION ? window.AKN_MOTION.morphHtml("copy", "check", 14) : COPY_ICON;
        var timers = [];
        ctx.mount.innerHTML =
          ctx.header("Components · Actions", "Copy Button", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Zero-CLS inline email copy & icon button",
            desc: "Icons cross-morph between copy and check states with zero layout shift.",
            body:
              '<button type="button" class="btn btn--ghost mono" id="copy-email" style="min-width:176px;justify-content:flex-start">' + copyIconHtml + '<span id="copy-email-lbl">hello@akn.me.uk</span></button>' +
              '<button type="button" class="icon-btn icon-btn--bordered" id="copy-icon-btn" aria-label="Copy token">' + copyIconHtml + "</button>",
            code: '<button class="icon-btn icon-btn--bordered" aria-label="Copy token">\n  <span class="icon-morph">\n    <span class="icon-morph-a"><!-- copy SVG --></span>\n    <span class="icon-morph-b"><!-- check SVG --></span>\n  </span>\n</button>',
          });
        var ce = ctx.mount.querySelector("#copy-email");
        var ceLbl = ctx.mount.querySelector("#copy-email-lbl");
        var ceMorph = ce.querySelector(".icon-morph");
        var ceTimer = 0;
        ce.addEventListener("click", function () {
          ctx.copyText("hello@akn.me.uk", "Copied email");
          clearTimeout(ceTimer);
          if (ceMorph) ceMorph.classList.add("is-alt");
          ce.style.color = "var(--ok)";
          ceLbl.textContent = "Copied";
          ceTimer = setTimeout(function () {
            if (ceMorph) ceMorph.classList.remove("is-alt");
            ce.style.color = "";
            ceLbl.textContent = "hello@akn.me.uk";
          }, 1200);
          timers.push(ceTimer);
        });
        var ci = ctx.mount.querySelector("#copy-icon-btn");
        var ciMorph = ci.querySelector(".icon-morph");
        var ciTimer = 0;
        ci.addEventListener("click", function () {
          ctx.copyText("cubic-bezier(0.22, 1, 0.36, 1)", "Copied easing curve");
          clearTimeout(ciTimer);
          if (ciMorph) ciMorph.classList.add("is-alt");
          ci.style.color = "var(--ok)";
          ciTimer = setTimeout(function () {
            if (ciMorph) ciMorph.classList.remove("is-alt");
            ci.style.color = "";
          }, 1200);
          timers.push(ciTimer);
        });
        ctx.onCleanup(function () { timers.forEach(clearTimeout); });
      },
    },

    /* 16. Description List */
    {
      id: "description-list",
      title: "Description List",
      category: "Display",
      usedOn: ["akn.org.uk", "startpage.akn.me.uk"],
      summary: "Structured hairline key/value spec list for technical metadata, deployment facts, and company details.",
      preview: '<div class="dl" style="width:175px;font-size:10px"><div class="dl-row" style="grid-template-columns:60px 1fr;padding:4px 0"><dt style="font-size:9px">Entity</dt><dd>AKN Ltd</dd></div><div class="dl-row" style="grid-template-columns:60px 1fr;padding:4px 0"><dt style="font-size:9px">No.</dt><dd class="tnum">16959943</dd></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Description List", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Hairline spec list",
            stageClass: "demo-stage--col",
            body:
              '<dl class="dl">' +
              '<div class="dl-row"><dt>Company</dt><dd>AKN Systems Ltd</dd></div>' +
              '<div class="dl-row"><dt>Incorporated</dt><dd class="tnum">13 January 2026</dd></div>' +
              '<div class="dl-row"><dt>Markets</dt><dd>London, Manchester, US, Hong Kong, China, Singapore</dd></div>' +
              '<div class="dl-row"><dt>Optical curve</dt><dd><code>cubic-bezier(0.22, 1, 0.36, 1)</code></dd></div>' +
              "</dl>",
            code: '<dl class="dl">\n  <div class="dl-row"><dt>Company</dt><dd>AKN Systems Ltd</dd></div>\n</dl>',
          });
      },
    },

    /* 17. Dialog / Modal */
    {
      id: "dialog",
      title: "Dialog & Modal",
      category: "Overlays",
      usedOn: ["startpage.akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Blurred-backdrop modals with Escape handling, focus restoration, and destructive confirmation variants.",
      preview: '<div style="width:160px;border:1px solid var(--border);border-radius:8px;background:var(--backing);padding:9px;box-shadow:var(--shadow-sm);font-size:10px"><div style="font-weight:600;margin-bottom:4px">Confirm action</div><div style="display:flex;justify-content:flex-end;gap:4px"><span class="btn btn--xs btn--secondary" style="height:18px;font-size:8px">Cancel</span><span class="btn btn--xs btn--primary" style="height:18px;font-size:8px">OK</span></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Overlays", "Dialog & Modal", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Live modal triggers",
            stageClass: "demo-stage--center",
            body:
              '<button type="button" class="btn btn--primary" id="open-std-modal">Open dialog</button>' +
              '<button type="button" class="btn btn--danger-soft" id="open-del-modal">Destructive confirmation</button>',
            code: 'ctx.openModal({\n  title: "Publish release",\n  body: "<p>Deploy tokens to production.</p>",\n  primaryLabel: "Publish",\n});',
          });
        ctx.mount.querySelector("#open-std-modal").addEventListener("click", function () {
          ctx.openModal({
            title: "Publish token release",
            body: '<p style="margin:0 0 12px">This publishes the current design register definitions to <code>design.playground.akn.me.uk</code>.</p><label class="field" style="max-width:100%"><span class="field-label">Release note</span><input class="input" type="text" value="v2 interactive catalog" /></label>',
            primaryLabel: "Publish",
            onPrimary: function () { ctx.showToast("Release published", "ok"); },
          });
        });
        ctx.mount.querySelector("#open-del-modal").addEventListener("click", function () {
          ctx.openModal({
            title: "Delete staging preview?",
            body: '<p style="margin:0">This removes the ephemeral preview deployment immediately. Production stays untouched.</p>',
            primaryLabel: "Delete preview",
            danger: true,
            onPrimary: function () { ctx.showToast("Preview deleted", "danger"); },
          });
        });
      },
    },

    /* 18. Drawer & Recessed Tray */
    {
      id: "drawer",
      title: "Drawer & Recessed Tray",
      category: "Overlays",
      usedOn: ["akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Slide-over side drawer for inspection panels, plus the hidden recessed clock tray on akn.me.uk.",
      preview: '<div style="width:170px;height:64px;border:1px solid var(--border);border-radius:7px;background:var(--surface);display:flex;justify-content:flex-end;overflow:hidden"><div style="width:68px;background:var(--backing);border-left:1px solid var(--border);padding:8px;font-size:9px;font-weight:600">Drawer</div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Overlays", "Drawer & Recessed Tray", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Slide-over drawer",
            body: '<button type="button" class="btn btn--secondary" id="open-drawer-demo">Open right drawer</button>',
            code: 'ctx.openDrawer({\n  title: "Inspector",\n  body: "<p>Token details here.</p>",\n});',
          }) +
          ctx.demoCard({
            title: "Recessed utility tray",
            desc: "Tactile recessed panel for secondary tools and ambient context.",
            body:
              '<div class="tray-box">' +
              '<div style="display:flex;align-items:center;gap:14px"><div class="embedded-socket"><button type="button" class="embedded-cmd" id="tray-cmd-btn" aria-label="Open command menu">' + CMD_ICON + '</button></div><div><div style="font-weight:600;font-size:0.88rem">Command</div><div class="mono-dim" id="tray-fb">Milled recessed socket</div></div></div>' +
              '<div style="display:flex;align-items:center;gap:12px"><span class="album-sleeve album-sleeve--sm"><span class="album-sleeve-band"><span class="album-sleeve-accent"></span></span><span class="album-sleeve-foot"><span>AKN</span><span>01</span></span></span><div><div style="font-size:0.84rem;font-weight:600">Rückenfigur</div><div class="mono-dim">Dardust · ambient shelf</div></div></div>' +
              "</div>",
            code: '<div class="embedded-socket">\n  <button class="embedded-cmd" aria-label="Command">⌘</button>\n</div>',
          });
        ctx.mount.querySelector("#open-drawer-demo").addEventListener("click", function () {
          ctx.openDrawer({
            title: "Component Inspector",
            body: '<dl class="dl"><div class="dl-row"><dt>Surface</dt><dd>akn.me.uk</dd></div><div class="dl-row"><dt>Ease</dt><dd><code>cubic-bezier(0.22,1,0.36,1)</code></dd></div><div class="dl-row"><dt>Motion</dt><dd>240ms slide-in</dd></div></dl>',
          });
        });
        var n = 0;
        ctx.mount.querySelector("#tray-cmd-btn").addEventListener("click", function () {
          n++;
          ctx.mount.querySelector("#tray-fb").textContent = "Pressed " + n + "× — opens ⌘K palette";
        });
      },
    },

    /* 19. Empty & Error State */
    {
      id: "empty-state",
      title: "Empty & Error State",
      category: "Feedback",
      usedOn: ["iris.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Quiet dashed empty states and retryable error panels — no illustrations or cartoon mascots.",
      preview: '<div class="empty-state" style="width:170px;padding:12px;gap:3px"><strong style="font-size:10px">No entries</strong><span class="mono-dim" style="font-size:8px">Try another filter</span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Feedback", "Empty & Error State", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Empty state",
            body:
              '<div class="empty-state">' +
              '<div class="empty-state-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></div>' +
              '<strong style="font-size:0.95rem">No matching records</strong>' +
              '<p class="muted" style="margin:0;max-width:36ch;font-size:0.82rem">Clear your active filter or widen the date range to see entries.</p>' +
              '<button type="button" class="btn btn--secondary btn--sm" id="es-reset" style="margin-top:8px">Reset filters</button>' +
              "</div>",
            code: '<div class="empty-state"><strong>No matching records</strong><button class="btn btn--secondary btn--sm">Reset filters</button></div>',
          });
        ctx.mount.querySelector("#es-reset").addEventListener("click", function () { ctx.showToast("Filters reset", "ok"); });
      },
    },

    /* 20. Fieldset & Form */
    {
      id: "fieldset",
      title: "Fieldset & Form",
      category: "Forms",
      usedOn: ["id.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Structured settings fieldset with footer action bar, plus the direct-heading AKN ID auth card.",
      preview: '<div class="fieldset" style="width:170px"><div class="fieldset-body" style="padding:8px"><div style="font-size:10px;font-weight:600">Domain</div></div><div class="fieldset-foot" style="padding:5px 8px"><span style="font-size:8px">Saved</span></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Fieldset & Form", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Settings fieldset",
            stageClass: "demo-stage--col",
            body:
              '<form class="fieldset" id="fs-demo"><div class="fieldset-body"><h3 class="fieldset-title">Canonical Domain</h3><p class="fieldset-desc">Primary hostname serving this design playground.</p><div class="input-group"><span class="input-affix">https://</span><input class="input" type="text" value="design.playground.akn.me.uk"/></div></div><div class="fieldset-foot"><span>Changes deploy via Vercel production alias.</span><button type="submit" class="btn btn--primary btn--sm">Save</button></div></form>',
            code: '<form class="fieldset"><div class="fieldset-body">...</div><div class="fieldset-foot"><span>Hint</span><button class="btn btn--primary btn--sm">Save</button></div></form>',
          }) +
          ctx.demoCard({
            title: "Direct destination sign-in card",
            desc: "Direct destination heading keeps authentication focused without extra status chrome.",
            stageClass: "demo-stage--center",
            body: '<div class="id-demo-box"><div class="id-demo-title">Sign in to Startpage</div><div class="id-demo-sub">Use your akn.id account to open startpage.akn.me.uk.</div><button type="button" class="btn btn--accent" style="width:100%;margin-top:16px">Continue with Passkey</button></div>',
            code: '<div class="id-demo-box">\n  <div class="id-demo-title">Sign in to Startpage</div>\n  <div class="id-demo-sub">Use your akn.id account to open startpage.akn.me.uk.</div>\n</div>',
          });
        ctx.mount.querySelector("#fs-demo").addEventListener("submit", function (e) { e.preventDefault(); ctx.showToast("Settings saved", "ok"); });
      },
    },

    /* 21. File Tree */
    {
      id: "file-tree",
      title: "File Tree",
      category: "Navigation",
      usedOn: ["design.playground.akn.me.uk"],
      summary: "Interactive collapsible monospace file explorer for repository maps and documentation trees.",
      preview: '<div class="ftree" style="width:168px;padding:5px;font-size:9px"><div class="ftree-row" style="padding:2px 4px">' + ic("chevron-down", 10, "ftree-chev") + ic("folder", 11, "ftree-kind") + '<span>public/</span></div><div class="ftree-children" style="margin-left:9px;padding-left:8px"><div class="ftree-row is-active" style="padding:2px 4px">' + ic("file", 10, "ftree-kind") + '<span>tokens.css</span></div><div class="ftree-row" style="padding:2px 4px">' + ic("file", 10, "ftree-kind") + "<span>styles.css</span></div></div></div>",
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Navigation", "File Tree", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Collapsible repo tree",
            body:
              '<div class="ftree" id="ftree-demo">' +
              '<button type="button" class="ftree-row" data-folder="public" aria-expanded="true">' + ic("chevron-down", 12, "ftree-chev") + ic("folder", 13, "ftree-kind") + "<span>public/</span></button>" +
              '<div class="ftree-collapse" data-children="public"><div class="ftree-collapse-inner"><div class="ftree-children">' +
              '<button type="button" class="ftree-row" data-file="public/index.html">' + ic("file", 12, "ftree-kind") + "<span>index.html</span></button>" +
              '<button type="button" class="ftree-row is-active" data-file="public/tokens.css">' + ic("file", 12, "ftree-kind") + "<span>tokens.css</span></button>" +
              '<button type="button" class="ftree-row" data-file="public/styles.css">' + ic("file", 12, "ftree-kind") + "<span>styles.css</span></button>" +
              '<button type="button" class="ftree-row" data-file="public/foundations-catalog.js">' + ic("file", 12, "ftree-kind") + "<span>foundations-catalog.js</span></button>" +
              '<button type="button" class="ftree-row" data-file="public/components-catalog.js">' + ic("file", 12, "ftree-kind") + "<span>components-catalog.js</span></button>" +
              '<button type="button" class="ftree-row" data-file="public/app.js">' + ic("file", 12, "ftree-kind") + "<span>app.js</span></button>" +
              "</div></div></div>" +
              '<button type="button" class="ftree-row" data-file="vercel.json">' + ic("file", 12, "ftree-kind") + "<span>vercel.json</span></button>" +
              '<button type="button" class="ftree-row" data-file="README.md">' + ic("file", 12, "ftree-kind") + "<span>README.md</span></button>" +
              "</div>" +
              '<span class="mono-dim" id="ftree-sel">Selected: public/tokens.css</span>',
            code: '<div class="ftree">\n  <button class="ftree-row" aria-expanded="true"><!-- chevron-down + folder SVGs --> public/</button>\n  <div class="ftree-collapse"><div class="ftree-collapse-inner"><div class="ftree-children">\n    <button class="ftree-row is-active">tokens.css</button>\n  </div></div></div>\n</div>',
          });
        ctx.mount.querySelectorAll("[data-folder]").forEach(function (fb) {
          fb.addEventListener("click", function () {
            var ch = ctx.mount.querySelector('[data-children="' + fb.getAttribute("data-folder") + '"]');
            var collapsed = ch.classList.toggle("is-collapsed");
            fb.classList.toggle("is-collapsed", collapsed);
            fb.setAttribute("aria-expanded", String(!collapsed));
          });
        });
        ctx.mount.querySelectorAll("[data-file]").forEach(function (f) {
          f.addEventListener("click", function () {
            ctx.mount.querySelectorAll("[data-file]").forEach(function (x) { x.classList.toggle("is-active", x === f); });
            ctx.mount.querySelector("#ftree-sel").textContent = "Selected: " + f.getAttribute("data-file");
          });
        });
      },
    },

    /* 22. Gauge & Progress */
    {
      id: "gauge",
      title: "Gauge & Progress",
      category: "Feedback",
      usedOn: ["startpage.akn.me.uk"],
      summary: "Circular SVG gauge and linear progress bars with live value control and indeterminate animation.",
      preview: '<div class="gauge" style="width:48px;height:48px"><svg width="48" height="48" viewBox="0 0 48 48"><circle class="gauge-track" cx="24" cy="24" r="19" stroke-width="5"/><circle class="gauge-fill" cx="24" cy="24" r="19" stroke="var(--accent)" stroke-width="5" stroke-dasharray="119.38" stroke-dashoffset="28"/></svg><span class="gauge-label" style="font-size:11px">76</span></div>',
      render: function (ctx) {
        var r = 34, c = 2 * Math.PI * r;
        ctx.mount.innerHTML =
          ctx.header("Components · Feedback", "Gauge & Progress", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Interactive gauge & progress bar",
            desc: "Click a preset or drag the slider to tween arc, bar, and tabular numeral in sync.",
            controls:
              '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">' +
              '<button type="button" class="btn btn--xs btn--secondary" data-gpreset="24">24%</button>' +
              '<button type="button" class="btn btn--xs btn--secondary" data-gpreset="76">76%</button>' +
              '<button type="button" class="btn btn--xs btn--secondary" data-gpreset="96">96%</button>' +
              '<label style="display:flex;align-items:center;gap:8px;font-size:12px"><span class="mono-dim">Value</span><input type="range" class="slider" id="g-slider" min="0" max="100" value="76" style="width:120px"/></label>' +
              "</div>",
            stageClass: "demo-stage--col",
            body:
              '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:28px">' +
              '<div class="gauge" style="width:88px;height:88px"><svg width="88" height="88" viewBox="0 0 88 88"><circle class="gauge-track" cx="44" cy="44" r="' + r + '" stroke-width="7"/><circle class="gauge-fill" id="g-arc" cx="44" cy="44" r="' + r + '" stroke="var(--accent)" stroke-width="7" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + (c * 0.24).toFixed(2) + '"/></svg><span class="gauge-label tnum" id="g-lbl" style="font-size:1.1rem">76</span></div>' +
              '<div style="flex:1;min-width:200px;display:flex;flex-direction:column;gap:14px">' +
              '<div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px"><span>Linear progress</span><span class="mono tnum" id="p-lbl">76%</span></div><div class="progress"><div class="progress-fill" id="p-fill" style="width:76%"></div></div></div>' +
              '<div><div style="font-size:12px;margin-bottom:6px">Indeterminate (macOS)</div><div class="progress"><div class="progress-fill progress-fill--indeterminate"></div></div></div>' +
              "</div></div>",
            code: '<div class="progress"><div class="progress-fill" style="width:76%"></div></div>\n<div class="progress"><div class="progress-fill progress-fill--indeterminate"></div></div>',
          });
        var sl = ctx.mount.querySelector("#g-slider");
        var arc = ctx.mount.querySelector("#g-arc");
        var gLbl = ctx.mount.querySelector("#g-lbl");
        var pLbl = ctx.mount.querySelector("#p-lbl");
        var pFill = ctx.mount.querySelector("#p-fill");
        var displayed = 76;
        var rafId = 0;

        function paint(val) {
          displayed = val;
          var rounded = Math.round(val);
          arc.style.strokeDashoffset = (c * (1 - val / 100)).toFixed(2);
          arc.style.stroke = val >= 85 ? "var(--ok)" : val <= 25 ? "var(--danger)" : "var(--accent)";
          gLbl.textContent = String(rounded);
          pLbl.textContent = rounded + "%";
          pFill.style.width = val.toFixed(2) + "%";
        }

        function tweenTo(target, dur) {
          cancelAnimationFrame(rafId);
          sl.value = String(target);
          if (window.AKN_MOTION && window.AKN_MOTION.reduced()) {
            arc.classList.remove("is-tweening");
            pFill.classList.remove("is-tweening");
            paint(target);
            return;
          }
          var from = displayed;
          if (Math.abs(target - from) < 0.1) { paint(target); return; }
          var start = performance.now();
          arc.classList.add("is-tweening");
          pFill.classList.add("is-tweening");
          function step(now) {
            var t = Math.min(1, (now - start) / dur);
            var eased = 1 - Math.pow(1 - t, 3);
            paint(from + (target - from) * eased);
            if (t < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              rafId = 0;
              arc.classList.remove("is-tweening");
              pFill.classList.remove("is-tweening");
            }
          }
          rafId = requestAnimationFrame(step);
        }

        sl.addEventListener("input", function () { tweenTo(Number(sl.value), 160); });
        ctx.mount.querySelectorAll("[data-gpreset]").forEach(function (btn) {
          btn.addEventListener("click", function () { tweenTo(Number(btn.getAttribute("data-gpreset")), 380); });
        });
        ctx.onCleanup(function () { cancelAnimationFrame(rafId); });
      },
    },

    /* 23. Input & OTP */
    {
      id: "input",
      title: "Input & OTP",
      category: "Forms",
      usedOn: ["id.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Text inputs with prefix/suffix affixes, live clearable search, password toggle, textarea counter, and 6-digit auto-advancing OTP.",
      preview: '<div style="width:170px;display:flex;flex-direction:column;gap:6px"><div class="input" style="height:26px;font-size:10px;display:flex;align-items:center;color:var(--muted)">you@akn.me.uk</div><div class="otp-row" style="gap:4px"><span class="otp-digit" style="width:20px;height:24px;font-size:10px;line-height:22px">4</span><span class="otp-digit" style="width:20px;height:24px;font-size:10px;line-height:22px">8</span><span class="otp-digit" style="width:20px;height:24px;font-size:10px;line-height:22px">1</span></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Input & OTP", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Inputs, affixes, password & search",
            stageClass: "demo-stage--col",
            body:
              '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px">' +
              '<div class="field"><label class="field-label">Email</label><input class="input" type="email" placeholder="you@akn.me.uk"/></div>' +
              '<div class="field"><label class="field-label">Subdomain</label><div class="input-group"><span class="input-affix">https://</span><input class="input" type="text" value="design"/><span class="input-affix input-affix--end">.akn.me.uk</span></div></div>' +
              '<div class="field"><label class="field-label">Password</label><div class="input-group"><input class="input" id="pw-inp" type="password" value="signal-orange-2026"/><button type="button" class="input-affix input-affix--end" id="pw-tog" style="cursor:pointer;border:0;border-left:1px solid var(--border)">Show</button></div></div>' +
              '<div class="field"><label class="field-label">Search</label><div class="input-group"><input class="input" id="srch-inp" type="text" placeholder="Filter records…"/><button type="button" class="input-affix input-affix--end" id="srch-clr" style="cursor:pointer;border:0;border-left:1px solid var(--border)">Clear</button></div></div>' +
              '<div class="field"><label class="field-label">Error state</label><input class="input is-error" type="text" value="invalid-slug"/><span class="field-error">Use lowercase letters and hyphens only.</span></div>' +
              '<div class="field"><label class="field-label">Verified state</label><input class="input is-ok" type="text" value="akn.org.uk"/></div>' +
              "</div>",
            code: '<div class="input-group">\n  <span class="input-affix">https://</span>\n  <input class="input" type="text" value="design" />\n  <span class="input-affix input-affix--end">.akn.me.uk</span>\n</div>',
          }) +
          ctx.demoCard({
            title: "6-digit auto-advancing OTP",
            body: '<div style="display:flex;flex-direction:column;gap:10px"><div class="otp-row" id="otp-row">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<input class="otp-digit" inputmode="numeric" maxlength="1" aria-label="Digit ' + (i + 1) + '"/>'; }).join("") + '</div><span class="mono-dim tnum" id="otp-out">Entered: ------</span></div>',
            code: '<div class="otp-row"><input class="otp-digit" inputmode="numeric" maxlength="1"/>...</div>',
          }) +
          ctx.demoCard({
            title: "Textarea with live counter",
            stageClass: "demo-stage--col",
            body: '<div class="field" style="max-width:460px"><div style="display:flex;justify-content:space-between"><label class="field-label" for="ta-demo">Note</label><span class="mono-dim tnum" id="ta-count">0 / 160</span></div><textarea class="textarea" id="ta-demo" maxlength="160" placeholder="Write a concise release note…"></textarea></div>',
            code: '<textarea class="textarea" maxlength="160"></textarea>',
          });
        var pw = ctx.mount.querySelector("#pw-inp"), pwt = ctx.mount.querySelector("#pw-tog");
        pwt.addEventListener("click", function () { var show = pw.type === "password"; pw.type = show ? "text" : "password"; pwt.textContent = show ? "Hide" : "Show"; });
        ctx.mount.querySelector("#srch-clr").addEventListener("click", function () { ctx.mount.querySelector("#srch-inp").value = ""; });
        var digits = Array.prototype.slice.call(ctx.mount.querySelectorAll("#otp-row .otp-digit"));
        function updateOtp() { ctx.mount.querySelector("#otp-out").textContent = "Entered: " + digits.map(function (d) { return d.value || "-"; }).join(""); }
        digits.forEach(function (d, idx) {
          d.addEventListener("input", function () {
            d.value = d.value.replace(/\D/g, "").slice(0, 1);
            if (d.value && idx < digits.length - 1) digits[idx + 1].focus();
            updateOtp();
          });
          d.addEventListener("keydown", function (e) {
            if (e.key === "Backspace" && !d.value && idx > 0) digits[idx - 1].focus();
          });
        });
        var ta = ctx.mount.querySelector("#ta-demo");
        ta.addEventListener("input", function () { ctx.mount.querySelector("#ta-count").textContent = ta.value.length + " / 160"; });
      },
    },

    /* 24. Keyboard Input */
    {
      id: "kbd",
      title: "Keyboard Input (kbd)",
      category: "Display",
      usedOn: ["akn.me.uk", "startpage.akn.me.uk"],
      summary: "Inline shortcut badges plus the machined Apple-depth recessed Command keycap.",
      preview: '<div style="display:flex;align-items:center;gap:6px"><kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd><div class="embedded-socket" style="width:36px;height:36px;border-radius:10px;margin-left:8px"><span class="embedded-cmd" style="width:28px;height:28px;border-radius:7px;font-size:12px">⌘</span></div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Keyboard Input (kbd)", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Inline shortcut combos",
            body:
              '<span style="display:inline-flex;align-items:center;gap:4px"><kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd><span class="mono-dim" style="margin-left:4px">Command palette</span></span>' +
              '<span style="display:inline-flex;align-items:center;gap:4px"><kbd class="kbd">Alt</kbd><kbd class="kbd">G</kbd><span class="mono-dim" style="margin-left:4px">Blueprint grid</span></span>' +
              '<span style="display:inline-flex;align-items:center;gap:4px"><kbd class="kbd">Esc</kbd><span class="mono-dim" style="margin-left:4px">Close overlay</span></span>' +
              '<span style="display:inline-flex;align-items:center;gap:4px"><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd><kbd class="kbd">↵</kbd><span class="mono-dim" style="margin-left:4px">Select</span></span>',
            code: '<kbd class="kbd">⌘</kbd> <kbd class="kbd">K</kbd>',
          }) +
          ctx.demoCard({
            title: "Machined recessed ⌘ keycap",
            body: '<div class="embedded-socket"><button type="button" class="embedded-cmd" id="kbd-cap" aria-label="Press keycap">' + CMD_ICON + '</button></div><span class="mono-dim" id="kbd-fb">Click to feel physical key travel</span>',
            code: '<div class="embedded-socket"><button class="embedded-cmd">⌘</button></div>',
          });
        var c = 0;
        ctx.mount.querySelector("#kbd-cap").addEventListener("click", function () { c++; ctx.mount.querySelector("#kbd-fb").textContent = "Actuated " + c + "×"; });
      },
    },

    /* 25. Link & NavLink */
    {
      id: "link",
      title: "Link & NavLink",
      category: "Navigation",
      usedOn: ["akn.me.uk", "akn.org.uk"],
      summary: "Hairline-underlined editorial links, external links, back links, and static-flex chevron NavLinks.",
      preview: '<div style="display:flex;gap:14px;font-size:12px;align-items:center"><span class="link-editorial">Editorial</span><span class="demo-navlink"><span class="demo-nav-inner"><span>Work</span>' + ic("chevron-right", 11) + "</span></span></div>",
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Navigation", "Link & NavLink", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Link variants & chevron-reveal NavLink",
            desc: "Editorial underline links, external indicators, and smooth chevron-reveal navigation links.",
            body:
              '<a class="link-editorial" href="#/components/link">Editorial underline</a>' +
              '<a class="link-editorial" href="https://akn.me.uk" target="_blank" rel="noopener noreferrer">akn.me.uk ' + ic("arrow-up-right", 12) + "</a>" +
              '<a class="demo-navlink" href="#/introduction" style="font-size:0.86rem;color:var(--muted);display:inline-flex;align-items:center;gap:5px">' + ic("arrow-left", 13) + " Ahnaf Kabir</a>" +
              '<a class="demo-navlink" href="#/components/link"><span class="demo-nav-inner"><span>Work</span>' + CHEV_RIGHT + "</span></a>" +
              '<a class="demo-navlink" href="#/components/link"><span class="demo-nav-inner"><span>Letters</span>' + CHEV_RIGHT + "</span></a>" +
              '<a class="demo-navlink" href="#/components/link"><span class="demo-nav-inner"><span>Photographs</span>' + CHEV_RIGHT + "</span></a>",
            code: '<a class="demo-navlink" href="/letters">\n  <span class="demo-nav-inner"><span>Letters</span><svg class="demo-chev">...</svg></span>\n</a>',
          });
      },
    },

    /* 26. Loading & Skeleton */
    {
      id: "loading",
      title: "Loading & Skeleton",
      category: "Feedback",
      usedOn: ["akn.me.uk", "startpage.akn.me.uk"],
      summary: "Minimal spinners, 3-dot pulse indicators, and aspect-locked skeletons to hold CLS at 0.",
      preview: '<div style="display:flex;align-items:center;gap:14px"><span class="spinner"></span><span class="loading-dots"><span></span><span></span><span></span></span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Feedback", "Loading & Skeleton", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Spinners & loading dots",
            body: '<span class="spinner spinner--sm"></span><span class="spinner"></span><span class="spinner spinner--lg" style="color:var(--accent)"></span><span class="loading-dots" style="color:var(--muted)"><span></span><span></span><span></span></span><button type="button" class="btn btn--secondary btn--sm" disabled><span class="spinner spinner--sm"></span>Saving…</button>',
            code: '<span class="spinner"></span>\n<span class="loading-dots"><span></span><span></span><span></span></span>',
          }) +
          ctx.demoCard({
            title: "Editorial skeleton card (zero-CLS slot)",
            body: '<div style="width:100%;max-width:360px;display:flex;flex-direction:column;gap:10px"><div class="skeleton" style="width:100%;aspect-ratio:16/9"></div><div class="skeleton" style="height:18px;width:68%"></div><div class="skeleton" style="height:12px;width:92%"></div><div class="skeleton" style="height:12px;width:54%"></div></div>',
            code: '<div class="skeleton" style="width:100%;aspect-ratio:16/9"></div>',
          });
      },
    },

    /* 27. Pagination */
    {
      id: "pagination",
      title: "Pagination",
      category: "Navigation",
      usedOn: ["akn.me.uk", "iris.akn.me.uk"],
      summary: "Numbered page bar with tabular numerals and crisp active ink inversion.",
      preview: '<div class="pagination"><span class="page-btn" style="min-width:22px;height:22px;font-size:10px">1</span><span class="page-btn is-active" style="min-width:22px;height:22px;font-size:10px">2</span><span class="page-btn" style="min-width:22px;height:22px;font-size:10px">3</span></div>',
      render: function (ctx) {
        var page = 2, total = 6, perPage = 10;
        var nums = "";
        for (var i = 1; i <= total; i++) {
          nums += '<button type="button" class="page-btn' + (i === page ? " is-active" : "") + '" data-p="' + i + '" aria-current="' + (i === page ? "page" : "false") + '">' + i + "</button>";
        }
        ctx.mount.innerHTML =
          ctx.header("Components · Navigation", "Pagination", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Interactive pagination",
            desc: "Sliding active page indicator with direction-aware page panel transitions.",
            stageClass: "demo-stage--col",
            body:
              '<div class="pg-wrap">' +
              '<button type="button" class="page-btn" id="pg-prev" aria-label="Previous page">' + ic("chevron-left", 14) + "</button>" +
              '<div class="pagination" id="pg-bar">' + nums + "</div>" +
              '<button type="button" class="page-btn" id="pg-next" aria-label="Next page">' + ic("chevron-right", 14) + "</button>" +
              "</div>" +
              '<div class="pg-panel" id="pg-panel">' +
              '<div class="pg-panel-head"><strong id="pg-title"></strong><span class="mono-dim tnum" id="pg-info"></span></div>' +
              '<p class="muted" style="margin:0;font-size:0.78rem" id="pg-range"></p>' +
              "</div>",
            code: '<div class="pagination"><button class="page-btn" aria-label="Previous"><!-- chevron-left --></button><button class="page-btn is-active">2</button><button class="page-btn" aria-label="Next"><!-- chevron-right --></button></div>',
          });

        var bar = ctx.mount.querySelector("#pg-bar");
        var prevBtn = ctx.mount.querySelector("#pg-prev");
        var nextBtn = ctx.mount.querySelector("#pg-next");
        var panel = ctx.mount.querySelector("#pg-panel");
        var titleEl = ctx.mount.querySelector("#pg-title");
        var infoEl = ctx.mount.querySelector("#pg-info");
        var rangeEl = ctx.mount.querySelector("#pg-range");
        var pageNotes = [
          "Opening essays & design notes",
          "Surface registers & typography plates",
          "Grid specs & spacing ratios",
          "Vector marks & icon stroke guides",
          "Interactive control specimens",
          "Archive & changelog snapshots",
        ];

        function paintInfo() {
          var start = (page - 1) * perPage + 1;
          var end = page * perPage;
          titleEl.textContent = pageNotes[page - 1] || "Archive page";
          infoEl.textContent = "Page " + page + " of " + total;
          rangeEl.textContent = "Showing items " + start + "–" + end + " of " + (total * perPage);
          prevBtn.disabled = page === 1;
          nextBtn.disabled = page === total;
          bar.querySelectorAll("[data-p]").forEach(function (b) {
            var active = Number(b.getAttribute("data-p")) === page;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-current", active ? "page" : "false");
          });
        }

        function goTo(nextPage) {
          if (nextPage < 1 || nextPage > total || nextPage === page) return;
          var dir = nextPage > page ? 1 : -1;
          page = nextPage;
          if (window.AKN_MOTION && typeof window.AKN_MOTION.slidePanel === "function") {
            window.AKN_MOTION.slidePanel(panel, dir, paintInfo);
          } else {
            paintInfo();
          }
          if (typeof bar.__aknSyncTabs === "function") bar.__aknSyncTabs(true);
        }

        paintInfo();
        if (window.AKN_MOTION && typeof window.AKN_MOTION.bindSlidingTabs === "function") {
          window.AKN_MOTION.bindSlidingTabs(bar, {
            buttonSelector: "[data-p]",
            ctx: ctx,
            onChange: function (btn, idx, dir) {
              var nextPage = Number(btn.getAttribute("data-p"));
              if (nextPage === page) return;
              page = nextPage;
              window.AKN_MOTION.slidePanel(panel, dir, paintInfo);
            },
          });
        } else {
          bar.querySelectorAll("[data-p]").forEach(function (b) {
            b.addEventListener("click", function () { goTo(Number(b.getAttribute("data-p"))); });
          });
        }
        prevBtn.addEventListener("click", function () { goTo(page - 1); });
        nextBtn.addEventListener("click", function () { goTo(page + 1); });
      },
    },

    /* 28. Popover */
    {
      id: "popover",
      title: "Popover",
      category: "Overlays",
      usedOn: ["akn.me.uk"],
      summary: "Floating click-toggle detail panels, including the quiet London location clock popover with zero easter-egg hint.",
      preview: '<div style="padding:7px 10px;border:1px solid var(--border);border-radius:7px;background:var(--backing);box-shadow:var(--shadow-sm);font-size:10px"><strong>London, UK</strong><div class="mono-dim" style="font-size:9px">GMT · UTC+0</div></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Overlays", "Popover", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Location popover",
            desc: "Compact floating details anchored to a control, kept focused on one piece of information.",
            body:
              '<div style="padding-top:116px"><div class="popover-wrap">' +
              '<button type="button" class="btn btn--secondary btn--sm mono tnum" id="pop-trig">London · 16:04</button>' +
              '<div class="popover-panel" id="pop-panel" hidden>' +
              '<div style="font-size:0.86rem;font-weight:600;margin-bottom:4px">East London, UK</div>' +
              '<div class="mono-dim tnum">51.5285° N · 0.0252° W</div>' +
              '<div class="mono-dim" style="margin-top:6px">Europe/London · GMT</div>' +
              "</div></div></div>",
            code: '<div class="popover-wrap">\n  <button class="btn btn--secondary btn--sm mono">London · 16:04</button>\n  <div class="popover-panel">...</div>\n</div>',
          });
        var trig = ctx.mount.querySelector("#pop-trig");
        var pan = ctx.mount.querySelector("#pop-panel");
        trig.addEventListener("click", function (e) { e.stopPropagation(); pan.hidden = !pan.hidden; });
        var closePop = function () { pan.hidden = true; };
        document.addEventListener("click", closePop);
        ctx.onCleanup(function () { document.removeEventListener("click", closePop); });
      },
    },

    /* 29. Radio Group */
    {
      id: "radio",
      title: "Radio Group",
      category: "Forms",
      usedOn: ["startpage.akn.me.uk"],
      summary: "Single-choice radio stacks and segmented pill groups with keyboard support.",
      preview: '<div style="display:flex;flex-direction:column;gap:5px;font-size:11px"><label class="radio-label"><input type="radio" class="radio-input" checked disabled/>Personal</label><label class="radio-label"><input type="radio" class="radio-input" disabled/>Business</label></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Radio Group", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Standard radio stack",
            body:
              '<fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:9px">' +
              '<label class="radio-label"><input type="radio" class="radio-input" name="reg-r" value="personal-light" checked/>Personal Light (<code>#FAFAF7</code>)</label>' +
              '<label class="radio-label"><input type="radio" class="radio-input" name="reg-r" value="personal-dark"/>Personal Dark (<code>#0E0E0D</code>)</label>' +
              '<label class="radio-label"><input type="radio" class="radio-input" name="reg-r" value="business"/>Business (<code>#0A0A09</code>)</label>' +
              "</fieldset>",
            code: '<label class="radio-label"><input type="radio" class="radio-input" name="reg" checked/>Personal Light</label>',
          });
      },
    },

    /* 30. Select & Combobox */
    {
      id: "select",
      title: "Select & Combobox",
      category: "Forms",
      usedOn: ["startpage.akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Styled native select control paired with a searchable client-side combobox.",
      preview: '<select class="select" style="width:150px;height:28px;font-size:10px" disabled><option>akn.me.uk</option></select>',
      render: function (ctx) {
        var opts = ["akn.me.uk", "akn.org.uk", "id.akn.me.uk", "startpage.akn.me.uk", "iris.akn.me.uk", "design.playground.akn.me.uk"];
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Select & Combobox", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Native select & searchable combobox",
            body:
              '<div style="display:flex;flex-wrap:wrap;gap:24px;width:100%;padding-bottom:130px">' +
              '<div class="field" style="max-width:240px"><label class="field-label" for="sel-nat">Surface</label><select class="select" id="sel-nat">' + opts.map(function (o) { return "<option>" + o + "</option>"; }).join("") + "</select></div>" +
              '<div class="field" style="max-width:280px"><label class="field-label" for="cb-inp">Searchable Combobox</label><div class="combo"><input class="input" id="cb-inp" placeholder="Pick a surface…" autocomplete="off"/><div class="combo-list" id="cb-list" hidden></div></div></div>' +
              "</div>",
            code: '<select class="select"><option>akn.me.uk</option><option>akn.org.uk</option></select>',
          });
        var inp = ctx.mount.querySelector("#cb-inp"), list = ctx.mount.querySelector("#cb-list");
        function fill(q) {
          var t = (q || "").toLowerCase();
          var f = opts.filter(function (o) { return o.indexOf(t) !== -1; });
          list.innerHTML = f.length ? f.map(function (o) { return '<button type="button" class="menu-item" data-cv="' + o + '">' + o + "</button>"; }).join("") : '<div class="mono-dim" style="padding:8px">No matches</div>';
          list.querySelectorAll("[data-cv]").forEach(function (b) {
            b.addEventListener("click", function () { inp.value = b.getAttribute("data-cv"); list.hidden = true; ctx.showToast("Picked " + inp.value); });
          });
        }
        inp.addEventListener("focus", function () { fill(inp.value); list.hidden = false; });
        inp.addEventListener("input", function () { fill(inp.value); list.hidden = false; });
        var closeCb = function (e) { if (!inp.parentNode.contains(e.target)) list.hidden = true; };
        document.addEventListener("click", closeCb);
        ctx.onCleanup(function () { document.removeEventListener("click", closeCb); });
      },
    },

    /* 31. Separator */
    {
      id: "separator",
      title: "Separator",
      category: "Layout",
      usedOn: ["akn.me.uk", "akn.org.uk", "startpage.akn.me.uk"],
      summary: "1px hairline dividers, centred label rules, inline vertical dividers, and 1.5px e-ink print rules.",
      preview: '<div style="width:160px;display:flex;flex-direction:column;gap:8px"><hr class="sep"/><div class="sep-label" style="font-size:8px">OR</div><hr class="sep sep--eink"/></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Layout", "Separator", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Hairline, labelled, vertical & e-ink rules",
            stageClass: "demo-stage--col",
            body:
              '<hr class="sep"/>' +
              '<div class="sep-label">Section break</div>' +
              '<div style="display:flex;align-items:center;gap:12px;font-size:0.84rem"><span>Work</span><span class="sep--vertical"></span><span>Letters</span><span class="sep--vertical"></span><span>Photographs</span></div>' +
              '<hr class="sep sep--eink"/>',
            code: '<hr class="sep" />\n<div class="sep-label">OR</div>\n<hr class="sep sep--eink" />',
          });
      },
    },

    /* 32. Slider */
    {
      id: "slider",
      title: "Slider",
      category: "Forms",
      usedOn: ["design.playground.akn.me.uk"],
      summary: "Range sliders with signal-orange bordered thumbs and tabular monospace value readouts.",
      preview: '<input type="range" class="slider" value="62" style="width:150px" disabled/>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Slider", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Continuous, stepped & disabled sliders",
            stageClass: "demo-stage--col",
            body:
              '<div class="field" style="max-width:340px"><div style="display:flex;justify-content:space-between;font-size:0.82rem"><span>Pixel size</span><span class="badge badge--mono tnum" id="sl-v1">7px</span></div><input type="range" class="slider" id="sl-1" min="4" max="16" value="7"/></div>' +
              '<div class="field" style="max-width:340px"><div style="display:flex;justify-content:space-between;font-size:0.82rem"><span>Stepped (25%)</span><span class="badge badge--mono tnum" id="sl-v2">50%</span></div><input type="range" class="slider" id="sl-2" min="0" max="100" step="25" value="50"/></div>' +
              '<div class="field" style="max-width:340px"><span class="field-label muted">Disabled</span><input type="range" class="slider" value="30" disabled/></div>',
            code: '<input type="range" class="slider" min="0" max="100" value="50" />',
          });
        ctx.mount.querySelector("#sl-1").addEventListener("input", function (e) { ctx.mount.querySelector("#sl-v1").textContent = e.target.value + "px"; });
        ctx.mount.querySelector("#sl-2").addEventListener("input", function (e) { ctx.mount.querySelector("#sl-v2").textContent = e.target.value + "%"; });
      },
    },

    /* 33. Status Dot */
    {
      id: "status-dot",
      title: "Status Dot",
      category: "Feedback",
      usedOn: ["startpage.akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Crisp 8px availability markers with optional live pulse rings for operational views.",
      preview: '<div style="display:flex;gap:12px"><span class="dot dot--ok dot--pulse"></span><span class="dot dot--accent"></span><span class="dot dot--warn"></span><span class="dot dot--danger"></span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Feedback", "Status Dot", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Semantic statuses",
            body:
              '<span class="status-row"><span class="dot dot--ok dot--pulse"></span>Live</span>' +
              '<span class="status-row"><span class="dot dot--ok"></span>Ready</span>' +
              '<span class="status-row"><span class="dot dot--accent dot--pulse"></span>Deploying</span>' +
              '<span class="status-row"><span class="dot dot--warn"></span>Degraded</span>' +
              '<span class="status-row"><span class="dot dot--danger"></span>Offline</span>' +
              '<span class="status-row"><span class="dot"></span>Idle</span>',
            code: '<span class="status-row"><span class="dot dot--ok dot--pulse"></span>Live</span>',
          });
      },
    },

    /* 34. Switch */
    {
      id: "switch",
      title: "Switch",
      category: "Forms",
      usedOn: ["startpage.akn.me.uk", "id.akn.me.uk"],
      summary: "Accessible toggle switches with aria-checked state and crisp springless thumb glide.",
      preview: '<button type="button" class="switch" role="switch" aria-checked="true" tabindex="-1"><span class="switch-thumb"></span></button>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Forms", "Switch", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Interactive toggles",
            stageClass: "demo-stage--col",
            body:
              '<div style="display:flex;align-items:center;justify-content:space-between;max-width:420px"><div><div style="font-size:0.86rem;font-weight:500">Reduced motion</div><div class="mono-dim">Disable non-essential transitions</div></div><button type="button" class="switch" role="switch" aria-checked="false" data-sw><span class="switch-thumb"></span></button></div>' +
              '<hr class="sep"/>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;max-width:420px"><div><div style="font-size:0.86rem;font-weight:500">Automatic dark mode</div><div class="mono-dim">Follow your system appearance preference</div></div><button type="button" class="switch switch--sm" role="switch" aria-checked="true" data-sw><span class="switch-thumb"></span></button></div>' +
              '<hr class="sep"/>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;max-width:420px;opacity:0.5"><div><div style="font-size:0.86rem;font-weight:500">Email summaries</div><div class="mono-dim">Managed by workspace policy</div></div><button type="button" class="switch" role="switch" aria-checked="false" disabled><span class="switch-thumb"></span></button></div>',
            code: '<button type="button" class="switch" role="switch" aria-checked="true"><span class="switch-thumb"></span></button>',
          });
        ctx.mount.querySelectorAll("[data-sw]").forEach(function (sw) {
          sw.addEventListener("click", function () {
            var next = sw.getAttribute("aria-checked") !== "true";
            sw.setAttribute("aria-checked", String(next));
          });
        });
      },
    },

    /* 35. Table */
    {
      id: "table",
      title: "Table",
      category: "Display",
      usedOn: ["design.playground.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Client-sortable hairline data table with tabular numerals, status dots, and mobile horizontal scroll wrapper.",
      preview: '<div class="table-wrap" style="width:178px;border-radius:6px"><table class="spec-table" style="min-width:0;font-size:9px"><tr><th style="padding:4px 6px">Site</th><th style="padding:4px 6px">CLS</th></tr><tr><td style="padding:4px 6px">me.uk</td><td style="padding:4px 6px" class="tnum">0.00</td></tr></table></div>',
      render: function (ctx) {
        var rows = [
          { site: "akn.me.uk", register: "Personal", status: "ok", cls: 0.0, latency: 84 },
          { site: "akn.org.uk", register: "Business", status: "ok", cls: 0.0, latency: 92 },
          { site: "id.akn.me.uk", register: "Identity", status: "ok", cls: 0.0, latency: 71 },
          { site: "startpage.akn.me.uk", register: "Deck", status: "accent", cls: 0.01, latency: 118 },
          { site: "iris.akn.me.uk", register: "Gallery", status: "ok", cls: 0.0, latency: 134 },
        ];
        var sortKey = "site", dir = 1;
        ctx.mount.innerHTML =
          ctx.header("Components · Display", "Table", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Sortable metrics table",
            desc: "Click column headers to sort ascending or descending.",
            stageClass: "demo-stage--flush",
            body: '<div class="table-wrap" style="border:0;border-radius:0"><table class="spec-table" id="tbl-demo"><thead><tr><th><button type="button" class="sort-btn" data-sk="site">Surface ' + ic("chevrons-up-down", 12, "sort-ico") + '</button></th><th>Register</th><th>Status</th><th><button type="button" class="sort-btn" data-sk="cls">CLS ' + ic("chevrons-up-down", 12, "sort-ico") + '</button></th><th><button type="button" class="sort-btn" data-sk="latency">TTFB (ms) ' + ic("chevrons-up-down", 12, "sort-ico") + "</button></th></tr></thead><tbody></tbody></table></div>",
            code: '<div class="table-wrap"><table class="spec-table">...</table></div>',
          });
        function draw() {
          var sorted = rows.slice().sort(function (a, b) {
            if (a[sortKey] < b[sortKey]) return -1 * dir;
            if (a[sortKey] > b[sortKey]) return 1 * dir;
            return 0;
          });
          var tbody = ctx.mount.querySelector("#tbl-demo tbody");
          if (!tbody.children.length) {
            tbody.innerHTML = sorted.map(function (r) {
              return '<tr data-row-key="' + r.site + '"><td><strong>' + r.site + "</strong></td><td>" + r.register + '</td><td><span class="status-row"><span class="dot dot--' + r.status + '"></span>' + (r.status === "ok" ? "Live" : "Sync") + '</span></td><td class="mono tnum">' + r.cls.toFixed(2) + '</td><td class="mono tnum">' + r.latency + " ms</td></tr>";
            }).join("");
            return;
          }
          var reorder = function () {
            sorted.forEach(function (r) {
              var tr = tbody.querySelector('tr[data-row-key="' + r.site + '"]');
              if (tr) tbody.appendChild(tr);
            });
          };
          if (window.AKN_MOTION) {
            window.AKN_MOTION.flipChildren(tbody, "tr", reorder, { keyAttr: "data-row-key" });
          } else {
            reorder();
          }
        }
        draw();
        ctx.mount.querySelectorAll("[data-sk]").forEach(function (b) {
          b.addEventListener("click", function () {
            var k = b.getAttribute("data-sk");
            if (sortKey === k) dir *= -1; else { sortKey = k; dir = 1; }
            draw();
          });
        });
      },
    },

    /* 36. Tabs */
    {
      id: "tabs",
      title: "Tabs",
      category: "Navigation",
      usedOn: ["design.playground.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Hairline underline tabs and segmented pill tabs that switch live content panels.",
      preview: '<div class="tabs-pill" style="padding:2px"><span class="tab-pill-btn is-active" style="padding:3px 7px;font-size:9px">Overview</span><span class="tab-pill-btn" style="padding:3px 7px;font-size:9px">Tokens</span></div>',
      render: function (ctx) {
        var content = {
          overview: "Personal register uses warm stone grounds (#FAFAF7 / #0E0E0D) paired with Newsreader and IBM Plex Sans.",
          tokens: "CSS custom properties switch cleanly under html[data-register] with zero JS style recalculations.",
          usage: "Reserve hairline tabs for page-level sections and pill tabs for compact view toggles.",
        };
        ctx.mount.innerHTML =
          ctx.header("Components · Navigation", "Tabs", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Hairline underline tabs",
            stageClass: "demo-stage--col",
            body:
              '<div class="tabs-line" role="tablist" id="tabs-line">' +
              '<button type="button" class="tab-line-btn is-active" role="tab" aria-selected="true" data-tab="overview">Overview</button>' +
              '<button type="button" class="tab-line-btn" role="tab" aria-selected="false" data-tab="tokens">Tokens</button>' +
              '<button type="button" class="tab-line-btn" role="tab" aria-selected="false" data-tab="usage">Usage</button>' +
              "</div>" +
              '<div class="slide-viewport"><p class="doc-p" role="tabpanel" id="tabs-line-panel" style="margin:4px 0 0">' + content.overview + "</p></div>",
            code: '<div class="tabs-line" role="tablist">\n  <button class="tab-line-btn is-active" role="tab" aria-selected="true">Overview</button>\n  <button class="tab-line-btn" role="tab" aria-selected="false">Tokens</button>\n</div>',
          }) +
          ctx.demoCard({
            title: "Segmented pill tabs",
            body:
              '<div class="tabs-pill" role="tablist" id="tabs-pill">' +
              '<button type="button" class="tab-pill-btn is-active" role="tab" aria-selected="true" data-pt="Personal Light">Personal Light</button>' +
              '<button type="button" class="tab-pill-btn" role="tab" aria-selected="false" data-pt="Personal Dark">Personal Dark</button>' +
              '<button type="button" class="tab-pill-btn" role="tab" aria-selected="false" data-pt="Business">Business</button>' +
              "</div>" +
              '<div class="slide-viewport" style="width:auto"><span class="mono-dim" id="tabs-pill-out" style="display:inline-block">Active: Personal Light</span></div>',
            code: '<div class="tabs-pill"><button class="tab-pill-btn is-active">Light</button><button class="tab-pill-btn">Dark</button></div>',
          });
        var linePanel = ctx.mount.querySelector("#tabs-line-panel");
        var pillOut = ctx.mount.querySelector("#tabs-pill-out");
        if (window.AKN_MOTION) {
          window.AKN_MOTION.bindSlidingTabs(ctx.mount.querySelector("#tabs-line"), {
            ctx: ctx,
            onChange: function (b, _idx, dir) {
              window.AKN_MOTION.slidePanel(linePanel, dir, function () {
                linePanel.textContent = content[b.getAttribute("data-tab")];
              });
            },
          });
          window.AKN_MOTION.bindSlidingTabs(ctx.mount.querySelector("#tabs-pill"), {
            ctx: ctx,
            onChange: function (b, _idx, dir) {
              window.AKN_MOTION.slidePanel(pillOut, dir, function () {
                pillOut.textContent = "Active: " + b.getAttribute("data-pt");
              });
            },
          });
        }
      },
    },

    /* 37. Toast */
    {
      id: "toast",
      title: "Toast",
      category: "Feedback",
      usedOn: ["design.playground.akn.me.uk", "startpage.akn.me.uk"],
      summary: "Stacked non-blocking notifications anchored bottom-right with semantic tones and inline undo action.",
      preview: '<div class="toast-item" style="width:155px;padding:6px 9px;font-size:9px;box-shadow:none"><span>Copied #EA580C</span></div>',
      render: function (ctx) {
        var archiveItems = [
          { id: "n1", title: "February studio notes" },
          { id: "n2", title: "Typography specimen v2" },
          { id: "n3", title: "Domain renewal memo" },
          { id: "n4", title: "Draft letter: quiet tooling" },
        ];
        ctx.mount.innerHTML =
          ctx.header("Components · Feedback", "Toast", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "Trigger live stacked toasts",
            desc: "Every toast includes a shrinking countdown hairline bar that pauses on hover or keyboard focus.",
            body:
              '<button type="button" class="btn btn--secondary btn--sm" data-t="default">Default</button>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-t="ok">Success</button>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-t="warn">Warning</button>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-t="danger">Danger</button>' +
              '<button type="button" class="btn btn--accent btn--sm" data-t="undo">With Undo</button>',
            code: 'ctx.showToast("Saved draft", "ok");\nctx.showToast("Archived note", "", { label: "Undo", onClick: restore });',
          }) +
          ctx.demoCard({
            title: "Archive with undo",
            desc: "Rows collapse smoothly via CSS grid-template-rows. Hover the toast to pause the countdown before clicking Undo.",
            stageClass: "demo-stage--col",
            body:
              '<div class="mi-undo-list" id="toast-undo-list">' +
              archiveItems.map(function (it) {
                return (
                  '<div class="mi-undo-item" data-tu-item="' + it.id + '"><div class="mi-undo-inner"><div class="mi-undo-row">' +
                  '<span>' + it.title + '</span>' +
                  '<button type="button" class="btn btn--xs btn--ghost" data-tu-archive="' + it.id + '">Archive</button>' +
                  "</div></div></div>"
                );
              }).join("") +
              "</div>" +
              '<div class="mi-undo-empty" id="toast-undo-empty" hidden><span>All notes archived</span><button type="button" class="btn btn--xs btn--secondary" id="toast-undo-reset">Reset list</button></div>',
            code: 'row.classList.add("is-collapsed");\nctx.showToast("Archived " + title, "", { label: "Undo", onClick: function () { row.classList.remove("is-collapsed"); } });',
          });

        ctx.mount.querySelectorAll("[data-t]").forEach(function (b) {
          b.addEventListener("click", function () {
            var k = b.getAttribute("data-t");
            if (k === "default") ctx.showToast("Copied #EA580C to clipboard");
            else if (k === "ok") ctx.showToast("Production deploy verified", "ok");
            else if (k === "warn") ctx.showToast("Rate limit at 80% capacity", "warn");
            else if (k === "danger") ctx.showToast("Could not reach upstream API", "danger");
            else ctx.showToast("Archived letter draft", "", { label: "Undo", onClick: function () { ctx.showToast("Draft restored", "ok"); } });
          });
        });

        var emptyState = ctx.mount.querySelector("#toast-undo-empty");
        var allRows = Array.prototype.slice.call(ctx.mount.querySelectorAll("[data-tu-item]"));
        function syncEmpty() {
          var remaining = allRows.filter(function (el) { return !el.classList.contains("is-collapsed"); }).length;
          emptyState.hidden = remaining > 0;
        }
        ctx.mount.querySelectorAll("[data-tu-archive]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var id = btn.getAttribute("data-tu-archive");
            var row = ctx.mount.querySelector('[data-tu-item="' + id + '"]');
            var item = archiveItems.find(function (x) { return x.id === id; });
            if (!row || !item || row.classList.contains("is-collapsed")) return;
            row.classList.add("is-collapsed");
            syncEmpty();
            ctx.showToast("Archived \u201C" + item.title + "\u201D", "", {
              label: "Undo",
              onClick: function () {
                row.classList.remove("is-collapsed");
                syncEmpty();
                ctx.showToast("Restored \u201C" + item.title + "\u201D", "ok");
              },
            });
          });
        });
        ctx.mount.querySelector("#toast-undo-reset").addEventListener("click", function () {
          allRows.forEach(function (el) { el.classList.remove("is-collapsed"); });
          syncEmpty();
        });
      },
    },

    /* 38. Tooltip */
    {
      id: "tooltip",
      title: "Tooltip",
      category: "Overlays",
      usedOn: ["akn.me.uk", "design.playground.akn.me.uk"],
      summary: "Crisp hover/focus labels on icon-only controls with directional placement and optional shortcut keys.",
      preview: '<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span style="padding:3px 7px;border-radius:4px;background:var(--ink);color:var(--bg);font-size:9px">Copy</span><span class="btn btn--xs btn--secondary" style="height:22px;font-size:9px">Hover</span></div>',
      render: function (ctx) {
        ctx.mount.innerHTML =
          ctx.header("Components · Overlays", "Tooltip", this.summary, this.usedOn) +
          ctx.demoCard({
            title: "All 4 directions",
            stageClass: "demo-stage--center",
            body:
              '<div style="padding:26px 0;display:flex;flex-wrap:wrap;gap:14px;justify-content:center">' +
              '<span class="tip-wrap" data-pos="top"><button type="button" class="btn btn--secondary btn--sm">Top</button><span class="tip-box">Search <kbd class="kbd kbd--sm" style="background:rgba(255,255,255,0.16);color:inherit;border-color:rgba(255,255,255,0.28)">⌘K</kbd></span></span>' +
              '<span class="tip-wrap" data-pos="bottom"><button type="button" class="btn btn--secondary btn--sm">Bottom</button><span class="tip-box">Switch register</span></span>' +
              '<span class="tip-wrap" data-pos="left"><button type="button" class="btn btn--secondary btn--sm">Left</button><span class="tip-box">Copy token</span></span>' +
              '<span class="tip-wrap" data-pos="right"><button type="button" class="btn btn--secondary btn--sm">Right</button><span class="tip-box">Open link</span></span>' +
              "</div>",
            code: '<span class="tip-wrap" data-pos="top">\n  <button class="btn btn--secondary btn--sm">Top</button>\n  <span class="tip-box">Search</span>\n</span>',
          });
      },
    },
  ];

  window.AKN_COMPONENTS = COMPONENTS;
})();
