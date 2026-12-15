/* Opportunity finder: faceted filters, search, shortlist (localStorage), deep links (#id). */
(function () {
  "use strict";
  var IU = window.IU, $ = IU.$, $$ = IU.$$, esc = IU.esc;
  var grid = $("#opp-grid"), count = $("#opp-count"), q = $("#opp-q");
  var state = { who: "any", type: "any", cost: "any" };
  var costOf = function (o) { return o.cost === "Free" ? "free" : o.cost === "Invite-only" ? "invite" : "institutional"; };
  var facets = {
    who: [["any", "Anyone"]].concat(Object.keys(IU.audiences).map(function (k) { return [k, IU.audiences[k].label]; })),
    type: [["any", "Anything"]].concat(Object.keys(IU.opTypes).map(function (k) { return [k, IU.opTypes[k]]; })),
    cost: [["any", "Any"], ["free", "Free"], ["invite", "Invite-only"], ["institutional", "Institutional"]]
  };
  Object.keys(facets).forEach(function (f) {
    var box = $('[data-facet="' + f + '"]');
    box.innerHTML = facets[f].map(function (o, i) { return '<button class="filter" type="button" data-v="' + o[0] + '" aria-pressed="' + (i === 0) + '">' + esc(o[1]) + "</button>"; }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      state[f] = b.getAttribute("data-v");
      $$("button", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
  });
  IU.oppFilter = function (f, v) { var b = $('[data-facet="' + f + '"] [data-v="' + v + '"]'); if (b) b.click(); };

  function card(o) {
    var saved = IU.shortlist.has(o.id), p = o.programme ? IU.prog(o.programme) : null;
    return '<article class="card opp-card" id="' + o.id + '">' +
      '<div class="top"><span class="tag">' + esc(IU.opTypes[o.type]) + '</span><span class="status">' + esc(o.status) + "</span></div>" +
      "<h3>" + esc(o.title) + "</h3>" +
      '<div class="meta" style="margin-top:0"><span class="tag ' + (o.cost === "Free" ? "tag--free" : o.cost === "Invite-only" ? "tag--invite" : "") + '">' + esc(o.cost) + '</span><span class="tag">' + esc(o.cadence) + "</span>" +
      o.who.map(function (w) { return '<span class="tag">' + esc(IU.audiences[w].label) + "</span>"; }).join("") + "</div>" +
      '<ol aria-label="How to apply">' + o.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
      '<div class="actions">' + IU.channelLink(o.channel, o.type === "partner" ? "Contact partnerships" : (o.channel === "pitch" ? "Open pitch form" : o.channel === "nutrients" ? "Open invite form" : o.channel === "partnerships" ? "Enquire on WhatsApp" : "Join community"), "btn btn--sm") +
      '<button class="btn btn--ghost btn--sm save-btn" type="button" data-save="' + o.id + '" aria-pressed="' + saved + '">' + (saved ? "★ Saved" : "☆ Save") + "</button>" +
      (p ? '<a class="btn btn--ghost btn--sm" href="programmes.html#' + p.id + '">About ' + esc(p.name) + "</a>" : "") + "</div></article>";
  }
  function render() {
    var words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var list = IU.opportunities.filter(function (o) {
      var hay = (o.title + " " + o.steps.join(" ") + " " + o.cadence).toLowerCase();
      return (state.who === "any" || o.who.indexOf(state.who) > -1) && (state.type === "any" || o.type === state.type) &&
        (state.cost === "any" || costOf(o) === state.cost) && words.every(function (w) { return hay.indexOf(w) > -1; });
    });
    grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty" style="grid-column:1/-1">Nothing matches all of those filters. Try removing one.</p>';
    count.textContent = list.length + " of " + IU.opportunities.length + " opportunities";
  }
  q.addEventListener("input", render);
  $("#opp-reset").addEventListener("click", function () {
    q.value = ""; Object.keys(facets).forEach(function (f) { var b = $('[data-facet="' + f + '"] [data-v="any"]'); state[f] = "any"; $$('[data-facet="' + f + '"] button').forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); });
    render();
  });
  grid.addEventListener("click", function (e) {
    var s = e.target.closest("[data-save]"); if (!s) return;
    var on = IU.shortlist.toggle(s.getAttribute("data-save"));
    s.setAttribute("aria-pressed", on); s.textContent = on ? "★ Saved" : "☆ Save";
    IU.toast(on ? "Saved to your shortlist" : "Removed from your shortlist");
  });

  /* Shortlist drawer */
  var dlg = $("#shortlist"), slList = $("#sl-list"), slCount = $("#shortlist-count");
  function titleOf(id) {
    if (id.indexOf("prog:") === 0) { var p = IU.prog(id.slice(5)); return p ? p.name + " (programme)" : id; }
    var o = IU.opportunities.filter(function (x) { return x.id === id; })[0]; return o ? o.title : id;
  }
  function updateCount() { slCount.textContent = IU.shortlist.all().length; }
  function renderList() {
    var a = IU.shortlist.all();
    slList.innerHTML = a.length ? '<ul style="padding-left:1.2em">' + a.map(function (id) { return "<li style=\"margin:6px 0\">" + esc(titleOf(id)) + ' <button class="link" style="background:none;border:0;cursor:pointer;font-size:.85rem" data-remove="' + id + '">remove</button></li>'; }).join("") + "</ul>"
      : '<p class="muted">Nothing saved yet. Tap “Save” on any opportunity.</p>';
  }
  $("#shortlist-open").addEventListener("click", function () { renderList(); dlg.showModal(); });
  slList.addEventListener("click", function (e) { var r = e.target.closest("[data-remove]"); if (r) { IU.shortlist.toggle(r.getAttribute("data-remove")); renderList(); render(); } });
  $("#sl-copy").addEventListener("click", function () {
    var txt = "My InteractUp shortlist\n" + IU.shortlist.all().map(function (id) { return "- " + titleOf(id); }).join("\n");
    IU.copy(txt, "Shortlist copied");
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.addEventListener("iu:shortlist", updateCount);
  updateCount();

  render();
  function fromHash() {
    var id = location.hash.slice(1), el = id && document.getElementById(id);
    if (el && el.classList.contains("opp-card")) { el.scrollIntoView({ behavior: IU.reduced ? "auto" : "smooth", block: "center" }); el.style.outline = "3px solid var(--amber)"; setTimeout(function () { el.style.outline = ""; }, 2400); }
  }
  window.addEventListener("hashchange", fromHash);
  setTimeout(fromHash, 60);
})();
