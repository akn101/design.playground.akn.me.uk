/* ══════════════════════════════════════════════════════════════════════════
   AKN Design System — Docs Shell & Interactive Router (v2)
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  var html = document.documentElement;
  var foundations = window.AKN_FOUNDATIONS || [];
  var components = window.AKN_COMPONENTS || [];

  var LEGACY_MAP = {
    overview: "/introduction",
    principles: "/principles",
    voice: "/voice",
    surfaces: "/surfaces",
    palette: "/colors",
    typography: "/typography",
    marks: "/icons",
    motion: "/motion",
    components: "/components",
    ferrofluid: "/ferrofluid",
    rules: "/principles",
    "/rules": "/principles",
  };

  /* Build flat ordered route list for pager & ⌘K */
  var allRoutes = [];
  foundations.forEach(function (f) {
    allRoutes.push({ path: "/" + f.id, group: "Foundations", title: f.title, summary: f.summary, ref: f, kind: "foundation" });
  });
  allRoutes.push({ path: "/components", group: "Components", title: "All Components", summary: "Visual index of all " + components.length + " interactive UI components.", kind: "index" });
  components.forEach(function (c) {
    allRoutes.push({ path: "/components/" + c.id, group: "Components", title: c.title, summary: c.summary, category: c.category, ref: c, kind: "component" });
  });

  var currentCleanups = [];
  var demoCounter = 0;

  /* ── Utilities ── */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    showToast(msg || "Copied to clipboard");
  }

  /* ── Stacked Toast Viewport ── */
  var toastStack = document.getElementById("toast-stack");
  function showToast(msg, tone, action) {
    if (!toastStack) return;
    var reduced = !!(window.AKN_MOTION && window.AKN_MOTION.reduced());
    var duration = action ? 4400 : 2600;
    var remaining = duration;
    var startedAt = 0;
    var dismissTimer = 0;
    var removeTimer = 0;
    var closed = false;
    var paused = false;

    var el = document.createElement("div");
    el.className = "toast-item" + (tone ? " toast-item--" + tone : "");
    el.setAttribute("role", "status");

    var span = document.createElement("span");
    span.className = "toast-msg";
    span.textContent = msg;
    el.appendChild(span);

    if (action && action.label) {
      var ab = document.createElement("button");
      ab.type = "button";
      ab.className = "toast-action";
      ab.textContent = action.label;
      ab.addEventListener("click", function () {
        dismiss(true);
        if (action.onClick) action.onClick();
      });
      el.appendChild(ab);
    }

    var progress = document.createElement("span");
    progress.className = "toast-progress";
    progress.setAttribute("aria-hidden", "true");
    el.appendChild(progress);

    function cleanupToastListeners() {
      clearTimeout(dismissTimer);
      clearTimeout(removeTimer);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", resumeIfIdle);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resumeIfIdle);
    }

    function dismiss(immediate) {
      if (closed) return;
      closed = true;
      cleanupToastListeners();
      if (immediate || reduced) {
        el.remove();
        return;
      }
      el.classList.add("is-leaving");
      removeTimer = setTimeout(function () { el.remove(); }, 180);
    }

    function startCountdown() {
      if (closed) return;
      clearTimeout(dismissTimer);
      paused = false;
      startedAt = Date.now();
      if (!reduced) {
        progress.style.transition = "transform " + remaining + "ms linear";
        progress.style.transform = "scaleX(0)";
      }
      dismissTimer = setTimeout(function () { dismiss(false); }, remaining);
    }

    function pause() {
      if (closed || paused) return;
      paused = true;
      clearTimeout(dismissTimer);
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
      if (!reduced) {
        var current = getComputedStyle(progress).transform;
        progress.style.transition = "none";
        progress.style.transform = current && current !== "none" ? current : "scaleX(" + (remaining / duration).toFixed(4) + ")";
      }
    }

    function resumeIfIdle() {
      if (closed || !paused) return;
      setTimeout(function () {
        if (closed || !paused) return;
        if (el.matches(":hover") || el.contains(document.activeElement)) return;
        startCountdown();
      }, 0);
    }

    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", resumeIfIdle);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resumeIfIdle);
    el.__aknDismiss = function () { dismiss(true); };

    toastStack.appendChild(el);
    while (toastStack.children.length > 4) {
      var oldest = toastStack.firstElementChild;
      if (oldest && typeof oldest.__aknDismiss === "function") oldest.__aknDismiss();
      else if (oldest) oldest.remove();
    }

    if (reduced) {
      progress.style.transform = "scaleX(1)";
      startCountdown();
    } else {
      progress.style.transform = "scaleX(1)";
      progress.getBoundingClientRect();
      startCountdown();
    }
  }

  /* ── Global Modal / Drawer Engine ── */
  var modalRoot = document.getElementById("modal-root");
  var lastFocused = null;
  var activeModalKeyHandler = null;

  function closeModal() {
    if (!modalRoot) return;
    modalRoot.innerHTML = "";
    if (activeModalKeyHandler) {
      document.removeEventListener("keydown", activeModalKeyHandler);
      activeModalKeyHandler = null;
    }
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function openModal(opts) {
    closeModal();
    lastFocused = document.activeElement;
    var wrap = document.createElement("div");
    wrap.className = "modal-overlay";
    var cls = "modal-box" + (opts.size === "lg" ? " modal-box--lg" : "");
    var foot = opts.hideFoot
      ? ""
      : '<div class="modal-foot"><button type="button" class="btn btn--secondary btn--sm" data-m-close>' + (opts.cancelLabel || "Cancel") + "</button>" +
        (opts.primaryLabel ? '<button type="button" class="btn ' + (opts.danger ? "btn--danger" : "btn--primary") + ' btn--sm" data-m-primary>' + opts.primaryLabel + "</button>" : "") +
        "</div>";
    wrap.innerHTML =
      '<div class="' + cls + '" role="dialog" aria-modal="true" aria-label="' + escHtml(opts.title || "Dialog") + '">' +
      '<div class="modal-head"><h2 class="modal-title">' + escHtml(opts.title || "") + '</h2><button type="button" class="icon-btn" data-m-close aria-label="Close">' + window.aknIcon("close", 15) + "</button></div>" +
      '<div class="modal-body">' + (opts.body || "") + "</div>" + foot + "</div>";
    modalRoot.appendChild(wrap);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeModal(); });
    wrap.querySelectorAll("[data-m-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
    var prim = wrap.querySelector("[data-m-primary]");
    if (prim) {
      prim.addEventListener("click", function () {
        closeModal();
        if (opts.onPrimary) opts.onPrimary();
      });
    }
    activeModalKeyHandler = function (e) { if (e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", activeModalKeyHandler);
    var firstBtn = wrap.querySelector("[data-m-close]");
    if (firstBtn) firstBtn.focus();
    return wrap;
  }

  function openDrawer(opts) {
    closeModal();
    lastFocused = document.activeElement;
    var wrap = document.createElement("div");
    wrap.className = "modal-overlay modal-overlay--drawer";
    wrap.innerHTML =
      '<div class="drawer-box" role="dialog" aria-modal="true" aria-label="' + escHtml(opts.title || "Drawer") + '">' +
      '<div class="modal-head"><h2 class="modal-title">' + escHtml(opts.title || "") + '</h2><button type="button" class="icon-btn" data-m-close aria-label="Close">' + window.aknIcon("close", 15) + "</button></div>" +
      '<div class="modal-body">' + (opts.body || "") + "</div>" +
      '<div class="modal-foot"><button type="button" class="btn btn--secondary btn--sm" data-m-close>Close</button></div></div>';
    modalRoot.appendChild(wrap);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeModal(); });
    wrap.querySelectorAll("[data-m-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
    activeModalKeyHandler = function (e) { if (e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", activeModalKeyHandler);
    return wrap;
  }

  /* ── Register Switcher ── */
  var regSwitch = document.querySelector(".register-switch");
  var regBtns = Array.prototype.slice.call(document.querySelectorAll("[data-set-register]"));
  var themeMeta = document.getElementById("theme-color-meta");
  var THEME_COLORS = {
    "personal-light": "#FAFAF7",
    "personal-dark": "#0E0E0D",
    business: "#0A0A09",
  };
  function setRegister(reg) {
    html.setAttribute("data-register", reg);
    if (themeMeta) themeMeta.setAttribute("content", THEME_COLORS[reg] || "#0A0A09");
    regBtns.forEach(function (btn) {
      var on = btn.getAttribute("data-set-register") === reg;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    if (regSwitch && typeof regSwitch.__aknSyncTabs === "function") {
      regSwitch.__aknSyncTabs(true);
    }
    if (typeof window.__aknFerroRender === "function") window.__aknFerroRender();
    var p = resolvePath();
    if (p === "/principles" || p === "/colors") mountRoute();
  }
  if (regSwitch && window.AKN_MOTION && typeof window.AKN_MOTION.bindSlidingTabs === "function") {
    window.AKN_MOTION.bindSlidingTabs(regSwitch, {
      buttonSelector: ".reg-btn",
      onChange: function (btn) {
        setRegister(btn.getAttribute("data-set-register"));
      },
    });
  } else {
    regBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setRegister(btn.getAttribute("data-set-register"));
      });
    });
  }

  /* ── Tokens Modal ── */
  var cachedTokensCss = "";
  var tokensBtn = document.getElementById("tokens-btn");
  function openTokensModal() {
    var renderWith = function (css) {
      var m = openModal({
        title: "Design Tokens (tokens.css)",
        size: "lg",
        body:
          '<div class="codeblock"><div class="codeblock-head"><span>public/tokens.css</span><button type="button" class="btn btn--xs btn--ghost" id="tok-copy-btn" style="color:#ECEAE3">Copy CSS</button></div>' +
          '<pre style="max-height:54vh"><code>' + escHtml(css) + "</code></pre></div>",
        hideFoot: true,
      });
      var cb = m.querySelector("#tok-copy-btn");
      if (cb) cb.addEventListener("click", function () { copyText(css, "Copied tokens.css"); });
    };
    if (cachedTokensCss) { renderWith(cachedTokensCss); return; }
    fetch("./tokens.css")
      .then(function (r) { return r.text(); })
      .then(function (txt) { cachedTokensCss = txt; renderWith(txt); })
      .catch(function () { showToast("Could not load tokens.css", "danger"); });
  }
  if (tokensBtn) tokensBtn.addEventListener("click", openTokensModal);

  /* ── Reusable HTML Builders passed to catalog pages ── */
  function header(kicker, title, summary, usedOn) {
    var pills = "";
    if (usedOn && usedOn.length) {
      pills = '<div class="doc-meta-row"><span class="mono-dim">Used on:</span>' +
        usedOn.map(function (u) { return '<span class="badge badge--sm badge--mono">' + escHtml(u) + "</span>"; }).join("") +
        "</div>";
    }
    return '<div class="doc-header"><p class="doc-kicker"><span class="accent">' + escHtml(kicker) + '</span></p><h1 class="doc-title">' + escHtml(title) + '</h1><p class="doc-lead">' + escHtml(summary || "") + "</p>" + pills + "</div>";
  }

  var rawCodes = {};
  function demoCard(opts) {
    var id = "dc-" + (++demoCounter);
    if (opts.code) rawCodes[id] = opts.code;
    var head = (opts.title || opts.controls)
      ? '<div class="demo-head"><div class="demo-head-info">' +
        (opts.title ? '<div class="demo-head-title">' + escHtml(opts.title) + "</div>" : "") +
        (opts.desc ? '<div class="demo-head-desc">' + escHtml(opts.desc) + "</div>" : "") +
        "</div>" + (opts.controls ? '<div class="demo-controls">' + opts.controls + "</div>" : "") + "</div>"
      : "";
    var foot = opts.code
      ? '<div class="demo-foot"><div class="demo-foot-left"><button type="button" class="btn btn--xs btn--ghost" data-toggle-code="' + id + '">Show code</button></div><button type="button" class="btn btn--xs btn--secondary" data-copy-code="' + id + '">Copy HTML</button></div>' +
        '<div class="demo-code-wrap" id="code-' + id + '" hidden><pre><code>' + escHtml(opts.code) + "</code></pre></div>"
      : "";
    return '<div class="demo-card">' + head + '<div class="demo-stage ' + (opts.stageClass || "") + '">' + opts.body + "</div>" + foot + "</div>";
  }

  /* ── Sidebar & Mobile Drawer ── */
  var sidebar = document.getElementById("sidebar");
  var sidebarBackdrop = document.getElementById("sidebar-backdrop");
  var sidebarNav = document.getElementById("sidebar-nav");
  var sidebarFilter = document.getElementById("sidebar-filter");
  var mobileMenuBtn = document.getElementById("mobile-menu-btn");

  function setDrawerOpen(open) {
    if (!sidebar || !sidebarBackdrop) return;
    sidebar.classList.toggle("is-open", open);
    sidebarBackdrop.classList.toggle("is-open", open);
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", String(open));
  }
  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", function () { setDrawerOpen(!sidebar.classList.contains("is-open")); });
  if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", function () { setDrawerOpen(false); });

  function renderSidebar(filterText, activePath) {
    var q = (filterText || "").trim().toLowerCase();
    var fList = foundations.filter(function (f) { return !q || f.title.toLowerCase().indexOf(q) !== -1; });
    var cList = components.filter(function (c) { return !q || c.title.toLowerCase().indexOf(q) !== -1 || (c.category && c.category.toLowerCase().indexOf(q) !== -1); });
    var showAllCard = !q || "all components index".indexOf(q) !== -1;
    var out = "";
    if (fList.length) {
      out += '<div class="sb-group"><div class="sb-group-head"><span>Foundations</span><span class="sb-group-count">' + fList.length + '</span></div><ul class="sb-list">' +
        fList.map(function (f) {
          var p = "/" + f.id;
          return '<li><a class="sb-link' + (activePath === p ? " is-active" : "") + '" href="#' + p + '"><span>' + escHtml(f.title) + "</span></a></li>";
        }).join("") + "</ul></div>";
    }
    if (showAllCard || cList.length) {
      out += '<div class="sb-group"><div class="sb-group-head"><span>Components</span><span class="sb-group-count">' + cList.length + '</span></div><ul class="sb-list">';
      if (showAllCard) {
        out += '<li><a class="sb-link' + (activePath === "/components" ? " is-active" : "") + '" href="#/components"><span>All Components</span><span class="sb-link-badge">' + components.length + "</span></a></li>";
      }
      out += cList.map(function (c) {
        var p = "/components/" + c.id;
        return '<li><a class="sb-link' + (activePath === p ? " is-active" : "") + '" href="#' + p + '"><span>' + escHtml(c.title) + "</span></a></li>";
      }).join("") + "</ul></div>";
    }
    if (!out) out = '<div class="sb-empty">No matches for &ldquo;' + escHtml(q) + "&rdquo;</div>";
    sidebarNav.innerHTML = out;
  }

  /* ── All Components Visual Index ── */
  function renderIndex(ctx) {
    var categories = ["All"];
    components.forEach(function (c) {
      if (categories.indexOf(c.category) === -1) categories.push(c.category);
    });
    ctx.mount.innerHTML =
      header("Components", "All Components", "Browse all " + components.length + " interactive AKN components. Switch register in the top bar to preview light, dark, and business tokens.") +
      '<div class="index-toolbar">' +
      '<div class="tabs-pill" id="idx-cats" style="flex-wrap:wrap">' +
      categories.map(function (cat, i) { return '<button type="button" class="tab-pill-btn' + (i === 0 ? " is-active" : "") + '" data-cat="' + escHtml(cat) + '">' + escHtml(cat) + "</button>"; }).join("") +
      "</div>" +
      '<input type="search" class="input" id="idx-search" placeholder="Filter components…" style="max-width:220px;height:32px"/>' +
      "</div>" +
      '<div class="comp-index-grid" id="idx-grid"></div>';

    var activeCat = "All";
    var q = "";
    var grid = ctx.mount.querySelector("#idx-grid");
    function draw() {
      var list = components.filter(function (c) {
        var matchCat = activeCat === "All" || c.category === activeCat;
        var matchQ = !q || c.title.toLowerCase().indexOf(q) !== -1 || c.summary.toLowerCase().indexOf(q) !== -1 || c.category.toLowerCase().indexOf(q) !== -1;
        return matchCat && matchQ;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><strong>No matching components</strong><span class="mono-dim">Try clearing your search or selecting All.</span></div>';
        return;
      }
      grid.innerHTML = list.map(function (c) {
        return '<a class="comp-index-card" href="#/components/' + c.id + '">' +
          '<div class="comp-index-preview">' + (c.preview || "") + "</div>" +
          '<div class="comp-index-body"><div class="comp-index-title"><span>' + escHtml(c.title) + '</span><span class="comp-index-cat">' + escHtml(c.category) + '</span></div><div class="comp-index-desc">' + escHtml(c.summary) + "</div></div></a>";
      }).join("");
    }
    draw();
    if (window.AKN_MOTION && typeof window.AKN_MOTION.bindSlidingTabs === "function") {
      window.AKN_MOTION.bindSlidingTabs(ctx.mount.querySelector("#idx-cats"), {
        ctx: ctx,
        onChange: function (btn, idx, dir) {
          activeCat = btn.getAttribute("data-cat");
          window.AKN_MOTION.slidePanel(grid, dir, draw);
        },
      });
    } else {
      ctx.mount.querySelectorAll("[data-cat]").forEach(function (b) {
        b.addEventListener("click", function () {
          activeCat = b.getAttribute("data-cat");
          ctx.mount.querySelectorAll("[data-cat]").forEach(function (x) { x.classList.toggle("is-active", x === b); });
          draw();
        });
      });
    }
    var idxSearch = ctx.mount.querySelector("#idx-search");
    var onIdxSearch = function (e) { q = e.target.value.trim().toLowerCase(); draw(); };
    idxSearch.addEventListener("input", onIdxSearch);
    ctx.onCleanup(function () { idxSearch.removeEventListener("input", onIdxSearch); });
  }

  /* ── Command Menu (⌘K) ── */
  var cmdkOverlay = document.getElementById("cmdk-overlay");
  var cmdkInput = document.getElementById("cmdk-input");
  var cmdkList = document.getElementById("cmdk-list");
  var cmdkTrigger = document.getElementById("cmdk-trigger");
  var cmdkItems = [];
  var cmdkIndex = 0;

  var CMDK_ACTIONS = [
    { group: "Actions", title: "Switch to Personal Light", meta: "akn.me.uk", run: function () { setRegister("personal-light"); showToast("Register: Personal Light"); } },
    { group: "Actions", title: "Switch to Personal Dark", meta: "akn.me.uk", run: function () { setRegister("personal-dark"); showToast("Register: Personal Dark"); } },
    { group: "Actions", title: "Switch to Business", meta: "akn.org.uk", run: function () { setRegister("business"); showToast("Register: Business"); } },
    { group: "Actions", title: "Export tokens.css", meta: "CSS", run: openTokensModal },
    { group: "Actions", title: "Copy current link", meta: "URL", run: function () { copyText(window.location.href, "Copied link"); } },
  ];

  function openCmdk() {
    if (!cmdkOverlay) return;
    cmdkOverlay.hidden = false;
    cmdkOverlay.setAttribute("aria-hidden", "false");
    cmdkInput.value = "";
    cmdkIndex = 0;
    renderCmdk("");
    setTimeout(function () { cmdkInput.focus(); }, 10);
  }
  function closeCmdk() {
    if (!cmdkOverlay) return;
    cmdkOverlay.hidden = true;
    cmdkOverlay.setAttribute("aria-hidden", "true");
  }
  function renderCmdk(query) {
    var q = (query || "").trim().toLowerCase();
    var matchedRoutes = allRoutes.filter(function (r) {
      return !q || r.title.toLowerCase().indexOf(q) !== -1 || r.group.toLowerCase().indexOf(q) !== -1 || (r.category && r.category.toLowerCase().indexOf(q) !== -1);
    });
    var matchedActions = CMDK_ACTIONS.filter(function (a) { return !q || a.title.toLowerCase().indexOf(q) !== -1; });
    cmdkItems = [];
    var out = "";
    function emitGroup(label, arr, mapFn) {
      if (!arr.length) return;
      out += '<div class="cmdk-group-lbl">' + label + "</div>";
      arr.forEach(function (item) {
        var idx = cmdkItems.length;
        cmdkItems.push(mapFn(item));
        out += '<button type="button" class="cmdk-item' + (idx === cmdkIndex ? " is-active" : "") + '" data-cmdk-idx="' + idx + '" role="option"><span>' + escHtml(item.title) + '</span><span class="cmdk-item-meta">' + escHtml(item.category || item.meta || "") + "</span></button>";
      });
    }
    emitGroup("Foundations", matchedRoutes.filter(function (r) { return r.group === "Foundations"; }), function (r) {
      return function () { closeCmdk(); navigate(r.path); };
    });
    emitGroup("Components", matchedRoutes.filter(function (r) { return r.group === "Components"; }), function (r) {
      return function () { closeCmdk(); navigate(r.path); };
    });
    emitGroup("Actions", matchedActions, function (a) {
      return function () { closeCmdk(); a.run(); };
    });
    if (!cmdkItems.length) out = '<div class="cmdk-empty">No results for &ldquo;' + escHtml(q) + "&rdquo;</div>";
    cmdkList.innerHTML = out;
    cmdkList.querySelectorAll("[data-cmdk-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        var fn = cmdkItems[Number(b.getAttribute("data-cmdk-idx"))];
        if (fn) fn();
      });
    });
  }
  function updateCmdkActive() {
    var btns = cmdkList.querySelectorAll("[data-cmdk-idx]");
    btns.forEach(function (b, i) {
      var act = i === cmdkIndex;
      b.classList.toggle("is-active", act);
      if (act && b.scrollIntoView) b.scrollIntoView({ block: "nearest" });
    });
  }
  if (cmdkTrigger) cmdkTrigger.addEventListener("click", openCmdk);
  if (cmdkOverlay) cmdkOverlay.addEventListener("click", function (e) { if (e.target === cmdkOverlay) closeCmdk(); });
  if (cmdkInput) {
    cmdkInput.addEventListener("input", function () { cmdkIndex = 0; renderCmdk(cmdkInput.value); });
    cmdkInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (cmdkItems.length) { cmdkIndex = (cmdkIndex + 1) % cmdkItems.length; updateCmdkActive(); } }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (cmdkItems.length) { cmdkIndex = (cmdkIndex - 1 + cmdkItems.length) % cmdkItems.length; updateCmdkActive(); } }
      else if (e.key === "Enter") { e.preventDefault(); if (cmdkItems[cmdkIndex]) cmdkItems[cmdkIndex](); }
      else if (e.key === "Escape") { e.preventDefault(); closeCmdk(); }
    });
  }
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdkOverlay.hidden) openCmdk(); else closeCmdk();
    } else if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  /* ── Router ── */
  var article = document.getElementById("doc-article");
  var pager = document.getElementById("doc-pager");

  function resolvePath() {
    var raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "/") return "/introduction";
    if (LEGACY_MAP[raw]) return LEGACY_MAP[raw];
    if (raw.charAt(0) !== "/") return "/" + raw;
    return raw.replace(/\/+$/, "") || "/introduction";
  }

  function navigate(path) {
    window.location.hash = "#" + path;
  }

  function mountRoute() {
    currentCleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
    currentCleanups = [];
    rawCodes = {};
    demoCounter = 0;

    var path = resolvePath();
    var idx = -1;
    for (var i = 0; i < allRoutes.length; i++) {
      if (allRoutes[i].path === path) { idx = i; break; }
    }
    if (idx === -1) { path = "/introduction"; idx = 0; }
    var route = allRoutes[idx];

    renderSidebar(sidebarFilter ? sidebarFilter.value : "", path);
    setDrawerOpen(false);

    var ctx = {
      mount: article,
      header: header,
      demoCard: demoCard,
      escHtml: escHtml,
      copyText: copyText,
      showToast: showToast,
      openModal: openModal,
      closeModal: closeModal,
      openDrawer: openDrawer,
      openCmdk: openCmdk,
      navigate: navigate,
      setRegister: setRegister,
      setRawCode: function (id, code) { if (id) rawCodes[id] = code; },
      onCleanup: function (fn) { currentCleanups.push(fn); },
    };

    if (route.kind === "index") renderIndex(ctx);
    else if (route.ref && typeof route.ref.render === "function") route.ref.render(ctx);

    /* Wire up Show Code / Copy HTML toggles on all demo cards */
    article.querySelectorAll("[data-toggle-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var box = document.getElementById("code-" + btn.getAttribute("data-toggle-code"));
        if (!box) return;
        var nextHidden = !box.hidden;
        box.hidden = nextHidden;
        btn.textContent = nextHidden ? "Show code" : "Hide code";
      });
    });
    article.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-copy-code");
        if (rawCodes[id]) copyText(rawCodes[id], "Copied snippet");
      });
    });

    /* Prev / Next pager */
    var prev = idx > 0 ? allRoutes[idx - 1] : null;
    var next = idx < allRoutes.length - 1 ? allRoutes[idx + 1] : null;
    pager.innerHTML =
      (prev ? '<a class="pager-link" href="#' + prev.path + '"><span class="pager-dir">' + window.aknIcon("arrow-left", 12) + ' Previous</span><span class="pager-title">' + escHtml(prev.title) + "</span></a>" : "<span></span>") +
      (next ? '<a class="pager-link pager-link--next" href="#' + next.path + '"><span class="pager-dir">Next ' + window.aknIcon("arrow-right", 12) + '</span><span class="pager-title">' + escHtml(next.title) + "</span></a>" : "");

    document.title = route.title === "Introduction" ? "AKN Design System" : route.title + " · AKN Design System";
    if (!window.AKN_MOTION || !window.AKN_MOTION.reduced()) {
      article.classList.remove("is-entering");
      void article.offsetWidth;
      article.classList.add("is-entering");
      var onAnimEnd = function () { article.classList.remove("is-entering"); };
      article.addEventListener("animationend", onAnimEnd, { once: true });
      ctx.onCleanup(function () {
        article.removeEventListener("animationend", onAnimEnd);
        article.classList.remove("is-entering");
      });
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  if (sidebarFilter) {
    sidebarFilter.addEventListener("input", function () {
      renderSidebar(sidebarFilter.value, resolvePath());
    });
  }

  window.addEventListener("hashchange", mountRoute);
  mountRoute();
})();
