/* Home page: door picker, stats, story scroll, ecosystem grid, 30-second booth, circle quiz, events, FAQ. */
(function () {
  "use strict";
  var IU = window.IU, $ = IU.$, $$ = IU.$$, esc = IU.esc;

  function progCard(p) {
    var c = IU.categories[p.cat].hue;
    return '<article class="card card--link prog-card" style="--c:' + c + '" data-cat="' + p.cat + '">' +
      '<div class="orb" aria-hidden="true">' + p.short + '</div>' +
      '<div class="kicker">' + esc(p.kicker) + '</div>' +
      '<h3><a class="stretched" href="programmes.html#' + p.id + '">' + esc(p.name) + '</a></h3>' +
      '<p>' + esc(p.desc.split(". ")[0].replace(/\.$/, "")) + '.</p>' +
      '<div class="meta"><span class="tag ' + (p.cost === "Free" ? "tag--free" : p.cost === "Invite-only" ? "tag--invite" : "") + '">' + esc(p.cost) + '</span><span class="tag">' + esc(p.cadence) + '</span></div></article>';
  }

  /* Accessible list of orbit moons */
  var ol = $("#orbit-links");
  if (ol) ol.innerHTML = IU.programmes.map(function (p) { return '<a href="programmes.html#' + p.id + '">' + esc(p.name) + '</a>'; }).join(" ");

  /* Door picker: one tap gives a tailored 3-step path */
  var doorPaths = {
    student: [["Warm up in the 30-second booth", "#booth"], ["Join a free weekly fluency batch", "opportunities.html#fluency-batch"], ["Pick up a pan-India live project", "opportunities.html#live-project"]],
    professional: [["Join InteractUp Professionals meetups", "programmes.html#professionals"], ["Teach a topic in Mind Nutrients", "opportunities.html#mind-nutrients-invite"], ["Mentor or volunteer with the NGO", "opportunities.html#core-committee"]],
    founder: [["Submit your idea and find a co-founder", "opportunities.html#pitch"], ["Prototype with Blueprint Syndicate", "programmes.html#blueprint"], ["Test it at InteractUp International", "programmes.html#international"]],
    college: [["Launch an official College Chapter", "opportunities.html#campus-chapter"], ["Estimate a New Delhi immersion", "partners.html#estimator"], ["Bring live projects to campus", "partners.html#colleges"]],
    company: [["Commission a live project or audit", "opportunities.html#corporate-project"], ["Run a branded youth competition", "opportunities.html#branded-competition"], ["Talk to the partnerships team", "partners.html#contact"]]
  };
  var doorFocus = { student: "fluency", professional: "professionals", founder: "startup-group", college: "international", company: "live-projects" };
  var panel = $("#door-panel");
  function setDoor(k) {
    $$("#doors button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-door") === k ? "true" : "false"); });
    panel.innerHTML = "<p>" + esc(IU.audiences[k].line) + "</p><ol>" + doorPaths[k].map(function (s) { return '<li><a class="link" href="' + s[1] + '">' + esc(s[0]) + "</a></li>"; }).join("") + "</ol>";
    if (IU.orbit) IU.orbit.focus(doorFocus[k]);
  }
  if (panel) {
    $$("#doors button").forEach(function (b) { b.addEventListener("click", function () { setDoor(b.getAttribute("data-door")); }); });
    setDoor("student");
  }

  /* Stats */
  var stats = $("#stats");
  if (stats) {
    stats.innerHTML = IU.stats.map(function (s) { return '<div class="stat"><b data-count="' + s.n + '" data-suffix="' + s.suffix + '">' + s.n.toLocaleString("en-IN") + s.suffix + '</b><span>' + esc(s.label) + "</span></div>"; }).join("");
    $$("[data-count]", stats).forEach(function (el) {
      if (!("IntersectionObserver" in window)) return;
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { IU.countUp(el); o.disconnect(); } }, { threshold: 0.5 });
      o.observe(el);
    });
  }

  /* Story: sticky ring follows the active step */
  var steps = $$(".story-step"), arc = $("#story-arc"), num = $("#story-num"), word = $("#story-word");
  var C = 540.35;
  function setStep(i) {
    steps.forEach(function (s, j) { s.classList.toggle("is-active", j === i); });
    if (arc) arc.setAttribute("stroke-dashoffset", String(C - C * (i + 1) / steps.length));
    if (num) num.textContent = "0" + (i + 1);
    if (word) word.textContent = steps[i].getAttribute("data-word");
  }
  if (steps.length && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) setStep(+en.target.getAttribute("data-step")); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { so.observe(s); });
    setStep(0);
  }

  /* Ecosystem grid with category filter */
  var grid = $("#eco-grid"), filt = $("#eco-filters");
  if (grid) {
    var cats = [["all", "All 13"]].concat(Object.keys(IU.categories).map(function (k) { return [k, IU.categories[k].label]; }));
    filt.innerHTML = cats.map(function (c, i) { return '<button class="filter" type="button" data-cat="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + esc(c[1]) + "</button>"; }).join("");
    function renderEco(cat) {
      var list = IU.programmes.filter(function (p) { return cat === "all" || p.cat === cat; });
      grid.innerHTML = list.map(progCard).join("") + (cat === "all" ? '<article class="card cta-card span-rest"><h3>Not sure where to start?</h3><p>Answer three questions and get your best three matches, or build a full starter plan.</p><div class="hero-ctas" style="margin-top:6px"><a class="btn btn--sm" href="index.html#circle">Find my circle</a><a class="btn btn--ghost btn--sm" href="join.html">Build my plan</a></div></article>' : "");
    }
    filt.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", filt).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderEco(b.getAttribute("data-cat"));
    });
    renderEco("all");
  }

  /* 30-second booth */
  var topicEl = $("#booth-topic"), startBtn = $("#booth-start"), topicBtn = $("#booth-topic-btn");
  if (topicEl) {
    var prog = $("#booth-prog"), secEl = $("#booth-sec"), stateEl = $("#booth-state"), box = $("#booth-box");
    var CIRC = 326.73, timer = null, endAt = 0, lastTopic = -1;
    function newTopic() {
      var i; do { i = Math.floor(Math.random() * IU.topics.length); } while (i === lastTopic && IU.topics.length > 1);
      lastTopic = i; topicEl.textContent = "“" + IU.topics[i] + "”";
    }
    function tick() {
      var left = Math.max(0, endAt - Date.now()), s = Math.ceil(left / 1000);
      secEl.textContent = s; prog.setAttribute("stroke-dashoffset", String(CIRC * (1 - left / 30000)));
      if (left <= 0) finish(true);
    }
    function finish(done) {
      clearInterval(timer); timer = null; box.classList.remove("is-live");
      startBtn.textContent = "Go again";
      stateEl.textContent = done ? "well done" : "stopped";
      if (done) IU.toast("30 seconds done. That is how every speaker starts.");
    }
    startBtn.addEventListener("click", function () {
      if (timer) { finish(false); return; }
      
      endAt = Date.now() + 30000; box.classList.add("is-live");
      startBtn.textContent = "Stop"; stateEl.textContent = "speaking";
      prog.setAttribute("stroke-dashoffset", "0"); tick(); timer = setInterval(tick, 200);
    });
    topicBtn.addEventListener("click", newTopic);
    newTopic();
    IU.booth = { topic: newTopic, start: function () { startBtn.click(); } };
  }

  /* Find-your-circle quiz (questions adapted from InteractUp's own matcher) */
  var quiz = $("#quiz");
  if (quiz) {
    var Q = [
      { id: "profile", q: "Where are you right now?", o: [
        ["ug", "Undergraduate student", "Any stream or discipline"], ["pg", "Postgraduate or specialised degree", "Any field"],
        ["founder", "Early-stage founder", "Or about to start up"], ["pro", "Working professional", "Any industry"], ["creative", "Writer, actor or artist", "Creative first"]] },
      { id: "goal", q: "What do you most want to get better at?", o: [
        ["speak", "Speaking, stage fear and fluency", ""], ["brand", "Personal branding and networks", ""], ["friends", "Wellbeing, support and real friends", ""],
        ["solve", "Problem-solving and real casework", ""], ["pitch", "Pitching startups and raising funds", ""]] },
      { id: "time", q: "How much time can you give each week?", o: [
        ["weekly", "Consistent", "Active weekly meetings"], ["flex", "Flexible", "Bi-weekly workshops and panels"], ["casual", "Casual", "Weekend debates and open chats"]] }
    ];
    var W = {
      profile: { ug: { "core-community": 2, fluency: 1, "live-projects": 1 }, pg: { "mind-nutrients": 2, "live-projects": 1, "linkedin-branding": 1 }, founder: { "startup-group": 3, blueprint: 2 }, pro: { professionals: 3, "mind-nutrients": 1 }, creative: { theatre: 3, "connect-circle": 1 } },
      goal: { speak: { fluency: 3, theatre: 1, "core-community": 1 }, brand: { "linkedin-branding": 3, inspiretalk: 1, professionals: 1 }, friends: { "connect-circle": 3, social: 2 }, solve: { "live-projects": 3, "mind-nutrients": 2 }, pitch: { "startup-group": 3, blueprint: 2, international: 1 } },
      time: { weekly: { fluency: 1, "mind-nutrients": 1, "startup-group": 1 }, flex: { inspiretalk: 1, "linkedin-branding": 1, international: 1 }, casual: { "connect-circle": 1, "core-community": 1, theatre: 1 } }
    };
    var why = { fluency: "Free, 4-person batches", "mind-nutrients": "Teach to learn", "live-projects": "Real field work", "startup-group": "Pitch and match", blueprint: "Prototype fast", professionals: "Referrals and circles", theatre: "Voice and presence", "connect-circle": "Real friendships", social: "Give back", "linkedin-branding": "Get seen", inspiretalk: "Learn from leaders", "core-community": "Compete and grow", international: "Go global" };
    var answers = {}, cur = 0, stepsBox = $("#quiz-steps"), bar = $("#quiz-bar"), back = $("#quiz-back"), next = $("#quiz-next"), result = $("#quiz-result"), nav = $("#quiz-nav");
    stepsBox.innerHTML = Q.map(function (q, i) {
      return '<fieldset data-q="' + i + '"' + (i ? " hidden" : "") + '><legend>' + (i + 1) + ". " + esc(q.q) + '</legend><div class="options">' +
        q.o.map(function (o) { var id = q.id + "-" + o[0]; return '<div class="option"><input type="radio" name="' + q.id + '" id="' + id + '" value="' + o[0] + '"><label for="' + id + '">' + esc(o[1]) + (o[2] ? "<small>" + esc(o[2]) + "</small>" : "") + "</label></div>"; }).join("") +
        "</div></fieldset>";
    }).join("");
    function show(i) {
      cur = i;
      $$("fieldset", stepsBox).forEach(function (f, j) { f.hidden = j !== i; });
      bar.style.width = (i / Q.length * 100) + "%";
      back.disabled = i === 0;
      next.disabled = !answers[Q[i].id];
      next.innerHTML = (i === Q.length - 1 ? "See my matches" : "Next") + ' <span class="arrow" aria-hidden="true">→</span>';
    }
    quiz.addEventListener("change", function (e) {
      if (e.target.name) { answers[e.target.name] = e.target.value; next.disabled = false; }
    });
    back.addEventListener("click", function () { if (cur > 0) show(cur - 1); });
    next.addEventListener("click", function () {
      if (!answers[Q[cur].id]) return;
      if (cur < Q.length - 1) { show(cur + 1); var f = $('fieldset[data-q="' + cur + '"] input', stepsBox); if (f) f.focus(); }
      else finishQuiz();
    });
    function finishQuiz() {
      var score = {};
      Object.keys(answers).forEach(function (k) { var w = W[k][answers[k]] || {}; Object.keys(w).forEach(function (p) { score[p] = (score[p] || 0) + w[p]; }); });
      var top = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; }).slice(0, 3).map(IU.prog);
      bar.style.width = "100%";
      stepsBox.hidden = true; nav.hidden = true; result.hidden = false;
      result.innerHTML = '<p class="eyebrow">Your matches</p><h3>Start with these three.</h3><div class="match-list">' +
        top.map(function (p) { return '<a class="match" href="programmes.html#' + p.id + '"><span class="orb" style="--c:' + IU.categories[p.cat].hue + '" aria-hidden="true">' + p.short + '</span><span><b>' + esc(p.name) + "</b><span>" + esc(p.kicker) + '</span></span><span class="why">' + esc(why[p.id] || "") + "</span></a>"; }).join("") +
        '</div><div class="hero-ctas" style="margin-top:8px"><a class="btn btn--sm" href="join.html">Turn this into a plan <span class="arrow" aria-hidden="true">→</span></a><button class="btn btn--ghost btn--sm" type="button" id="quiz-restart">Restart</button></div>';
      result.focus();
      IU.store.set("quiz", { answers: answers, top: top.map(function (p) { return p.id; }) });
      $("#quiz-restart").addEventListener("click", function () {
        answers = {}; $$("input", stepsBox).forEach(function (i) { i.checked = false; });
        stepsBox.hidden = false; nav.hidden = false; result.hidden = true; show(0);
      });
    }
    IU.quiz = { answer: function (name, val) { var i = $("#" + name + "-" + val); if (i) { i.checked = true; answers[name] = val; next.disabled = false; } }, next: function () { next.click(); } };
    show(0);
  }

  /* Next events */
  var ne = $("#next-events");
  if (ne) {
    var now = new Date();
    var upcoming = IU.events.filter(function (e) { return e.kind !== "past" && !e.placeholder && (!e.end || new Date(e.end) >= now); }).slice(0, 3);
    ne.innerHTML = upcoming.map(function (e) {
      return '<article class="card card--link"><span class="tag">' + esc(e.tag) + '</span><h3 style="margin-top:14px"><a class="stretched" href="events.html#' + e.id + '">' + esc(e.title) + '</a></h3><p>' + esc(e.label) + "</p></article>";
    }).join("");
  }

  /* FAQ */
  var faq = $("#faq");
  if (faq) faq.innerHTML = IU.faqs.map(function (f, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("");
})();
