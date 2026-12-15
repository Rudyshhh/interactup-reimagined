/* Programmes page: filter + search + deep-linkable detail dialog (programmes.html#id). */
(function () {
  "use strict";
  var IU = window.IU, $ = IU.$, $$ = IU.$$, esc = IU.esc;
  var grid = $("#prog-grid"), filt = $("#prog-filters"), q = $("#prog-q"), count = $("#prog-count");
  var dlg = $("#prog-dialog"), body = $("#pd-body");
  var cat = "all", opener = null;

  var cats = [["all", "All"]].concat(Object.keys(IU.categories).map(function (k) { return [k, IU.categories[k].label]; }));
  filt.innerHTML = cats.map(function (c, i) { return '<button class="filter" type="button" data-cat="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + esc(c[1]) + "</button>"; }).join("");

  function card(p) {
    var c = IU.categories[p.cat].hue;
    return '<article class="card card--link prog-card reveal is-in" style="--c:' + c + '">' +
      '<div class="orb" aria-hidden="true">' + p.short + '</div><div class="kicker">' + esc(p.kicker) + '</div>' +
      '<h3><a class="stretched" href="#' + p.id + '" data-open="' + p.id + '">' + esc(p.name) + '</a></h3><p>' + esc(p.desc) + '</p>' +
      '<div class="meta"><span class="tag ' + (p.cost === "Free" ? "tag--free" : p.cost === "Invite-only" ? "tag--invite" : "") + '">' + esc(p.cost) + '</span><span class="tag">' + esc(p.cadence) + '</span><span class="tag">' + esc(IU.categories[p.cat].label) + "</span></div></article>";
  }
  function render() {
    var words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var list = IU.programmes.filter(function (p) {
      var hay = (p.name + " " + p.kicker + " " + p.desc + " " + p.format).toLowerCase();
      return (cat === "all" || p.cat === cat) && words.every(function (w) { return hay.indexOf(w) > -1; });
    });
    grid.innerHTML = list.length ? list.map(card).join("") + (cat === "all" && !words.length ? '<article class="card cta-card span-rest"><h3>Not sure where to start?</h3><p>Answer three questions and get your best three matches, or build a full starter plan.</p><div class="hero-ctas" style="margin-top:6px"><a class="btn btn--sm" href="index.html#circle">Find my circle</a><a class="btn btn--ghost btn--sm" href="join.html">Build my plan</a></div></article>' : "") : '<p class="empty" style="grid-column:1/-1">No programme matches that. Try "speaking", "startup" or "audit".</p>';
    count.textContent = list.length + " of " + IU.programmes.length + " programmes";
  }
  filt.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    cat = b.getAttribute("data-cat");
    $$("button", filt).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    render();
  });
  q.addEventListener("input", render);

  function openProg(id) {
    var p = IU.prog(id); if (!p) return;
    var who = p.for.map(function (w) { return IU.audiences[w].label; }).join(", ");
    var related = IU.opportunities.filter(function (o) { return o.programme === id; });
    var saved = IU.shortlist.has("prog:" + id);
    body.innerHTML = '<div class="orb" style="--c:' + IU.categories[p.cat].hue + '" aria-hidden="true">' + p.short + '</div>' +
      '<p class="eyebrow">' + esc(p.kicker) + '</p><h2 id="pd-title">' + esc(p.name) + '</h2><p class="muted">' + esc(p.desc) + "</p>" +
      '<dl class="dl"><dt>For</dt><dd>' + esc(who) + '</dd><dt>Format</dt><dd>' + esc(p.format) + '</dd><dt>Rhythm</dt><dd>' + esc(p.cadence) + '</dd><dt>Cost</dt><dd>' + esc(p.cost) + '</dd><dt>Category</dt><dd>' + esc(IU.categories[p.cat].label) + "</dd></dl>" +
      (related.length ? '<h3 style="font-size:1.05rem">Ways in</h3><ul style="padding-left:1.2em;margin-top:0">' + related.map(function (o) { return '<li><a class="link" href="opportunities.html#' + o.id + '">' + esc(o.title) + "</a></li>"; }).join("") + "</ul>" : "") +
      '<div class="hero-ctas" style="margin-top:18px">' + IU.channelLink(p.channel, "Next step: " + IU.channels[p.channel].label, "btn btn--sm") +
      '<button class="btn btn--ghost btn--sm save-btn" type="button" data-save="prog:' + id + '" aria-pressed="' + saved + '">' + (saved ? "Saved" : "Save to my plan") + "</button></div>" +
      '<p class="muted" style="font-size:.84rem;margin-top:16px">Official links open InteractUp\'s own channels in a new tab. This site sends nothing.</p>';
    if (!dlg.open) dlg.showModal();
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  }
  grid.addEventListener("click", function (e) {
    var a = e.target.closest("[data-open]"); if (!a) return;
    e.preventDefault(); opener = a; openProg(a.getAttribute("data-open"));
  });
  body.addEventListener("click", function (e) {
    var s = e.target.closest("[data-save]"); if (!s) return;
    var on = IU.shortlist.toggle(s.getAttribute("data-save"));
    s.setAttribute("aria-pressed", on); s.textContent = on ? "Saved" : "Save to my plan";
    IU.toast(on ? "Saved. It will appear in your Join plan." : "Removed from your plan");
  });
  dlg.addEventListener("close", function () { history.replaceState(null, "", location.pathname); if (opener) opener.focus(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  function fromHash() { var id = location.hash.slice(1); if (id && IU.prog(id)) openProg(id); }
  window.addEventListener("hashchange", fromHash);
  render(); fromHash();
})();
