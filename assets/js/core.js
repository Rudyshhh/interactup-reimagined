/* Shared behaviour: theme, header, mobile menu, command palette, reveal, toasts, shortlist. */
(function () {
  "use strict";
  var IU = window.IU;
  var doc = document.documentElement;
  doc.classList.remove("no-js");

  IU.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  IU.$ = function (s, r) { return (r || document).querySelector(s); };
  IU.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  IU.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };
  IU.prog = function (id) { return IU.programmes.filter(function (p) { return p.id === id; })[0]; };
  IU.channelLink = function (key, label, cls) {
    var c = IU.channels[key];
    return '<a class="' + (cls || "btn btn--sm") + '" href="' + c.url + '" target="_blank" rel="noopener noreferrer">' + IU.esc(label || c.label) + ' <span class="arrow" aria-hidden="true">↗</span></a>';
  };

  /* Store helpers: localStorage when available, otherwise memory only. */
  var mem = {};
  IU.store = {
    get: function (k, d) { try { var v = localStorage.getItem("iu:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set: function (k, v) { try { localStorage.setItem("iu:" + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  };

  /* Theme */
  var themeBtn = IU.$("[data-theme-toggle]");
  function applyTheme(t) {
    doc.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
      themeBtn.setAttribute("aria-pressed", t === "light" ? "true" : "false");
    }
    var meta = IU.$('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "light" ? "#faf9f6" : "#0b0a1a");
    document.dispatchEvent(new CustomEvent("iu:theme", { detail: t }));
  }
  applyTheme(IU.store.get("theme", "dark"));
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var t = doc.getAttribute("data-theme") === "light" ? "dark" : "light";
    IU.store.set("theme", t); applyTheme(t);
  });

  /* Header shadow on scroll */
  var header = IU.$(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Mobile menu */
  var menuBtn = IU.$("[data-menu-toggle]"), menu = IU.$("#mobile-menu");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { var f = menu.querySelector("a"); if (f) f.focus(); }
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu && menu.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });

  /* Toast */
  var toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var toastT;
  IU.toast = function (msg) {
    toast.textContent = msg; toast.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  };
  IU.copy = function (text, msg) {
    function done() { IU.toast(msg || "Copied to clipboard"); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() {
      var t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) { IU.toast("Select the text and copy it manually"); } t.remove();
    }
  };

  /* Reveal on scroll */
  var reveals = IU.$$(".reveal");
  if ("IntersectionObserver" in window && !IU.reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (r) { io.observe(r); });
  } else reveals.forEach(function (r) { r.classList.add("is-in"); });

  /* Count-up numbers */
  IU.countUp = function (el) {
    var target = +el.getAttribute("data-count"), suffix = el.getAttribute("data-suffix") || "";
    function fmt(n) { return n.toLocaleString("en-IN") + suffix; }
    if (IU.reduced) { el.textContent = fmt(target); return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };
  var counters = IU.$$("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { IU.countUp(en.target); cio.unobserve(en.target); } }); }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else counters.forEach(IU.countUp);

  /* Shortlist (saved opportunities and programmes) */
  IU.shortlist = {
    all: function () { return IU.store.get("shortlist", []); },
    has: function (id) { return this.all().indexOf(id) > -1; },
    toggle: function (id) {
      var a = this.all(), i = a.indexOf(id);
      if (i > -1) a.splice(i, 1); else a.push(id);
      IU.store.set("shortlist", a);
      document.dispatchEvent(new CustomEvent("iu:shortlist"));
      return i === -1;
    }
  };

  /* Command palette: Ctrl/Cmd+K or "/" */
  var palette = IU.$("#palette");
  if (palette) {
    var input = IU.$("#palette-q"), list = IU.$("#palette-list");
    var items = [
      { t: "Home", k: "Page", u: "index.html" },
      { t: "Programmes: all 13 initiatives", k: "Page", u: "programmes.html" },
      { t: "Opportunity finder", k: "Page", u: "opportunities.html" },
      { t: "Events timeline", k: "Page", u: "events.html" },
      { t: "Partner with InteractUp (colleges and companies)", k: "Page", u: "partners.html" },
      { t: "Join or volunteer", k: "Page", u: "join.html" },
      { t: "30-second speaking warm-up", k: "Tool", u: "index.html#booth" },
      { t: "Find your circle quiz", k: "Tool", u: "index.html#circle" },
      { t: "Immersion cohort estimator", k: "Tool", u: "partners.html#estimator" }
    ];
    IU.programmes.forEach(function (p) { items.push({ t: p.name, s: p.kicker, k: "Programme", u: "programmes.html#" + p.id }); });
    IU.opportunities.forEach(function (o) { items.push({ t: o.title, k: "Opportunity", u: "opportunities.html#" + o.id }); });
    IU.events.forEach(function (e) { items.push({ t: e.title, s: e.label, k: "Event", u: "events.html#" + e.id }); });
    var sel = 0, shown = [];
    function render() {
      var q = input.value.trim().toLowerCase();
      var words = q.split(/\s+/).filter(Boolean);
      shown = items.filter(function (it) {
        var hay = (it.t + " " + (it.s || "") + " " + it.k).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) > -1; });
      }).slice(0, 40);
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      list.innerHTML = shown.length ? shown.map(function (it, i) {
        return '<li role="presentation"><a role="option" id="pal-' + i + '" href="' + it.u + '" aria-selected="' + (i === sel) + '">' + IU.esc(it.t) + (it.s ? ' <span class="muted" style="font-size:.85rem">· ' + IU.esc(it.s) + '</span>' : "") + '<span class="kind">' + it.k + '</span></a></li>';
      }).join("") : '<li class="muted" style="padding:14px">No matches. Try "debate", "audit" or "summit".</li>';
      input.setAttribute("aria-activedescendant", shown.length ? "pal-" + sel : "");
    }
    function openPalette() { input.value = ""; sel = 0; render(); palette.showModal(); input.focus(); }
    IU.openPalette = openPalette;
    IU.$$("[data-palette-open]").forEach(function (b) { b.addEventListener("click", openPalette); });
    input.addEventListener("input", function () { sel = 0; render(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); render(); e.preventDefault(); scrollSel(); }
      else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); scrollSel(); }
      else if (e.key === "Enter" && shown[sel]) { e.preventDefault(); go(shown[sel].u); }
    });
    function scrollSel() { var a = IU.$("#pal-" + sel); if (a) a.scrollIntoView({ block: "nearest" }); }
    function go(u) { palette.close(); var here = location.pathname.split("/").pop() || "index.html"; if (u.split("#")[0] === here && u.indexOf("#") > -1) { location.hash = u.split("#")[1]; window.dispatchEvent(new HashChangeEvent("hashchange")); } else location.href = u; }
    list.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a) { e.preventDefault(); go(a.getAttribute("href")); } });
    palette.addEventListener("click", function (e) { if (e.target === palette) palette.close(); });
    document.addEventListener("keydown", function (e) {
      var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); if (!palette.open) openPalette(); }
    });
  }

  /* Native dialogs: close buttons */
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-close]");
    if (c) { var d = c.closest("dialog"); if (d) d.close(); }
  });

  /* Year */
  IU.$$("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
