/* Join flow: 4 steps, front-end only. Builds a personal starter plan; nothing is transmitted. */
(function () {
  "use strict";
  var IU = window.IU, $ = IU.$, $$ = IU.$$, esc = IU.esc;
  var form = $("#join"); if (!form) return;
  var step = 0, panels = $$(".step-panel", form), stepper = $$("#stepper li"), back = $("#j-back"), next = $("#j-next");

  $("#j-role").innerHTML = Object.keys(IU.audiences).map(function (k) {
    return '<div class="option"><input type="radio" name="role" id="role-' + k + '" value="' + k + '"><label for="role-' + k + '">' + esc(IU.audiences[k].label) + "<small>" + esc(IU.audiences[k].line) + "</small></label></div>";
  }).join("");
  var times = [["weekly", "Consistent", "Active weekly meetings"], ["flex", "Flexible", "Bi-weekly workshops and panels"], ["casual", "Casual", "Weekend debates and open chats"]];
  $("#j-time").innerHTML = times.map(function (t, i) {
    return '<div class="option"><input type="radio" name="time" id="time-' + t[0] + '" value="' + t[0] + '"' + (i === 1 ? " checked" : "") + '><label for="time-' + t[0] + '">' + t[1] + "<small>" + t[2] + "</small></label></div>";
  }).join("");

  var pre = {};
  IU.shortlist.all().forEach(function (id) { if (id.indexOf("prog:") === 0) pre[id.slice(5)] = 1; else { var o = IU.opportunities.filter(function (x) { return x.id === id; })[0]; if (o && o.programme) pre[o.programme] = 1; } });
  var quiz = IU.store.get("quiz", null); if (quiz && quiz.top) quiz.top.forEach(function (id) { pre[id] = 1; });

  function renderInterests(role) {
    var list = IU.programmes.slice().sort(function (a, b) { return (b.for.indexOf(role) > -1) - (a.for.indexOf(role) > -1); });
    $("#j-interests").innerHTML = list.map(function (p) {
      return '<div class="option"><input type="checkbox" name="int" id="int-' + p.id + '" value="' + p.id + '"' + (pre[p.id] ? " checked" : "") + '><label for="int-' + p.id + '">' + esc(p.name) + "<small>" + esc(p.kicker) + (p.for.indexOf(role) > -1 ? " · suits you" : "") + "</small></label></div>";
    }).join("");
  }
  function val(name) { var i = $('input[name="' + name + '"]:checked', form); return i ? i.value : null; }
  function picked() { return $$('input[name="int"]:checked', form).map(function (i) { return i.value; }); }

  function show(i) {
    step = i;
    panels.forEach(function (p, j) { p.hidden = j !== i; });
    stepper.forEach(function (li, j) { li.classList.toggle("done", j < i); if (j === i) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current"); });
    back.disabled = i === 0;
    next.hidden = i === panels.length - 1;
    next.disabled = i === 0 && !val("role");
    next.innerHTML = (i === 2 ? "Build my plan" : "Next") + ' <span class="arrow" aria-hidden="true">→</span>';
    if (i === 3) { buildPlan(); $("#plan-title").focus(); }
    else { var f = panels[i].querySelector("input"); if (f && i > 0) f.focus(); }
  }
  form.addEventListener("change", function (e) {
    if (e.target.name === "role") { next.disabled = false; renderInterests(e.target.value); }
    if (e.target.name === "int") $("#j-int-err").textContent = "";
  });
  back.addEventListener("click", function () { if (step > 0) show(step - 1); });
  next.addEventListener("click", function () {
    if (step === 0 && !val("role")) return;
    if (step === 1 && !picked().length) { $("#j-int-err").textContent = "Pick at least one programme to try."; return; }
    show(step + 1);
  });

  var planText = "";
  function buildPlan() {
    var role = val("role"), time = val("time") || "flex", ints = picked().map(IU.prog), vol = $("#j-volunteer").checked;
    var name = $("#j-name").value.trim(), city = $("#j-city").value.trim();
    var cad = { weekly: "every week", flex: "every other week", casual: "on weekends when you can" }[time];
    var L = [];
    L.push((name ? name + "'s" : "My") + " InteractUp starter plan" + (city ? " (" + city + ")" : ""));
    L.push("Profile: " + IU.audiences[role].label + " · Time: " + cad);
    L.push("");
    L.push("Day 1  Join the official WhatsApp community and introduce yourself.");
    L.push("Day 2  Do the 30-second speaking warm-up on the home page, twice.");
    ints.slice(0, 4).forEach(function (p, i) {
      L.push("Day " + (3 + i) + "  " + p.name + ": " + firstStep(p) + " (" + p.cadence.toLowerCase() + ", " + p.cost.toLowerCase() + ")");
    });
    if (ints.length > 4) L.push("Later  Also explore: " + ints.slice(4).map(function (p) { return p.name; }).join(", ") + ".");
    if (vol) L.push("Volunteer  Send a volunteering enquiry to +91 83838 48516 and ask about the Core Committee selection round.");
    L.push("");
    L.push("Keep going " + cad + ". You don't have to be great to start, but you have to start to be great.");
    planText = L.join("\n");
    $("#plan-text").textContent = planText;
    var extra = [];
    ints.forEach(function (p) { if (p.channel === "nutrients") extra.push('Mind Nutrients is invite-only: <a class="link" href="' + IU.channels.nutrients.url + '" target="_blank" rel="noopener noreferrer">open the invite form ↗</a>.'); if (p.channel === "pitch") extra.push('Founders: <a class="link" href="' + IU.channels.pitch.url + '" target="_blank" rel="noopener noreferrer">submit your pitch outline ↗</a>.'); });
    if (role === "college" || role === "company") extra.push('Institutions: use the <a class="link" href="partners.html#contact">enquiry builder</a> for the partnerships team.');
    $("#plan-extra").innerHTML = extra.join(" ");
  }
  function firstStep(p) {
    var o = IU.opportunities.filter(function (x) { return x.programme === p.id; })[0];
    return o ? o.steps[0].charAt(0).toLowerCase() + o.steps[0].slice(1) : "ask the admins in the community how to join";
  }
  $("#plan-copy").addEventListener("click", function () { IU.copy(planText, "Plan copied"); });
  $("#plan-dl").addEventListener("click", function () {
    var url = URL.createObjectURL(new Blob([planText], { type: "text/plain" }));
    var a = document.createElement("a"); a.href = url; a.download = "interactup-starter-plan.txt"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });
  IU.join = { role: function (r) { var i = $("#role-" + r); i.checked = true; i.dispatchEvent(new Event("change", { bubbles: true })); }, next: function () { next.click(); }, pick: function (id) { var i = $("#int-" + id); if (i && !i.checked) { i.checked = true; } } };
  renderInterests("student");
  show(0);
})();
