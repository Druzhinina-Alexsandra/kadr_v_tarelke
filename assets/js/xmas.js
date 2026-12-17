/* Зимнее оформление: включается автоматически с 1 декабря по 31 января каждый год.
   Проверка вида вне сезона: добавьте к адресу ?xmas=1 (выключить: ?xmas=0). Решение запоминается на время сессии.
   Элементы: сугробы с сосульками, гирлянды-бахрома, флажки, редкие снежинки, «заморозка» при долгом простое,
   анимация перехода между страницами. Все слои неинтерактивные (pointer-events: none). */
(function () {
  const root = document.documentElement;
  if (!root.classList.contains("xmas")) return;
  const body = document.body;
  body.classList.add("xmas");
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";
  const R = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
  const sv = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  /* палитра ТЗ */
  const C = { bistre: "#210100", garnet: "#8C0902", indian: "#B14A36", gold: "#E6A341", butter: "#FECE79", bone: "#E6E0D6", olive: "#6B6F4E", midnight: "#1C2430", tobacco: "#8A5A2B", merlot: "#4B1E23" };
  let seed = 7; const sr = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const sR = (a, b) => a + sr() * (b - a);

  /* ---------- верх страницы: флажки, бахрома, сугробы ---------- */
  const top = el("div", "xm-top xm-enter", body); top.setAttribute("aria-hidden", "true");
  const flagsBox = el("div", "xm-flags", top), fringe = el("div", "xm-fringe", top), drift = el("div", "xm-drift", top);
  let lastW = 0;

  function buildTop() {
    const W = Math.max(320, root.clientWidth), small = W < 768;
    lastW = W; flagsBox.innerHTML = ""; fringe.innerHTML = ""; drift.innerHTML = "";
    seed = 11;
    /* флажки: гирлянда из вымпелов, провисающая между опорами */
    const seg = Math.max(180, Math.min(420, W / (small ? 2 : 4))), sag = small ? 22 : 36, y0 = small ? 26 : 34, fw = small ? 17 : 24, fh = small ? 22 : 32;
    const svg = sv("svg", { width: W, height: y0 + sag + fh + 10, viewBox: "0 0 " + W + " " + (y0 + sag + fh + 10) }, flagsBox);
    const cols = [C.garnet, C.gold, C.olive, C.indian, C.butter, C.tobacco, C.midnight];
    let ci = 0;
    for (let x0 = -seg / 3; x0 < W; x0 += seg) {
      const x1 = x0 + seg, xm = (x0 + x1) / 2, cy = y0 + sag * 2;
      sv("path", { d: "M" + x0 + " " + y0 + " Q" + xm + " " + cy + " " + x1 + " " + y0, fill: "none", stroke: C.bistre, "stroke-opacity": ".35", "stroke-width": "1.3" }, svg);
      const n = Math.max(4, Math.round(seg / (fw + 8)));
      for (let k = 1; k < n; k++) {
        const t = k / n, mt = 1 - t;
        const x = mt * mt * x0 + 2 * mt * t * xm + t * t * x1, y = mt * mt * y0 + 2 * mt * t * cy + t * t * y0;
        const dx = 2 * mt * (xm - x0) + 2 * t * (x1 - xm), dy = 2 * mt * (cy - y0) + 2 * t * (y0 - cy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
        const g = sv("g", { transform: "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ")" }, svg);
        const f = sv("path", { class: "xm-flag", d: "M" + (-fw / 2) + " 0H" + (fw / 2) + "V" + fh + "L0 " + (fh - 9) + "L" + (-fw / 2) + " " + fh + "Z", fill: cols[ci++ % cols.length], "fill-opacity": ".55" }, g);
        f.style.animationDelay = (-sR(0, 4)).toFixed(2) + "s";
        if (ci % 4 === 0) sv("path", { d: "M0 7 L2 12 L7 12 L3 15 L4.500 20 L0 17 L-4.500 20 L-3 15 L-7 12 L-2 12Z", fill: C.butter, "fill-opacity": ".7", transform: "scale(" + (small ? .6 : .85) + ")" }, g);
      }
    }
    /* бахрома из огоньков */
    const step = small ? 34 : 46, lights = [C.butter, C.gold, "#FF9A6B", C.bone, "#F6D27A"];
    let idx = 0;
    for (let x = 12; x < W; x += step + sR(-6, 10)) {
      const len = sR(small ? 22 : 30, small ? 52 : 80), s = el("div", "xm-s", fringe);
      s.style.left = x.toFixed(0) + "px"; s.style.height = len.toFixed(0) + "px";
      for (let y = 10; y < len; y += 15) {
        const b = el("i", "xm-b", s); b.style.top = y + "px"; b.style.setProperty("--c", pick(lights)); b.style.setProperty("--i", String(idx++));
        el("u", "xm-h", b); el("u", "xm-k", b);
      }
    }
    /* сугробы: плавные холмы с сосульками снизу */
    const n = Math.max(6, Math.round(W / (small ? 90 : 120))), unit = 100 / n;
    for (let i = -1; i <= n; i++) {
      const g = el("div", "xm-g", drift), h = sR(small ? 22 : 30, small ? 34 : 50), w = unit * 1.75;
      g.style.left = (i * unit - unit * 0.35).toFixed(2) + "%"; g.style.width = w.toFixed(2) + "%"; g.style.height = h.toFixed(0) + "px"; g.style.zIndex = String(i + 2);
      g.style.setProperty("--d", (Math.abs(i - n / 2) * 0.03 + sR(0, 0.18)).toFixed(2) + "s");
      g.style.setProperty("--dx", sR(-60, 60).toFixed(0) + "px"); g.style.setProperty("--r", sR(-40, 40).toFixed(0) + "deg");
      el("span", "xm-lobe", g);
      const ic = Math.random() < .5 ? 2 : 3;
      for (let k = 0; k < ic; k++) {
        const u = (k + 0.6 + sR(0, .5)) / (ic + .2), uu = (u - .5) * 2, yb = h * Math.sqrt(Math.max(0, 1 - uu * uu)) - 5;
        const c = el("span", "xm-ic", g); c.style.left = (u * 100).toFixed(1) + "%"; c.style.top = yb.toFixed(0) + "px";
        c.style.height = sR(small ? 10 : 14, small ? 24 : 40).toFixed(0) + "px"; c.style.width = sR(5, 9).toFixed(0) + "px";
      }
    }
  }
  buildTop();
  setTimeout(() => top.classList.remove("xm-enter"), 1700);
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (Math.abs(root.clientWidth - lastW) > 40) buildTop(); }, 250); });

  /* ---------- фоновые украшения секций (по мотивам утверждённых референсов) ---------- */
  function branch(flip) {
    const w = 300, h = 190, s = sv("svg", { viewBox: "0 0 " + w + " " + h, class: "xm-art xm-branch" + (flip ? " flip" : "") });
    seed = flip ? 31 : 17;
    const pts = []; for (let t = 0; t <= 1.001; t += 0.05) pts.push([w - 8 - t * (w - 20), 10 + Math.sin(t * 2.2) * 26 + t * 60]);
    sv("path", { d: "M" + pts.map(p => p[0].toFixed(0) + " " + p[1].toFixed(0)).join(" L"), fill: "none", stroke: C.tobacco, "stroke-width": "3", "stroke-linecap": "round", opacity: ".8" }, s);
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i], [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px);
      [-1, 1].forEach(sd => { for (let k = 0; k < 2; k++) { const aa = a + sd * (0.9 + sR(0, .5)), L = sR(14, 28); sv("path", { d: "M" + x.toFixed(1) + " " + y.toFixed(1) + " l" + (Math.cos(aa) * L).toFixed(1) + " " + (Math.sin(aa) * L).toFixed(1), stroke: C.olive, "stroke-width": "1.8", "stroke-linecap": "round", fill: "none" }, s); } });
    }
    [[3, 46, C.garnet, 11, 0], [8, 70, C.gold, 9, 1], [12, 38, C.bone, 8, 2], [16, 58, C.indian, 10, 0]].forEach(([pi, len, col, r, kind]) => {
      const [x, y] = pts[pi];
      sv("path", { d: "M" + x.toFixed(0) + " " + y.toFixed(0) + " v" + len, stroke: C.bistre, "stroke-opacity": ".5", "stroke-width": "1", fill: "none" }, s);
      const cy = y + len + r; sv("rect", { x: (x - 3.5).toFixed(0), y: (y + len - 3).toFixed(0), width: 7, height: 5, fill: C.gold }, s);
      if (kind === 1) { sv("path", { d: "M" + x.toFixed(0) + " " + (cy - r) + " q" + (r * 0.9) + " " + r + " 0 " + (r * 2.2) + " q" + (-r * 0.9) + " " + (-r) + " 0 " + (-r * 2.2) + "Z", fill: col }, s); }
      else { sv("circle", { cx: x.toFixed(0), cy: cy.toFixed(0), r, fill: col }, s); sv("path", { d: "M" + (x - r + 2).toFixed(0) + " " + (cy - 2) + " q" + (r - 2) + " 5 " + (2 * r - 4) + " 0", stroke: kind === 2 ? C.garnet : C.bone, "stroke-width": "1.6", fill: "none", opacity: ".85" }, s); if (kind === 0) sv("circle", { cx: x.toFixed(0), cy: cy.toFixed(0), r: 3, fill: C.butter }, s); }
    });
    return s;
  }
  function star8(cls) {
    const s = sv("svg", { viewBox: "-110 -110 220 220", class: "xm-art " + cls }), p = [];
    for (let i = 0; i < 16; i++) { const a = Math.PI * i / 8, r = i % 2 ? 36 : 104; p.push((Math.sin(a) * r).toFixed(1) + "," + (-Math.cos(a) * r).toFixed(1)); }
    sv("polygon", { points: p.join(" "), fill: "currentColor" }, s); return s;
  }
  function flake(cls) {
    const s = sv("svg", { viewBox: "-110 -110 220 220", class: "xm-art " + cls }), g = sv("g", { stroke: "currentColor", "stroke-width": "9", "stroke-linecap": "square", fill: "none" }, s);
    for (let i = 0; i < 6; i++) { const r = sv("g", { transform: "rotate(" + i * 60 + ")" }, g); sv("path", { d: "M0 0V-100M0 -60L-24 -84M0 -60L24 -84M0 -34L-18 -52M0 -34L18 -52" }, r); }
    return s;
  }
  function fir(cls) {
    const s = sv("svg", { viewBox: "0 0 160 200", class: "xm-art " + cls });
    sv("polygon", { points: "80,8 112,70 98,70 128,126 108,126 144,186 16,186 52,126 32,126 62,70 48,70", fill: "currentColor" }, s);
    sv("rect", { x: 70, y: 186, width: 20, height: 12, fill: "currentColor" }, s);
    sv("path", { d: "M80 -2l3 8 8 3-8 3-3 8-3-8-8-3 8-3z", fill: C.gold }, s);
    [[60, 80], [100, 98], [70, 138], [108, 150], [50, 168]].forEach(([x, y]) => sv("circle", { cx: x, cy: y, r: 4, fill: C.butter, opacity: ".9" }, s));
    return s;
  }
  function sparkle(cls) { const s = sv("svg", { viewBox: "0 0 40 40", class: "xm-art xm-tw " + cls }); sv("path", { d: "M20 1C21.5 13 27 18.5 39 20 27 21.500 21.500 27 20 39 18.500 27 13 21.500 1 20 13 18.500 18.500 13 20 1Z", fill: C.gold }, s); return s; }


  /* ---------- пара еловых веток с гирляндой, бантик, блёстки (по сторонам плашек) и отдельные украшения по картинке 4 ---------- */
  const LCOL = [C.butter, C.gold, "#F4A58A", C.bone];
  function needles(g, P0, Pc, P1, sign, n) {
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1), x = (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * Pc[0] + t * t * P1[0], y = (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * Pc[1] + t * t * P1[1];
      const L = 11 * (1 - t * 0.45) + 3;
      [-1, 1].forEach(d => sv("path", { d: "M" + x.toFixed(1) + " " + y.toFixed(1) + " l" + (L * 0.8).toFixed(1) + " " + (d * L * 0.7).toFixed(1), stroke: C.olive, "stroke-width": "2.2", "stroke-linecap": "round", fill: "none" }, g));
    }
  }
  function bowSvg(g, cx, cy, k) {
    k = k || 1;
    sv("path", { d: "M" + cx + " " + cy + " q" + (-12 * k) + " " + (-11 * k) + " " + (-14 * k) + " " + (-1 * k) + " q" + (2 * k) + " " + (11 * k) + " " + (14 * k) + " " + (1 * k) + "Z", fill: C.garnet }, g);
    sv("path", { d: "M" + cx + " " + cy + " q" + (12 * k) + " " + (-11 * k) + " " + (14 * k) + " " + (-1 * k) + " q" + (-2 * k) + " " + (11 * k) + " " + (-14 * k) + " " + (1 * k) + "Z", fill: C.garnet }, g);
    sv("path", { d: "M" + cx + " " + cy + " l" + (-6 * k) + " " + (13 * k) + " M" + cx + " " + cy + " l" + (6 * k) + " " + (13 * k), stroke: C.indian, "stroke-width": 3 * k, "stroke-linecap": "round", fill: "none" }, g);
    sv("circle", { cx, cy, r: 3.2 * k, fill: C.gold }, g);
  }
  function single(kind) {
    const s = sv("svg", { viewBox: "0 0 60 70", class: "xm-art xm-one" });
    if (kind === "bell") {
      sv("path", { d: "M30 14c-10 0-15 9-15 20 0 8-3 12-6 15h42c-3-3-6-7-6-15 0-11-5-20-15-20z", fill: C.gold }, s);
      sv("path", { d: "M22 22c-3 4-4 9-4 14", stroke: C.butter, "stroke-width": "3", "stroke-linecap": "round", fill: "none" }, s);
      sv("path", { d: "M8 49h44", stroke: C.tobacco, "stroke-width": "3", "stroke-linecap": "round" }, s);
      sv("circle", { cx: 30, cy: 55, r: 5, fill: C.tobacco }, s);
      [[-1], [1]].forEach(([d]) => sv("path", { d: "M30 12q" + d * 14 + " -12 " + d * 24 + " 2", stroke: C.olive, "stroke-width": "3", fill: "none", "stroke-linecap": "round" }, s));
      bowSvg(s, 30, 12, .8);
    } else if (kind === "bow") {
      bowSvg(s, 30, 28, 1.7);
    } else if (kind === "holly") {
      [[-1, 0], [1, 0]].forEach(([d]) => sv("path", { d: "M30 34c" + d * 6 + " -14 " + d * 22 + " -16 " + d * 26 + " -2 -8 2 -8 8 -12 10 -4 -4 -10 -2 -14 -8z", fill: C.olive }, s));
      sv("path", { d: "M30 34c-2 8-14 12-24 10 4-8 12-12 24-10z", fill: "#5C6041" }, s);
      [[26, 38], [34, 40], [30, 46]].forEach(([x, y]) => sv("circle", { cx: x, cy: y, r: 4.6, fill: C.garnet }, s));
    } else if (kind === "bauble") {
      sv("path", { d: "M30 4v14", stroke: C.bistre, "stroke-opacity": ".5", "stroke-width": "1.5" }, s);
      sv("rect", { x: 25, y: 16, width: 10, height: 7, rx: 1.5, fill: C.gold }, s);
      sv("circle", { cx: 30, cy: 42, r: 19, fill: C.garnet }, s);
      sv("path", { d: "M14 42q16 12 32 0", stroke: C.butter, "stroke-width": "2.4", fill: "none" }, s);
      sv("path", { d: "M20 32q3-8 12-9", stroke: "#fff", "stroke-opacity": ".55", "stroke-width": "3", "stroke-linecap": "round", fill: "none" }, s);
    } else {
      sv("path", { d: "M8 60Q30 30 54 10", stroke: C.tobacco, "stroke-width": "2.6", fill: "none", "stroke-linecap": "round" }, s);
      needles(s, [8, 60], [30, 30], [54, 10], 1, 7);
      sv("circle", { cx: 28, cy: 36, r: 4.5, fill: C.gold }, s); sv("circle", { cx: 40, cy: 24, r: 4, fill: C.garnet }, s);
      sv("path", { d: "M50 40l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z", fill: C.gold, class: "xm-tw" }, s);
    }
    return s;
  }
  /* пушистая еловая ветка: густая хвоя, гирлянда, игрушки и бантик; o = {bow, t, balls, seed} */
  const GREENS = ["#3F4A33", "#55603F", "#6B6F4E", "#7F8A5C"];
  function fluffy(o) {
    const s = sv("svg", { viewBox: "0 0 260 120", class: "xm-art xm-brsvg" });
    seed = o.seed || 7;
    const P0 = [6, 40], Pc = [120, 78], P1 = [254, 44];
    const at = t => { const u = 1 - t; return [u * u * P0[0] + 2 * u * t * Pc[0] + t * t * P1[0], u * u * P0[1] + 2 * u * t * Pc[1] + t * t * P1[1]]; };
    const ang = t => { const u = 1 - t, dx = 2 * u * (Pc[0] - P0[0]) + 2 * t * (P1[0] - Pc[0]), dy = 2 * u * (Pc[1] - P0[1]) + 2 * t * (P1[1] - Pc[1]); return Math.atan2(dy, dx); };
    sv("path", { d: "M" + P0 + " Q" + Pc + " " + P1, stroke: C.tobacco, "stroke-width": "6", fill: "none", "stroke-linecap": "round" }, s);
    [[0, 34, 3.6, 1], [1, 28, 3.2, .8], [2, 20, 2.8, .6]].forEach(([layer, len, w, dens]) => {
      const g = sv("g", { stroke: GREENS[layer + (layer === 2 ? 1 : 0)], "stroke-width": w, "stroke-linecap": "round", fill: "none" }, s);
      const N = Math.round(30 * dens);
      for (let i = 0; i <= N; i++) {
        const t = i / N, [x, y] = at(t), a0 = ang(t), L = len * (1 - .5 * t) + 6;
        for (let k = 0; k < 6; k++) {
          const sgn = k % 2 ? 1 : -1, a = a0 + sgn * (.5 + sR(0, 1.05)) , l = L * sR(.6, 1.05);
          sv("path", { d: "M" + x.toFixed(1) + " " + y.toFixed(1) + " l" + (Math.cos(a) * l).toFixed(1) + " " + (Math.sin(a) * l).toFixed(1) }, g);
        }
      }
    });
    /* гирлянда: нить и огоньки с мерцанием */
    const wire = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12, [x, y] = at(t); wire.push((i ? "L" : "M") + x.toFixed(1) + " " + (y + 6 + Math.sin(t * 18) * 7).toFixed(1)); }
    sv("path", { d: wire.join(" "), stroke: C.bistre, "stroke-opacity": ".45", "stroke-width": "1.1", fill: "none" }, s);
    for (let i = 1; i <= 9; i++) {
      const t = i / 10, [x, y] = at(t), yy = (y + 6 + Math.sin(t * 18) * 7).toFixed(1), col = LCOL[(i + (o.seed || 0)) % 4], dl = (i * -.47).toFixed(2) + "s";
      sv("circle", { cx: x.toFixed(1), cy: yy, r: 6.5, fill: col, class: "xm-lh", style: "animation-delay:" + dl }, s);
      sv("circle", { cx: x.toFixed(1), cy: yy, r: 2.6, fill: col, class: "xm-lk", style: "animation-delay:" + dl }, s);
    }
    /* ёлочные шары */
    const BC = [C.garnet, C.gold, "#B14A36", C.bone, C.midnight || "#2d3a56"];
    (o.balls || [.3, .55, .8]).forEach((t, i) => {
      const [x, y] = at(t), yy = y + 15 + (i % 2) * 5, col = BC[(i + (o.seed || 0)) % BC.length];
      sv("path", { d: "M" + x.toFixed(1) + " " + (y + 4).toFixed(1) + " V" + (yy - 10).toFixed(1), stroke: C.bistre, "stroke-opacity": ".5", "stroke-width": "1" }, s);
      sv("rect", { x: (x - 3.5).toFixed(1), y: (yy - 13).toFixed(1), width: 7, height: 5, rx: 1, fill: C.gold }, s);
      sv("circle", { cx: x.toFixed(1), cy: yy.toFixed(1), r: 10, fill: col }, s);
      sv("path", { d: "M" + (x - 5.5).toFixed(1) + " " + (yy - 3).toFixed(1) + " q2.5 -5 7 -5.5", stroke: "#fff", "stroke-opacity": ".6", "stroke-width": "2.2", "stroke-linecap": "round", fill: "none" }, s);
    });
    const [bx, by] = at(o.bow == null ? .18 : o.bow);
    bowSvg(s, bx, by + 2, 1.6);
    sv("path", { d: "M215 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z", fill: C.butter, class: "xm-tw", style: "animation-delay:-1.3s" }, s);
    return s;
  }
  /* ёлочные шары с рисунком вместо плюсиков в вопросах (цвет и свечение задаёт --bc в CSS) */
  function ball(i) {
    const s = sv("svg", { viewBox: "0 0 40 52", class: "xm-ball", "aria-hidden": "true" });
    const id = "bg" + i + "_" + Math.floor(Math.random() * 1e6);
    const defs = sv("defs", {}, s), cp = sv("clipPath", { id }, defs); sv("circle", { cx: 20, cy: 32, r: 17 }, cp);
    const rg = sv("radialGradient", { id: id + "r", cx: ".35", cy: ".3", r: ".8" }, defs);
    sv("stop", { offset: "0", "stop-color": "#fff", "stop-opacity": ".55" }, rg); sv("stop", { offset: ".45", "stop-color": "#fff", "stop-opacity": "0" }, rg); sv("stop", { offset: "1", "stop-color": "#000", "stop-opacity": ".28" }, rg);
    /* петля и колпачок-держатель */
    sv("path", { d: "M20 9V6.5a3.6 3.6 0 1 1 3.6 3.6", stroke: C.gold, "stroke-width": "1.6", fill: "none", "stroke-linecap": "round" }, s);
    sv("rect", { x: 14.5, y: 9, width: 11, height: 7, rx: 1.6, fill: C.gold }, s);
    sv("path", { d: "M16 11.5h8M16 13.8h8", stroke: "#8a5a10", "stroke-opacity": ".55", "stroke-width": ".9" }, s);
    sv("circle", { cx: 20, cy: 32, r: 17, style: "fill:var(--bc)" }, s);
    const g = sv("g", { "clip-path": "url(#" + id + ")", fill: "none", stroke: "#fff", "stroke-opacity": ".92", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
    const k = i % 6;
    if (k === 0) { /* олень */
      sv("path", { d: "M15 28l-4-7m4 7l-1-6m1 6l-5-2M25 28l4-7m-4 7l1-6m-1 6l5-2", "stroke-width": "1.4" }, g);
      sv("path", { d: "M14.5 28 20 41l5.5-13q-5.5-2.6-11 0z", fill: "#fff", "fill-opacity": ".92", stroke: "none" }, g);
      sv("circle", { cx: 20, cy: 40, r: 2.3, fill: "#C4322A", stroke: "none" }, g);
      sv("circle", { cx: 17.5, cy: 31.5, r: 1, fill: "#210100", stroke: "none" }, g); sv("circle", { cx: 22.5, cy: 31.5, r: 1, fill: "#210100", stroke: "none" }, g);
    } else if (k === 1 || k === 4) { /* точки и кривые линии */
      [26, 33, 40].forEach((y, r) => sv("path", { d: "M2 " + y + "q4.5-5 9 0t9 0 9 0 9 0", "stroke-opacity": r % 2 ? ".6" : ".95" }, g));
      [[8, 22], [20, 21], [32, 22], [14, 30], [26, 30], [8, 37], [20, 36], [32, 37], [14, 44], [26, 44]].forEach(([x, y]) => sv("circle", { cx: x, cy: y, r: 1.5, fill: "#fff", stroke: "none" }, g));
    } else if (k === 2 || k === 5) { /* снежинки */
      const fl = (cx, cy, r) => { for (let a = 0; a < 3; a++) { const t = a * Math.PI / 3, dx = Math.cos(t) * r, dy = Math.sin(t) * r; sv("path", { d: "M" + (cx - dx).toFixed(1) + " " + (cy - dy).toFixed(1) + "L" + (cx + dx).toFixed(1) + " " + (cy + dy).toFixed(1) }, g);
        [-1, 1].forEach(sg => { const bx = cx + dx * .62 * sg, by = cy + dy * .62 * sg; sv("path", { d: "M" + bx.toFixed(1) + " " + by.toFixed(1) + "l" + (Math.cos(t + 1) * r * .3 * sg).toFixed(1) + " " + (Math.sin(t + 1) * r * .3 * sg).toFixed(1) + "M" + bx.toFixed(1) + " " + by.toFixed(1) + "l" + (Math.cos(t - 1) * r * .3 * sg).toFixed(1) + " " + (Math.sin(t - 1) * r * .3 * sg).toFixed(1) }, g); }); } };
      fl(20, 32, k === 2 ? 11 : 8); if (k === 5) { fl(9, 41, 4.5); fl(31, 24, 4.5); }
    } else { /* ёлочка с шариками */
      sv("path", { d: "M20 20l-7 9h4l-6 8h18l-6-8h4z", fill: "#fff", "fill-opacity": ".92", stroke: "none" }, g);
      sv("path", { d: "M20 37v4", stroke: "#fff", "stroke-width": "2" }, g);
      [[16, 36], [24, 36], [20, 27]].forEach(([x, y], j) => sv("circle", { cx: x, cy: y, r: 1.3, fill: ["#C4322A", C.gold, "#4C7FB8"][j], stroke: "none" }, g));
    }
    sv("circle", { cx: 20, cy: 32, r: 17, fill: "url(#" + id + "r)" }, s);
    sv("path", { d: "M11 26q2-6 8-8", stroke: "#fff", "stroke-opacity": ".7", "stroke-width": "2", "stroke-linecap": "round", fill: "none" }, s);
    return s;
  }
  function balls() { document.querySelectorAll(".acc-i button").forEach((b, i) => { if (!b.querySelector(".xm-ball")) b.appendChild(ball(i)); }); }
  function lay(host, side, o) {
    if (!host || host.querySelector(":scope > .xm-br." + side)) return;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const d = el("span", "xm-br " + side, host); d.setAttribute("aria-hidden", "true"); d.appendChild(fluffy(o));
  }
  function corners() {
    const three = document.querySelectorAll(".hero .three > .tk");
    if (three.length === 3) { lay(three[0], "l", { seed: 3, bow: .16 }); lay(three[2], "r", { seed: 5, bow: .16 }); lay(three[1], "c", { seed: 9, bow: .5, balls: [.22, .5, .78] }); }
    document.querySelectorAll(".pform, .q-form").forEach((f, i) => { lay(f, "l", { seed: 2 + i, bow: .16 }); lay(f, "r", { seed: 6 + i, bow: .16, balls: [.25, .5, .75] }); });
  }
  function singles(box, k) {
    const kinds = ["bell", "bow", "holly", "bauble", "sprig"], pos = [["right:4%", "top:40%"], ["left:3%", "top:55%"], ["right:7%", "bottom:6%"], ["left:6%", "top:8%"]];
    [0, 1].forEach(j => {
      const o = single(kinds[(k * 2 + j) % kinds.length]), p = pos[(k + j * 2) % pos.length];
      o.setAttribute("style", p[0] + ";" + p[1]); box.appendChild(o);
    });
  }

  function decorate() {
    corners(); balls();
    if (innerWidth < 768) return;
    let blocks = Array.from(document.querySelectorAll("main .hero, main .sec"));
    if (!blocks.length) { const m = document.querySelector("main") || document.querySelector(".ticket"); if (m) blocks = [m]; }
    blocks.forEach((b, k) => {
      if (getComputedStyle(b).position === "static") b.style.position = "relative";
      const box = el("div", "xm-bg", b); box.setAttribute("aria-hidden", "true");
      const m = k % 4;
      if (b.classList.contains("hero")) { box.appendChild(star8("xm-s8 a")); box.appendChild(flake("xm-fl b")); box.appendChild(sparkle("xm-sp c")); }
      else if (m === 1) { box.appendChild(branch(false)); box.appendChild(sparkle("xm-sp d")); }
      else if (m === 2) { box.appendChild(fir("xm-fir e")); box.appendChild(flake("xm-fl f")); }
      else if (m === 3) { el("div", "xm-stripes", box); box.appendChild(branch(true)); }
      else { box.appendChild(star8("xm-s8 g")); box.appendChild(sparkle("xm-sp h")); box.appendChild(fir("xm-fir i")); }
      singles(box, k);
    });
    corners();
  }
  decorate();

  /* ---------- редкие снежинки + метель при заморозке ---------- */
  let L = 0, freezing = false, t0 = 0;
  const frost = el("div", "xm-frost", body), bank = el("div", "xm-bank", body);
  frost.setAttribute("aria-hidden", "true"); bank.setAttribute("aria-hidden", "true");
  (function () {
    const s = sv("svg", { viewBox: "0 0 1440 140", preserveAspectRatio: "none" }, bank);
    sv("path", { d: "M0 140V60C60 30 120 24 190 44S320 76 400 46 540 8 620 34 760 80 850 50 1000 6 1090 30 1230 76 1310 46 1400 24 1440 36V140Z", fill: "#fff" }, s);
    sv("path", { d: "M0 140V96C80 70 150 66 230 86S380 110 470 84 610 52 700 76 850 116 940 90 1090 56 1180 78 1330 112 1440 84V140Z", fill: "#DDE9F4" }, s);
    const f = sv("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none" }, frost);
    f.setAttribute("class", "xm-fx");
    [[0, 0, 1, 1], [100, 0, -1, 1], [0, 100, 1, -1], [100, 100, -1, -1]].forEach(([x, y, sx, sy]) => {
      const g = sv("g", { transform: "translate(" + x + " " + y + ") scale(" + sx + " " + sy + ")", stroke: "#fff", fill: "none", "stroke-linecap": "round", "stroke-opacity": ".75" }, f);
      seed = 5 + x + y;
      for (let i = 0; i < 9; i++) { const a = sR(0.05, 1.5), len = sR(10, 30); const x1 = Math.cos(a) * len, y1 = Math.sin(a) * len; sv("path", { d: "M0 0L" + x1.toFixed(1) + " " + y1.toFixed(1) + "M" + (x1 * .5).toFixed(1) + " " + (y1 * .5).toFixed(1) + "l" + (Math.cos(a + .7) * len * .35).toFixed(1) + " " + (Math.sin(a + .7) * len * .35).toFixed(1) + "M" + (x1 * .5).toFixed(1) + " " + (y1 * .5).toFixed(1) + "l" + (Math.cos(a - .7) * len * .35).toFixed(1) + " " + (Math.sin(a - .7) * len * .35).toFixed(1), "stroke-width": "0.35", "vector-effect": "non-scaling-stroke" }, g); }
    });
  })();

  const cv = el("canvas", "xm-snow", body); cv.setAttribute("aria-hidden", "true");
  const ctx = cv.getContext("2d"); let W = 0, H = 0; const flakes = [];
  const base = () => Math.max(5, Math.min(12, Math.round(W / 130)));
  const mk = init => ({ x: R(0, W), y: init ? R(0, H) : R(-30, -4), r: R(1.4, 3.4), vy: R(16, 34), ph: R(0, 6.28), sw: R(8, 22), a: R(.45, .85) });
  function size() { W = innerWidth; H = innerHeight; cv.width = W; cv.height = H; }
  size(); addEventListener("resize", size);
  for (let i = 0; i < base(); i++) flakes.push(mk(true));
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (freezing) L = Math.min(1, (now - t0) / 45000);
    frost.style.opacity = freezing ? (L * .95).toFixed(3) : "";
    if (freezing) bank.style.transform = "translateY(" + ((1 - L) * 100).toFixed(1) + "%)";
    const want = base() + Math.round(L * 55); while (flakes.length < want) flakes.push(mk(false));
    ctx.clearRect(0, 0, W, H);
    const wind = L * 110;
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i]; f.ph += dt * 1.2; f.y += f.vy * dt * (1 + L); f.x += (Math.sin(f.ph) * f.sw * dt) + wind * dt * (0.4 + f.r / 4);
      if (f.y > H + 6 || f.x > W + 10) { if (flakes.length > want) { flakes.splice(i, 1); continue; } Object.assign(f, mk(false)); if (wind > 20) { f.x = R(-40, W * .6); } }
      ctx.globalAlpha = f.a; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1; requestAnimationFrame(loop);
  }
  if (!RM) requestAnimationFrame(loop); else cv.style.display = "none";

  /* ---------- заморозка при долгом простое и таяние по касанию ---------- */
  const FREEZE_AFTER = (+new URLSearchParams(location.search).get("xfreeze") || 90) * 1000;
  let idle;
  function arm() { clearTimeout(idle); if (RM) return; idle = setTimeout(startFreeze, FREEZE_AFTER); }
  function startFreeze() { freezing = true; t0 = performance.now(); frost.classList.remove("xm-melt"); bank.classList.remove("xm-melt"); frost.style.display = "block"; bank.style.display = "block"; bank.style.transform = "translateY(100%)"; root.classList.add("xm-cold"); }
  function melt() {
    if (!freezing && L === 0) return;
    freezing = false; L = 0; root.classList.remove("xm-cold");
    frost.classList.add("xm-melt"); bank.classList.add("xm-melt"); frost.style.opacity = ""; bank.style.transform = "";
    for (let i = 0; i < 16; i++) {
      const d = el("i", "xm-drop", body); d.style.left = R(2, 98).toFixed(1) + "%"; d.style.setProperty("--dl", R(0, .35).toFixed(2) + "s"); d.style.setProperty("--dh", R(40, 90).toFixed(0) + "vh");
      setTimeout(() => d.remove(), 1700);
    }
    setTimeout(() => { if (!freezing) { frost.style.display = "none"; bank.style.display = "none"; frost.classList.remove("xm-melt"); bank.classList.remove("xm-melt"); } }, 1100);
    arm();
  }
  frost.style.display = "none"; bank.style.display = "none";
  addEventListener("pointerdown", melt, { capture: true, passive: true });
  arm();
  window.KADR_XMAS = { freeze: startFreeze, melt, rebuild: buildTop };

  /* ---------- переход между страницами: сугробы осыпаются вниз ---------- */
  const norm = p => p.replace(/index\.html$/, "").replace(/\/$/, "");
  let leaving = false;
  function crumble(go) {
    leaving = true;
    const fx = el("div", "xm-fixed", body); fx.setAttribute("aria-hidden", "true");
    const clone = drift.cloneNode(true); clone.classList.add("xm-leave"); fx.appendChild(clone);
    drift.style.visibility = "hidden";
    const W2 = innerWidth;
    for (let i = 0; i < 46; i++) {
      const p = el("i", "xm-clump", fx), s = R(5, 15);
      p.style.left = R(0, W2).toFixed(0) + "px"; p.style.top = R(6, 44).toFixed(0) + "px"; p.style.width = p.style.height = s.toFixed(1) + "px";
      p.style.setProperty("--dl", R(0, .3).toFixed(2) + "s"); p.style.setProperty("--du", R(.55, 1).toFixed(2) + "s"); p.style.setProperty("--dx", R(-50, 50).toFixed(0) + "px");
    }
    setTimeout(go, 850);
  }
  document.addEventListener("click", e => {
    if (RM || leaving || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    let u; try { u = new URL(a.href, location.href); } catch (_) { return; }
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return;
    if (norm(u.pathname) === norm(location.pathname) && u.search === location.search) return;
    e.preventDefault(); crumble(() => { location.href = a.href; });
  });
  addEventListener("pageshow", ev => { if (ev.persisted) { leaving = false; drift.style.visibility = ""; document.querySelectorAll(".xm-fixed").forEach(n => n.remove()); top.classList.add("xm-enter"); setTimeout(() => top.classList.remove("xm-enter"), 1700); } });
})();
