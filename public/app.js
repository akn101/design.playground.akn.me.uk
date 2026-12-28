(function () {
  var html = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Toast helper ── */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-open");
    }, 1800);
  }

  /* ── Register Switcher ── */
  var regBtns = Array.prototype.slice.call(document.querySelectorAll("[data-set-register]"));
  var themeMeta = document.getElementById("theme-color-meta");
  var currentRegister = "personal-light";
  var THEME_COLORS = {
    "personal-light": "#FAFAF7",
    "personal-dark": "#0E0E0D",
    business: "#0A0A09",
  };

  function setRegister(reg) {
    currentRegister = reg;
    html.setAttribute("data-register", reg);
    if (themeMeta) themeMeta.setAttribute("content", THEME_COLORS[reg] || "#FAFAF7");
    regBtns.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-register") === reg);
    });
    if (window.__aknFerroRender) window.__aknFerroRender();
  }

  regBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setRegister(btn.getAttribute("data-set-register"));
    });
  });

  /* ── Palette Swatches (click to copy) ── */
  var PALETTES = [
    {
      title: "Personal Light · akn.me.uk",
      swatches: [
        ["Ground", "#FAFAF7"],
        ["Backing", "#FFFFFF"],
        ["Surface", "#F3F1EB"],
        ["Primary Ink", "#161513"],
        ["Muted Ink", "#6E6A62"],
        ["Signal Accent", "#EA580C"],
      ],
    },
    {
      title: "Personal Dark · akn.me.uk",
      swatches: [
        ["Ground", "#0E0E0D"],
        ["Backing", "#161513"],
        ["Surface", "#1D1C19"],
        ["Primary Ink", "#ECEAE3"],
        ["Muted Ink", "#8E8980"],
        ["Signal Accent", "#FF5B12"],
      ],
    },
    {
      title: "Business Colour Worlds · akn.org.uk",
      swatches: [
        ["Obsidian", "#0A0A09"],
        ["Studio Charcoal", "#11100E"],
        ["Bone", "#F2EDE4"],
        ["Signal Orange", "#FF5B12"],
        ["Orange Ink", "#1A0A02"],
      ],
    },
    {
      title: "AKN ID & E-Ink",
      swatches: [
        ["ID Ground", "#090910"],
        ["ID Surface", "#11111B"],
        ["ID Ink", "#F2F2F7"],
        ["E-Ink Paper", "#F6F5F0"],
        ["E-Ink White", "#FFFFFF"],
        ["E-Ink Ink", "#111111"],
      ],
    },
  ];

  var paletteRoot = document.getElementById("palette-groups");
  if (paletteRoot) {
    PALETTES.forEach(function (group) {
      var wrap = document.createElement("div");
      var h = document.createElement("h3");
      h.className = "palette-group-title";
      h.textContent = group.title;
      var grid = document.createElement("div");
      grid.className = "swatch-grid";
      group.swatches.forEach(function (item) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "swatch";
        btn.setAttribute("aria-label", "Copy " + item[0] + " " + item[1]);
        btn.innerHTML =
          '<span class="swatch-chip" style="background:' + item[1] + '"></span>' +
          '<span class="swatch-meta">' +
          '<span class="swatch-name">' + item[0] + "</span>" +
          '<span class="swatch-hex">' + item[1] + "</span>" +
          "</span>";
        btn.addEventListener("click", function () {
          var hexEl = btn.querySelector(".swatch-hex");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(item[1]).catch(function () {});
          }
          showToast("Copied " + item[1]);
          if (hexEl) {
            hexEl.textContent = "Copied";
            setTimeout(function () {
              hexEl.textContent = item[1];
            }, 1100);
          }
        });
        grid.appendChild(btn);
      });
      wrap.appendChild(h);
      wrap.appendChild(grid);
      paletteRoot.appendChild(wrap);
    });
  }

  /* ── Live Typography Specimen ── */
  var specInput = document.getElementById("specimen-input");
  var specTargets = Array.prototype.slice.call(document.querySelectorAll("[data-specimen]"));
  var specPre = document.querySelector("[data-specimen-prefix]");
  var specEm = document.querySelector("[data-specimen-em]");
  var specSuf = document.querySelector("[data-specimen-suffix]");

  function updateSpecimen(val) {
    var text = val || "We build unusually sharp systems.";
    specTargets.forEach(function (el) {
      el.textContent = text;
    });
    if (specPre && specEm && specSuf) {
      var words = text.trim().split(/\s+/);
      if (words.length >= 4) {
        specPre.textContent = words.slice(0, 2).join(" ") + " ";
        specEm.textContent = words.slice(2, Math.min(4, words.length - 1)).join(" ");
        specSuf.textContent = " " + words.slice(Math.min(4, words.length - 1)).join(" ");
      } else if (words.length >= 2) {
        specPre.textContent = words[0] + " ";
        specEm.textContent = words.slice(1).join(" ");
        specSuf.textContent = "";
      } else {
        specPre.textContent = "";
        specEm.textContent = text;
        specSuf.textContent = "";
      }
    }
  }
  if (specInput) {
    specInput.addEventListener("input", function () {
      updateSpecimen(specInput.value);
    });
  }

  /* ── Mark Surface Switcher & Wireframe Draw Replay ── */
  var markGrid = document.getElementById("mark-grid");
  var markBtns = Array.prototype.slice.call(document.querySelectorAll("[data-mark-surface]"));
  markBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var surf = btn.getAttribute("data-mark-surface");
      if (markGrid) markGrid.setAttribute("data-surface", surf);
      markBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });

  var wireDemo = document.getElementById("mark-wire-demo");
  function prepWire() {
    if (!wireDemo) return;
    Array.prototype.forEach.call(wireDemo.querySelectorAll("polygon"), function (p) {
      try {
        var len = p.getTotalLength();
        if (len) p.style.setProperty("--len", len);
      } catch (e) {}
    });
  }
  prepWire();
  var replayMarkBtn = document.getElementById("replay-mark-btn");
  if (replayMarkBtn && wireDemo) {
    replayMarkBtn.addEventListener("click", function () {
      wireDemo.classList.remove("is-drawn");
      void wireDemo.getBoundingClientRect();
      requestAnimationFrame(function () {
        wireDemo.classList.add("is-drawn");
      });
    });
  }

  /* ── Interactive Signature (verbatim stroke paths from akn.me.uk) ── */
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

  function mountSignature(el, width, strokeScale) {
    if (!el) return;
    function render(animated) {
      var paths = SIG_STROKES.map(function (st) {
        return (
          '<path class="sig-stroke" pathLength="1" d="' + st.d +
          '" stroke="currentColor" stroke-width="' + (st.width * strokeScale) +
          '" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:' +
          st.delay + "s;animation-duration:" + st.duration + 's"/>'
        );
      }).join("");
      el.innerHTML =
        '<button type="button" class="' + (animated ? "sig-draw" : "") +
        '" aria-label="Ahnaf Kabir signature — click to redraw" style="width:' + width +
        'px;max-width:100%;background:none;border:0;padding:0;color:inherit;cursor:pointer;display:inline-block">' +
        '<svg viewBox="0 0 526.13 285.84" fill="none" style="width:100%;height:auto;display:block;overflow:visible">' +
        paths + "</svg></button>";
      var btn = el.querySelector("button");
      if (btn) {
        btn.addEventListener("click", function () {
          render(true);
        });
      }
    }
    render(!reduce);
  }
  mountSignature(document.getElementById("sig-footer-mount"), 82, 1.55);
  mountSignature(document.getElementById("sig-full-mount"), 148, 1);

  /* ── Motion Demos ── */
  var fadeDemo = document.getElementById("fade-demo");
  var replayFadeBtn = document.getElementById("replay-fade-btn");
  if (replayFadeBtn && fadeDemo) {
    replayFadeBtn.addEventListener("click", function () {
      fadeDemo.classList.remove("is-animating");
      void fadeDemo.getBoundingClientRect();
      fadeDemo.classList.add("is-animating");
    });
  }

  var miniGrid = document.getElementById("mini-grid-stage");
  var replayGridBtn = document.getElementById("replay-grid-btn");
  var miniGlyphs = [
    '<svg viewBox="0 0 100 100"><line x1="12" y1="88" x2="88" y2="12"/></svg>',
    '<svg viewBox="0 0 100 100"><polygon points="15,85 50,15 85,85"/></svg>',
    '<svg viewBox="0 0 100 100"><line x1="14" y1="50" x2="86" y2="50"/><line x1="50" y1="14" x2="50" y2="86"/></svg>',
    '<svg viewBox="0 0 100 100"><path d="M22,20 L78,50 L22,80"/></svg>',
    '<svg viewBox="0 0 100 100"><polygon points="14,14 86,14 14,86"/></svg>',
    '<svg viewBox="0 0 100 100"><path d="M20,80 L50,20 L80,80 M33,58 L67,58"/></svg>',
  ];
  var miniTimers = [];
  function buildMiniGrid() {
    if (!miniGrid) return;
    miniGrid.innerHTML = "";
    var cells = [];
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 6; c++) {
        var d = document.createElement("div");
        d.className = "mini-cell" + ((r * 3 + c * 5) % 7 === 0 ? " is-accent" : "");
        d.innerHTML = miniGlyphs[(r * 6 + c * 2) % miniGlyphs.length];
        miniGrid.appendChild(d);
        cells.push({ el: d, row: r });
      }
    }
    return cells;
  }
  var miniCells = buildMiniGrid() || [];
  function playMiniGrid() {
    miniTimers.forEach(function (t) { clearTimeout(t); });
    miniTimers = [];
    miniCells.forEach(function (item) {
      item.el.classList.remove("is-on");
      var rev = 2 - item.row;
      miniTimers.push(setTimeout(function () { item.el.classList.add("is-on"); }, rev * 80 + Math.random() * 120));
      miniTimers.push(setTimeout(function () { item.el.classList.remove("is-on"); }, 520 + item.row * 80 + Math.random() * 180));
    });
  }
  if (replayGridBtn) replayGridBtn.addEventListener("click", playMiniGrid);

  /* ── Recessed Keycap Demo ── */
  var cmdBtn = document.getElementById("demo-cmd-btn");
  var cmdFb = document.getElementById("demo-cmd-feedback");
  var cmdClicks = 0;
  if (cmdBtn && cmdFb) {
    cmdBtn.addEventListener("click", function () {
      cmdClicks += 1;
      cmdFb.textContent = "Pressed (" + cmdClicks + "×) — opens ⌘K palette";
    });
  }

  /* ── Scroll-Anchor Tracking ── */
  var sections = Array.prototype.slice.call(document.querySelectorAll("section.sec[id]"));
  var anchorItems = Array.prototype.slice.call(document.querySelectorAll("[data-anchor]"));
  var pillText = document.getElementById("mobile-pill-text");
  var pillLink = document.getElementById("mobile-pill");
  var order = sections.map(function (s) { return s.id; });
  var labelMap = {};
  anchorItems.forEach(function (a) {
    var l = a.querySelector(".anchor-label");
    labelMap[a.getAttribute("data-anchor")] = l ? l.textContent : a.getAttribute("data-anchor");
  });

  function updateAnchors() {
    var mid = window.innerHeight * 0.36;
    var active = order[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= mid) active = sections[i].id;
    }
    anchorItems.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("data-anchor") === active);
    });
    if (pillText && labelMap[active]) pillText.textContent = labelMap[active];
    if (pillLink) pillLink.setAttribute("href", "#" + order[(order.indexOf(active) + 1) % order.length]);
  }
  var raf = false;
  window.addEventListener("scroll", function () {
    if (!raf) {
      raf = true;
      requestAnimationFrame(function () {
        raf = false;
        updateAnchors();
      });
    }
  }, { passive: true });
  updateAnchors();

  /* ── Live 7-Ball Pixel Ferrofluid ── */
  (function ferro() {
    var canvas = document.getElementById("ferro-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, cols = 0, rows = 0, balls = [];
    var DEFAULTS = { px: 7, count: 7, speed: 1.15, threshold: 0.9 };
    var P = { px: 7, count: 7, speed: 1.15, threshold: 0.9 };
    var ptr = { x: 0, y: 0, active: false };

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function makeBalls() {
      balls = [];
      var scale = Math.max(0.55, Math.min(1.0, Math.min(W, H) / 360));
      for (var i = 0; i < Math.round(P.count); i++) {
        balls.push({
          x: rnd(W * 0.18, W * 0.82),
          y: rnd(H * 0.2, H * 0.8),
          vx: rnd(-P.speed, P.speed),
          vy: rnd(-P.speed, P.speed),
          r: rnd(38, 68) * scale,
        });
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
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      balls = [];
      structure();
      render();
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
          if (pd < 180) {
            b.vx += (pdx / pd) * 0.06;
            b.vy += (pdy / pd) * 0.06;
          }
        }
        var sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
        if (sp > max) { b.vx = (b.vx / sp) * max; b.vy = (b.vy / sp) * max; }
        b.x += b.vx;
        b.y += b.vy;
        var m = Math.min(b.r * 0.8, 56);
        if (b.x < m) { b.x = m; b.vx = Math.abs(b.vx); }
        else if (b.x > W - m) { b.x = W - m; b.vx = -Math.abs(b.vx); }
        if (b.y < m) { b.y = m; b.vy = Math.abs(b.vy); }
        else if (b.y > H - m) { b.y = H - m; b.vy = -Math.abs(b.vy); }
      }
    }

    function render() {
      if (W < 2 || H < 2) return;
      var pxs = Math.max(3, Math.round(P.px));
      var th = P.threshold;
      var isLight = currentRegister === "personal-light";
      ctx.fillStyle = isLight ? "#F3F1EB" : currentRegister === "business" ? "#0A0A09" : "#151412";
      ctx.fillRect(0, 0, W, H);
      for (var iy = 0; iy < rows; iy++) {
        var cy = iy * pxs + pxs * 0.5;
        for (var ix = 0; ix < cols; ix++) {
          var cx = ix * pxs + pxs * 0.5;
          var f = 0;
          for (var k = 0; k < balls.length; k++) {
            var b = balls[k];
            var dx = cx - b.x;
            var dy = cy - b.y;
            f += (b.r * b.r) / (dx * dx + dy * dy + 50);
          }
          if (f < th) continue;
          var e = Math.min(1, (f - th) / 1.45);
          var rr, gg, bb, aa;
          if (isLight) {
            if (e < 0.5) {
              var t1 = e / 0.5;
              rr = Math.round(234 - t1 * 74);
              gg = Math.round(88 - t1 * 32);
              bb = Math.round(12 + t1 * 8);
              aa = (0.45 + t1 * 0.35).toFixed(3);
            } else {
              var t2 = (e - 0.5) / 0.5;
              rr = Math.round(160 - t2 * 144);
              gg = Math.round(56 - t2 * 41);
              bb = Math.round(20 - t2 * 7);
              aa = (0.8 + t2 * 0.2).toFixed(3);
            }
          } else {
            if (e < 0.5) {
              var d1 = e / 0.5;
              rr = 255;
              gg = Math.round(91 + d1 * 74);
              bb = Math.round(18 + d1 * 48);
              aa = (0.48 + d1 * 0.32).toFixed(3);
            } else {
              var d2 = (e - 0.5) / 0.5;
              rr = Math.round(255 - d2 * 25);
              gg = Math.round(165 + d2 * 58);
              bb = Math.round(66 + d2 * 144);
              aa = (0.8 + d2 * 0.2).toFixed(3);
            }
          }
          ctx.fillStyle = "rgba(" + rr + "," + gg + "," + bb + "," + aa + ")";
          ctx.fillRect(ix * pxs, iy * pxs, pxs - 1, pxs - 1);
        }
      }
    }

    window.__aknFerroRender = render;

    var host = document.getElementById("ferro-frame");
    if (host) {
      host.addEventListener("pointermove", function (e) {
        var r = canvas.getBoundingClientRect();
        ptr.x = e.clientX - r.left;
        ptr.y = e.clientY - r.top;
        ptr.active = true;
      });
      host.addEventListener("pointerleave", function () { ptr.active = false; });
    }

    resize();
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(resize, 160);
    });

    var running = !reduce;
    function tick() {
      if (!running) return;
      update();
      render();
      requestAnimationFrame(tick);
    }
    if (reduce) {
      for (var s = 0; s < 35; s++) update();
      render();
    } else {
      requestAnimationFrame(tick);
    }

    if ("IntersectionObserver" in window && !reduce) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !running) {
            running = true;
            requestAnimationFrame(tick);
          } else if (!entry.isIntersecting) {
            running = false;
          }
        });
      }, { threshold: 0 }).observe(canvas);
    }

    ["px", "count", "speed", "threshold"].forEach(function (key) {
      var input = document.getElementById("ctrl-" + key);
      var out = document.getElementById("val-" + key);
      if (!input || !out) return;
      input.addEventListener("input", function () {
        var val = parseFloat(input.value);
        P[key] = val;
        out.textContent = val % 1 === 0 && key !== "speed" && key !== "threshold" ? String(val) : val.toFixed(key === "px" || key === "count" ? 0 : 2);
        if (key === "px" || key === "count") { balls = []; structure(); }
        if (!running) render();
      });
    });

    var resetBtn = document.getElementById("ferro-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        Object.keys(DEFAULTS).forEach(function (key) {
          P[key] = DEFAULTS[key];
          var input = document.getElementById("ctrl-" + key);
          var out = document.getElementById("val-" + key);
          if (input) input.value = String(DEFAULTS[key]);
          if (out) out.textContent = key === "px" || key === "count" ? String(DEFAULTS[key]) : DEFAULTS[key].toFixed(2);
        });
        balls = [];
        structure();
        if (!running) render();
      });
    }
  })();
})();
