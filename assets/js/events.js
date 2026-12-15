/* Events timeline: filters, live "now" marker, countdown, .ics download generated in the browser. */
(function () {
  "use strict";
  var IU = window.IU, $ = IU.$, $$ = IU.$$, esc = IU.esc;
  var tl = $("#timeline"), count = $("#ev-count"), filter = "all";
  var now = new Date();

  function startOf(e) { return e.when ? new Date(e.when.length === 7 ? e.when + "-01" : e.when.length === 4 ? e.when + "-01-01" : e.when) : null; }
  function isUpcoming(e) { return e.kind === "tba" || (e.kind === "dated" && new Date(e.end || e.when) >= now); }
  function kindOf(e) { if (e.kind === "dated" && !isUpcoming(e)) return "past"; return e.kind; }

  function ics(e) {
    var d = startOf(e), end = e.end ? new Date(e.end) : new Date(d.getTime() + 3600e3);
    function f(x) { return x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//InteractUp Reimagined//EN", "BEGIN:VEVENT",
      "UID:" + e.id + "@interactup-reimagined", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(d), "DTEND:" + f(end),
      "SUMMARY:" + e.title.replace(/[,;]/g, " "), "DESCRIPTION:" + e.desc.replace(/[,;]/g, " "), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  }
  function item(e) {
    var k = kindOf(e);
    var actions = "";
    if (e.kind === "dated" && isUpcoming(e)) actions += '<button class="btn btn--ghost btn--sm" type="button" data-ics="' + e.id + '">Add to calendar (.ics)</button>';
    if (e.id.indexOf("nexus") === 0) actions += '<a class="btn btn--ghost btn--sm" href="https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645" target="_blank" rel="noopener noreferrer">Listing on Unstop ↗</a>';
    return '<li class="t-item" id="' + e.id + '" data-kind="' + k + '"><div class="t-when">' + esc(e.label) + '</div>' +
      '<article class="card"><div class="meta" style="margin:0 0 10px"><span class="tag">' + esc(e.tag) + "</span>" +
      (k === "tba" ? '<span class="ph">' + (e.placeholder ? "Placeholder" : "Date TBA") + "</span>" : "") +
      (k === "recurring" ? '<span class="tag tag--free">Recurring</span>' : "") + (k === "past" ? '<span class="tag">Past</span>' : "") + "</div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.desc) + "</p>" +
      (e.countdown && isUpcoming(e) ? '<div class="countdown" data-to="' + e.when + '" aria-label="Time remaining"></div>' : "") +
      (actions ? '<div class="row">' + actions + "</div>" : "") + "</article></li>";
  }
  function sorted() {
    var past = [], dated = [], tba = [], rec = [];
    IU.events.forEach(function (e) {
      var k = kindOf(e);
      (k === "past" ? past : k === "recurring" ? rec : k === "tba" ? tba : dated).push(e);
    });
    var by = function (a, b) { return startOf(a) - startOf(b); };
    return { past: past.sort(by), future: dated.sort(by).concat(tba.sort(by)), rec: rec };
  }
  function render() {
    var s = sorted(), html = "", n = 0;
    if (filter === "all" || filter === "past") { html += s.past.map(item).join(""); n += s.past.length; }
    if (filter === "all") html += '<li class="now-marker" aria-label="Today"><span>NOW · ' + now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + "</span><hr></li>";
    if (filter === "all" || filter === "upcoming") { html += s.future.map(item).join(""); n += s.future.length; }
    if (filter === "all" || filter === "recurring") { html += s.rec.map(item).join(""); n += s.rec.length; }
    tl.innerHTML = html;
    count.textContent = n + " items";
    tickCountdowns();
  }
  function tickCountdowns() {
    $$(".countdown", tl).forEach(function (c) {
      var ms = Math.max(0, new Date(c.getAttribute("data-to")) - new Date());
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, sec = Math.floor(ms / 1e3) % 60;
      c.innerHTML = [[d, "days"], [h, "hours"], [m, "min"], [sec, "sec"]].map(function (x) { return "<div><b>" + String(x[0]).padStart(2, "0") + "</b><span>" + x[1] + "</span></div>"; }).join("");
    });
  }
  setInterval(tickCountdowns, 1000);
  $("#ev-filters").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    filter = b.getAttribute("data-k");
    $$("#ev-filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    render();
  });
  tl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ics]"); if (!b) return;
    var ev = IU.events.filter(function (x) { return x.id === b.getAttribute("data-ics"); })[0];
    var url = URL.createObjectURL(new Blob([ics(ev)], { type: "text/calendar" }));
    var a = document.createElement("a"); a.href = url; a.download = ev.id + ".ics"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    IU.toast("Calendar file created on your device");
  });
  render();
  function fromHash() { var el = location.hash && document.getElementById(location.hash.slice(1)); if (el) { el.scrollIntoView({ block: "center" }); var c = el.querySelector(".card"); if (c) { c.style.outline = "3px solid var(--amber)"; setTimeout(function () { c.style.outline = ""; }, 2400); } } }
  window.addEventListener("hashchange", fromHash);
  setTimeout(fromHash, 60);
})();
