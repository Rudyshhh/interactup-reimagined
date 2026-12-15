/* Partners page: immersion cohort estimator and the client-side enquiry builder. */
(function () {
  "use strict";
  var IU = window.IU, $ = IU.$;
  var RATE = 3000; // published starting rate, INR per student per day
  var s = $("#est-students"), d = $("#est-days");
  function inr(n) { return "₹" + n.toLocaleString("en-IN"); }
  function est() {
    var st = +s.value, dy = +d.value;
    $("#est-students-out").textContent = st; $("#est-days-out").textContent = dy;
    $("#est-total").textContent = inr(st * dy * RATE);
    $("#est-per").textContent = inr(dy * RATE) + " per student for " + dy + " days";
  }
  if (s) { s.addEventListener("input", est); d.addEventListener("input", est); est(); }
  IU.estimate = function (st, dy) { s.value = st; d.value = dy; est(); };

  var form = $("#enquiry");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var org = $("#en-org"), err = $("#en-org-err");
    if (!org.value.trim()) { org.setAttribute("aria-invalid", "true"); err.textContent = "Please add your institution or company name."; org.focus(); return; }
    org.removeAttribute("aria-invalid"); err.textContent = "";
    var lines = ["Hello InteractUp partnerships team,", "",
      "I am writing about: " + $("#en-type").value + ".",
      "Organisation: " + org.value.trim() + ($("#en-role").value.trim() ? " (" + $("#en-role").value.trim() + ")" : ""),
      $("#en-city").value.trim() ? "City: " + $("#en-city").value.trim() : "",
      $("#en-when").value.trim() ? "Preferred timing: " + $("#en-when").value.trim() : ""];
    if ($("#en-type").value.indexOf("Immersion") > -1 && s) lines.push("Indicative cohort: " + s.value + " students for " + d.value + " days.");
    if ($("#en-notes").value.trim()) lines.push("", $("#en-notes").value.trim());
    lines.push("", "Could you share the next steps and a tailored proposal?", "Thank you.");
    $("#en-text").textContent = lines.filter(function (l, i, a) { return l !== "" || a[i - 1] !== ""; }).join("\n");
    $("#en-out").hidden = false;
    $("#en-copy").focus();
  });
  var copyBtn = $("#en-copy");
  if (copyBtn) copyBtn.addEventListener("click", function () { IU.copy($("#en-text").textContent, "Enquiry copied. Paste it into WhatsApp."); });
})();
