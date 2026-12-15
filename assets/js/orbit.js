/* "Ecosystem orbit": a hand-written 3D point globe (canvas 2D, no libraries).
   - ~900 points on a sphere = the community; travelling pulses = connections between campuses.
   - 13 moons on three tilted rings = the 13 initiatives, coloured by category.
   - Drag (mouse or touch) to spin, hover to read, click a moon to open its programme.
   - Respects prefers-reduced-motion, pauses when off-screen or the tab is hidden. */
(function () {
  "use strict";
  var IU = window.IU;
  var canvas = document.getElementById("orbit");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var caption = document.getElementById("orbit-caption");
  var W = 0, H = 0, DPR = 1, R = 1, CX = 0, CY = 0, F = 1;
  var yaw = 0.6, pitch = -0.32, vYaw = IU.reduced ? 0 : 0.0016, vPitch = 0;
  var auto = IU.reduced ? 0 : 0.0016;
  var running = false, visible = true, t0 = performance.now(), last = t0;
  var hover = -1, spotlight = 0, spotT = 0, drag = null;
  var light = document.documentElement.getAttribute("data-theme") === "light";

  /* Sphere points (Fibonacci lattice) */
  var N = window.innerWidth < 700 ? 520 : 900, pts = [];
  var GA = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = GA * i;
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r, Math.random()]);
  }
  /* Hubs and arcs */
  var hubs = [];
  for (var h = 0; h < 46; h++) hubs.push(pts[Math.floor(Math.random() * N)]);
  var arcs = [];
  for (var a = 0; a < 26; a++) {
    var p = hubs[Math.floor(Math.random() * hubs.length)], q = hubs[Math.floor(Math.random() * hubs.length)];
    if (p !== q) arcs.push({ p: p, q: q, off: Math.random(), sp: 0.08 + Math.random() * 0.12 });
  }

  /* Rings and moons */
  var rings = [
    { r: 1.42, incl: 0.42, node: 0.0, speed: 0.10 },
    { r: 1.7, incl: -0.62, node: 1.2, speed: -0.07 },
    { r: 1.98, incl: 0.2, node: 2.3, speed: 0.05 }
  ];
  var progs = IU.programmes;
  var moons = progs.map(function (p, i) {
    var ring = i % 3, idxOnRing = Math.floor(i / 3), countOnRing = Math.ceil((progs.length - ring) / 3);
    return { p: p, ring: ring, phase: (idxOnRing / countOnRing) * Math.PI * 2 + ring * 0.7, color: IU.categories[p.cat].hue, sx: 0, sy: 0, s: 1, z: 0 };
  });

  function ringPoint(ring, ang) {
    var x = Math.cos(ang) * ring.r, y = 0, z = Math.sin(ang) * ring.r;
    var ci = Math.cos(ring.incl), si = Math.sin(ring.incl);
    var y2 = y * ci - z * si, z2 = y * si + z * ci;
    var cn = Math.cos(ring.node), sn = Math.sin(ring.node);
    return [x * cn + z2 * sn, y2, -x * sn + z2 * cn];
  }
  var cy_, sy_, cp_, sp_;
  function setRot() { cy_ = Math.cos(yaw); sy_ = Math.sin(yaw); cp_ = Math.cos(pitch); sp_ = Math.sin(pitch); }
  function project(v, out) {
    var x = v[0] * cy_ + v[2] * sy_, z = -v[0] * sy_ + v[2] * cy_;
    var y = v[1] * cp_ - z * sp_, z2 = v[1] * sp_ + z * cp_;
    var s = F / (F - z2);
    out[0] = CX + x * R * s; out[1] = CY + y * R * s; out[2] = z2; out[3] = s;
    return out;
  }
  function slerp(a, b, t) {
    var d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    var om = Math.acos(Math.max(-1, Math.min(1, d)));
    if (om < 1e-3) return a;
    var so = Math.sin(om), k1 = Math.sin((1 - t) * om) / so, k2 = Math.sin(t * om) / so, lift = 1 + Math.sin(Math.PI * t) * 0.18;
    return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    R = Math.min(W, H) * 0.19; CX = W / 2; CY = H * 0.45; F = 7;
    if (!running) draw(performance.now());
  }

  var tmp = [0, 0, 0, 0], tmp2 = [0, 0, 0, 0];
  function draw(now) {
    var t = (now - t0) / 1000;
    setRot();
    ctx.clearRect(0, 0, W, H);
    var dotRGB = light ? "76,29,149" : "221,214,254";

    // glow
    var g = ctx.createRadialGradient(CX, CY, R * 0.2, CX, CY, R * 1.6);
    g.addColorStop(0, light ? "rgba(139,92,246,0.16)" : "rgba(139,92,246,0.28)");
    g.addColorStop(1, "rgba(139,92,246,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // ring back halves
    drawRings(t, -1);

    // sphere points
    for (var i = 0; i < pts.length; i++) {
      project(pts[i], tmp);
      var depth = (tmp[2] + 1) / 2; // 0 back .. 1 front
      var tw = IU.reduced ? 1 : 0.75 + 0.25 * Math.sin(t * 2 + pts[i][3] * 12);
      ctx.fillStyle = "rgba(" + dotRGB + "," + (0.08 + depth * 0.62) * tw + ")";
      var sz = (0.6 + depth * 1.3) * tmp[3];
      ctx.fillRect(tmp[0] - sz / 2, tmp[1] - sz / 2, sz, sz);
    }
    // hubs
    for (var hh = 0; hh < hubs.length; hh++) {
      project(hubs[hh], tmp);
      if (tmp[2] < -0.1) continue;
      ctx.fillStyle = light ? "rgba(4,120,87,0.9)" : "rgba(52,211,153,0.95)";
      ctx.beginPath(); ctx.arc(tmp[0], tmp[1], 2.2 * tmp[3], 0, 6.283); ctx.fill();
    }
    // arcs with travelling pulses
    ctx.lineWidth = 1;
    for (var k = 0; k < arcs.length; k++) {
      var arc = arcs[k], prev = null;
      ctx.beginPath();
      for (var s = 0; s <= 24; s++) {
        var v = slerp(arc.p, arc.q, s / 24); project(v, tmp);
        if (tmp[2] < -0.05) { prev = null; continue; }
        if (prev) ctx.lineTo(tmp[0], tmp[1]); else ctx.moveTo(tmp[0], tmp[1]);
        prev = true;
      }
      ctx.strokeStyle = light ? "rgba(109,40,217,0.18)" : "rgba(196,181,253,0.16)"; ctx.stroke();
      if (!IU.reduced) {
        var u = (t * arc.sp + arc.off) % 1; project(slerp(arc.p, arc.q, u), tmp);
        if (tmp[2] > -0.05) {
          ctx.fillStyle = light ? "rgba(180,83,9,0.95)" : "rgba(253,230,138,0.95)";
          ctx.beginPath(); ctx.arc(tmp[0], tmp[1], 2.3 * tmp[3], 0, 6.283); ctx.fill();
        }
      }
    }
    // ring front halves
    drawRings(t, 1);

    // moons, depth-sorted
    moons.forEach(function (m) {
      var ring = rings[m.ring];
      var ang = m.phase + (IU.reduced ? 0 : t * ring.speed);
      project(ringPoint(ring, ang), tmp2);
      m.sx = tmp2[0]; m.sy = tmp2[1]; m.z = tmp2[2]; m.s = tmp2[3];
    });
    var order = moons.slice().sort(function (a, b) { return a.z - b.z; });
    order.forEach(function (m) {
      var idx = moons.indexOf(m), active = idx === hover || (hover < 0 && idx === spotlight);
      var rad = (active ? 13 : 9) * m.s, alpha = 0.45 + 0.55 * Math.max(0, Math.min(1, (m.z + 2) / 3));
      ctx.globalAlpha = alpha;
      if (active) { ctx.fillStyle = m.color; ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.arc(m.sx, m.sy, rad * 2.1, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.fillStyle = m.color; ctx.beginPath(); ctx.arc(m.sx, m.sy, rad, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#120d2a"; ctx.font = "800 " + Math.round(rad * 0.82) + "px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(m.p.short, m.sx, m.sy + 0.5);
      ctx.globalAlpha = 1;
      if (active) label(m);
    });
  }
  function label(m) {
    var txt = m.p.name;
    ctx.font = "700 13px system-ui, sans-serif";
    var w = ctx.measureText(txt).width + 22, x = Math.min(Math.max(m.sx - w / 2, 6), W - w - 6), y = m.sy - 13 * m.s - 34;
    if (y < 6) y = m.sy + 18 * m.s;
    ctx.fillStyle = light ? "rgba(255,255,255,0.95)" : "rgba(18,16,41,0.92)";
    ctx.strokeStyle = m.color; ctx.lineWidth = 1.5;
    roundRect(x, y, w, 26, 13); ctx.fill(); ctx.stroke();
    ctx.fillStyle = light ? "#17132e" : "#f3f1ff"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(txt, x + 11, y + 13.5);
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function drawRings(t, side) {
    rings.forEach(function (ring) {
      ctx.beginPath(); var started = false;
      for (var s = 0; s <= 96; s++) {
        project(ringPoint(ring, (s / 96) * Math.PI * 2), tmp);
        var front = tmp[2] >= 0;
        if ((side > 0) !== front) { started = false; continue; }
        if (started) ctx.lineTo(tmp[0], tmp[1]); else { ctx.moveTo(tmp[0], tmp[1]); started = true; }
      }
      ctx.strokeStyle = light ? "rgba(109,40,217," + (side > 0 ? 0.35 : 0.14) + ")" : "rgba(196,181,253," + (side > 0 ? 0.32 : 0.12) + ")";
      ctx.lineWidth = side > 0 ? 1.2 : 1; ctx.setLineDash(side > 0 ? [] : [3, 5]); ctx.stroke(); ctx.setLineDash([]);
    });
  }

  function setCaption(i) {
    if (!caption || i < 0) return;
    var p = moons[i].p;
    caption.innerHTML = "<strong>" + IU.esc(p.name) + "</strong><span>" + IU.esc(p.kicker) + " · " + IU.esc(IU.categories[p.cat].label) + "</span>";
  }

  function loop(now) {
    if (!running) return;
    var dt = Math.min(50, now - last); last = now;
    if (!drag) {
      vYaw += (auto - vYaw) * 0.02; vPitch *= 0.94;
      yaw += vYaw * dt / 16.7; pitch = Math.max(-1.1, Math.min(1.1, pitch + vPitch * dt / 16.7));
    }
    spotT += dt;
    if (hover < 0 && spotT > 3200) { spotT = 0; spotlight = (spotlight + 1) % moons.length; setCaption(spotlight); }
    draw(now);
    requestAnimationFrame(loop);
  }
  function start() { if (IU.reduced) { draw(performance.now()); return; } if (running || !visible || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
  function stop() { running = false; }

  /* Interaction */
  function pos(e) { var r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function hit(x, y) {
    var best = -1, bd = 22 * 22;
    moons.forEach(function (m, i) { var dx = m.sx - x, dy = m.sy - y, d = dx * dx + dy * dy; if (d < bd && m.z > -1.2) { bd = d; best = i; } });
    return best;
  }
  canvas.addEventListener("pointerdown", function (e) {
    var p = pos(e); drag = { x: p[0], y: p[1], sx: p[0], sy: p[1], moved: false, id: e.pointerId };
    canvas.classList.add("is-dragging");
    if (e.pointerType === "mouse") canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", function (e) {
    var p = pos(e);
    if (drag) {
      var dx = p[0] - drag.x, dy = p[1] - drag.y;
      if (Math.abs(p[0] - drag.sx) + Math.abs(p[1] - drag.sy) > 6) drag.moved = true;
      if (e.pointerType !== "mouse" && Math.abs(p[1] - drag.sy) > Math.abs(p[0] - drag.sx) * 1.2) return; // let vertical page scroll win on touch
      yaw += dx * 0.008; pitch = Math.max(-1.1, Math.min(1.1, pitch + dy * 0.006));
      vYaw = dx * 0.008; vPitch = dy * 0.003; drag.x = p[0]; drag.y = p[1];
      if (!running) draw(performance.now());
    } else {
      var hIdx = hit(p[0], p[1]);
      if (hIdx !== hover) { hover = hIdx; canvas.style.cursor = hover > -1 ? "pointer" : ""; if (hover > -1) setCaption(hover); if (!running) draw(performance.now()); }
    }
  });
  function endDrag(e) {
    if (!drag) return;
    var p = pos(e), wasClick = !drag.moved;
    drag = null; canvas.classList.remove("is-dragging");
    if (wasClick) { var i = hit(p[0], p[1]); if (i > -1) location.href = "programmes.html#" + moons[i].p.id; }
  }
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", function () { drag = null; canvas.classList.remove("is-dragging"); });
  canvas.addEventListener("pointerleave", function () { if (!drag) { hover = -1; canvas.style.cursor = ""; } });

  /* Programmatic control (used by the hero door picker and the demo video) */
  IU.orbit = {
    focus: function (id) { var i = moons.findIndex(function (m) { return m.p.id === id; }); if (i > -1) { spotlight = i; spotT = 0; setCaption(i); if (!running) draw(performance.now()); } },
    spin: function (v) { vYaw = v; }
  };

  document.addEventListener("iu:theme", function (e) { light = e.detail === "light"; if (!running) draw(performance.now()); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); else stop(); }).observe(canvas);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  window.addEventListener("resize", resize);
  resize(); setCaption(0); start();
})();
