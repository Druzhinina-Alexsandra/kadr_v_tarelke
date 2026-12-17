/* Главная: выбор зала, фильма, даты, сеанса, стола и количества гостей. Всё условное, без сервера. */
(function () {
  const D = window.KADR_DATA; if (!D) return;
  const $ = s => document.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const st = { hall: "big", film: null, date: null, time: null, table: null, guests: null, month: 0 };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const minDate = new Date(today); minDate.setDate(minDate.getDate() + 1);

  const MONTHS = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
  const hallsEl = $("#halls"), filmsEl = $("#films"), calBox = $("#cal-box"), calGrid = $("#cal-grid"), sessBox = $("#sess-box"), chips = $("#chips"),
    planWrap = $("#plan-wrap"), guestBox = $("#guest-box"), sumEl = $("#summary"), goEl = $("#go"), wl = $("#waitlist");
  const unit = () => D.HALLS[st.hall].price;
  const filmById = id => D.FILMS.find(f => f.id === id);

  function renderHalls() {
    hallsEl.innerHTML = "";
    Object.entries(D.HALLS).forEach(([k, h]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "hall"; b.setAttribute("aria-pressed", k === st.hall);
      b.innerHTML = "<b>" + h.name + "</b><span>" + h.cap + " мест · пакет «" + h.pack + "»</span><small>" + D.fmt(h.price) + " с гостя (взрослый)</small>";
      b.onclick = () => { st.hall = k; st.table = null; st.guests = null; renderHalls(); renderPlan(true); update(); };
      hallsEl.appendChild(b);
    });
  }
  function renderFilms() {
    filmsEl.innerHTML = "";
    D.FILMS.forEach(f => {
      const b = document.createElement("button"); b.type = "button"; b.className = "film"; b.setAttribute("aria-pressed", st.film === f.id);
      const when = st.film === f.id && st.date ? " — " + D.ruDate(st.date) : "";
      b.innerHTML = "<img class='poster' src='assets/img/posters/" + f.id + ".jpg' alt='Афиша: " + f.name + "' width='48' height='64' loading='lazy'><span class='ft'><b>" + f.name + when + "</b><small class='num'>" + f.min + " мин · вечер целиком " + Math.floor(D.slotMin(f) / 60) + " ч " + (D.slotMin(f) % 60) + " мин" + (st.film === f.id && st.time ? " · сеанс " + st.time : "") + "</small></span><span class='price num'>" + D.fmt(unit()) + "<br><small style='font-weight:400'>детский " + D.fmt(unit() * (1 - D.CHILD_DISCOUNT)) + "</small></span>";
      b.onclick = () => { if (st.film !== f.id) { st.film = f.id; st.date = null; st.time = null; st.table = null; st.guests = null; const m = firstShowMonth(f); st.month = m; }
        calBox.hidden = false; renderFilms(); renderCal(); renderChips(); renderPlan(); update(); calBox.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
      filmsEl.appendChild(b);
    });
  }
  function firstShowMonth() { return 0; }

  function renderCal() {
    const f = filmById(st.film); if (!f) { calBox.hidden = true; return; }
    const base = new Date(today.getFullYear(), today.getMonth() + st.month, 1);
    $("#cal-title").textContent = MONTHS[base.getMonth()] + " " + base.getFullYear();
    $("#cal-prev").disabled = st.month <= 0; $("#cal-next").disabled = st.month >= 2;
    calGrid.innerHTML = "";
    ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].forEach(d => { const e = document.createElement("div"); e.className = "dow"; e.textContent = d; calGrid.appendChild(e); });
    const lead = (base.getDay() + 6) % 7;
    for (let i = 0; i < lead; i++) calGrid.appendChild(document.createElement("div"));
    const n = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= n; d++) {
      const dt = new Date(base.getFullYear(), base.getMonth(), d), iso = D.iso(dt), b = document.createElement("button");
      b.type = "button"; b.className = "day"; b.textContent = d;
      const ss = dt >= minDate ? D.sessions(f, iso) : [];
      if (ss.length) {
        const left = ss.reduce((s, t) => s + D.seatsLeft(st.hall, f.id, iso, t), 0);
        const full = left === 0;
        b.classList.add(full ? "full" : "show"); b.setAttribute("aria-label", d + " " + MONTHS[dt.getMonth()] + (full ? ", мест нет" : ", есть показ"));
        if (st.date === iso) b.classList.add("sel");
        b.onclick = () => pickDate(iso, ss, full);
      } else { b.disabled = true; b.setAttribute("aria-label", d + ", показа нет"); }
      calGrid.appendChild(b);
    }
  }
  function pickDate(iso, ss, full) {
    st.date = iso; st.table = null; st.guests = null;
    const f = filmById(st.film);
    st.time = ss.length === 1 ? ss[0] : null;
    if (!full) { const ok = ss.filter(t => D.seatsLeft(st.hall, f.id, iso, t) > 0); if (ok.length === 1) st.time = ok[0]; }
    if (full) { st.time = null; wl.hidden = false; $("#wl-info").textContent = f.name + ", " + D.ruDate(iso) + ", " + ss.join(" / ") + ", " + D.fmt(unit()) + " — свободных столов нет."; }
    else wl.hidden = true;
    renderFilms(); renderCal(); renderChips(); renderPlan(true); update();
  }
  function renderChips() {
    const f = filmById(st.film);
    if (!f || !st.date || !wl.hidden) { sessBox.hidden = true; return; }
    const ss = D.sessions(f, st.date); sessBox.hidden = false; chips.innerHTML = "";
    ss.forEach(t => {
      const left = D.seatsLeft(st.hall, f.id, st.date, t);
      const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.setAttribute("aria-pressed", st.time === t); b.disabled = left === 0;
      b.innerHTML = t + (left === 0 ? " <small>мест нет</small>" : ""); b.onclick = () => { st.time = t; st.table = null; st.guests = null; renderChips(); renderFilms(); renderPlan(true); update(); };
      chips.appendChild(b);
    });
  }

  function svg(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  let skelTimer;
  function renderPlan(skeleton) {
    clearTimeout(skelTimer);
    const ready = st.film && st.date && st.time;
    if (!ready) { planWrap.innerHTML = "<p class='note' style='padding:30px 18px;text-align:center'>Выберите фильм, дату и сеанс, чтобы увидеть свободные столы.</p>"; return; }
    if (skeleton && !matchMedia("(prefers-reduced-motion: reduce)").matches) { planWrap.innerHTML = "<div class='plan-skel' aria-hidden='true'></div>"; skelTimer = setTimeout(drawPlan, 300); } else drawPlan();
  }
  function drawPlan() {
    const hall = D.HALLS[st.hall], busy = D.busyMap(st.hall, st.film, st.date, st.time);
    const OFF = 60, H = Math.max(...hall.tables.map(t => t[1])) + OFF + 80 + 40 + (st.hall === "big" ? 20 : 0);
    planWrap.innerHTML = "";
    const s = svg("svg", { viewBox: "0 0 800 " + H, class: "plan", role: "group", "aria-label": "План: " + hall.name });
    const defs = svg("defs", {}, s), p = svg("pattern", { id: "hatch", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    svg("rect", { width: 8, height: 8, fill: "#cfcfcf" }, p); svg("rect", { width: 3, height: 8, fill: "#6b6b6b" }, p);
    svg("rect", { x: 0, y: 0, width: 800, height: H, fill: "#fffaf0", stroke: "#3a2a20", "stroke-width": 1 }, s);
    svg("rect", { x: 300, y: 10, width: 200, height: 20, fill: "#3a2a20" }, s);
    const tx = svg("text", { x: 400, y: 24, "text-anchor": "middle", style: "fill:#fff" }, s); tx.textContent = "экран";
    [[40, 10], [730, 10]].forEach(([x, y]) => { svg("rect", { x, y, width: 30, height: 40, fill: "#d8c9a8", stroke: "#3a2a20" }, s); const t = svg("text", { x: x + 15, y: y + 24, "text-anchor": "middle" }, s); t.textContent = "АС"; });
    [[10, H - 40], [730, H - 40]].forEach(([x, y]) => { svg("rect", { x, y, width: 60, height: 30, fill: "none", stroke: "#3a2a20", "stroke-dasharray": "4 3" }, s); const t = svg("text", { x: x + 30, y: y + 19, "text-anchor": "middle" }, s); t.textContent = "выход"; });
    hall.tables.forEach(([cx, top0, n], i) => {
      const top = top0 + OFF, w = n === 2 ? 80 : n === 3 ? 108 : 136, x = cx - w / 2, num = i + 1, isBusy = busy[i], sel = st.table === num;
      const g = svg("g", { class: "tbl" + (isBusy ? " busy" : "") + (sel ? " sel" : ""), role: "button", tabindex: isBusy ? -1 : 0, "aria-pressed": sel, "aria-disabled": isBusy, "aria-label": "Стол " + num + ", " + n + " " + (n === 4 ? "места" : n === 2 ? "места" : "места") + ", " + (isBusy ? "занято" : "свободно") }, s);
      svg("rect", { class: "t-body", x, y: top + 14, width: w, height: 52, rx: 0 }, g);
      /* стулья только с нижней стороны: край стола, обращённый к экрану (верхний), свободен */
      for (let j = 0; j < n; j++) svg("rect", { class: "t-chair", x: x + (w / (n + 1)) * (j + 1) - 11, y: top + 68, width: 22, height: 11 }, g);
      const t = svg("text", { x: cx, y: top + 45, "text-anchor": "middle" }, g); t.textContent = num;
      if (sel) { const c = svg("text", { x: x + w - 12, y: top + 30, "text-anchor": "middle", style: "fill:#2a1700;font-size:16px" }, g); c.textContent = "✓"; }
      if (!isBusy) {
        const pick = () => { st.table = num; st.guests = n; renderPlan(); update(); };
        g.addEventListener("click", pick);
        g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      }
    });
    planWrap.appendChild(s);
  }

  function update() {
    const f = filmById(st.film), hall = D.HALLS[st.hall], t = st.table ? hall.tables[st.table - 1] : null;
    guestBox.hidden = !t;
    if (t) {
      const [lo, hi] = D.GUEST_RANGE[t[2]]; st.guests = Math.min(hi, Math.max(lo, st.guests || t[2]));
      $("#g-val").textContent = st.guests; $("#g-minus").disabled = st.guests <= lo; $("#g-plus").disabled = st.guests >= hi;
      $("#g-hint").textContent = "Стол на " + t[2] + ": можно указать от " + lo + " до " + hi + " гостей.";
    }
    const ready = f && st.date && st.time && t && st.guests;
    if (!ready) {
      sumEl.innerHTML = "<p class='note' style='margin:0'>Выберите зал, фильм, дату, сеанс, стол и количество гостей.</p>";
      goEl.setAttribute("aria-disabled", "true"); goEl.removeAttribute("href"); return;
    }
    const sum = unit() * st.guests;
    sumEl.innerHTML = "<dl><dt>Зал</dt><dd>" + hall.name + " (пакет «" + hall.pack + "»)</dd><dt>Фильм</dt><dd>" + f.name + "</dd><dt>Дата и время</dt><dd>" + D.ruDate(st.date) + ", " + st.time + "</dd><dt>Стол</dt><dd>№" + st.table + ", " + t[2] + " места</dd><dt>Гости</dt><dd>" + st.guests + "</dd><div class='tot num'>" + st.guests + " гост. × " + D.fmt(unit()) + " = " + D.fmt(sum) + "</div></dl><p class='child-note'>Детский билет (до 12 лет включительно) дешевле на 25%: состав гостей указывается в анкете.</p>";
    const q = new URLSearchParams({ hall: st.hall, film: f.id, date: st.date, time: st.time, table: st.table, seats: t[2], guests: st.guests });
    goEl.href = "booking.html?" + q.toString(); goEl.removeAttribute("aria-disabled");
  }

  $("#cal-prev").onclick = () => { st.month = Math.max(0, st.month - 1); renderCal(); };
  $("#cal-next").onclick = () => { st.month = Math.min(2, st.month + 1); renderCal(); };
  $("#g-minus").onclick = () => { st.guests--; update(); };
  $("#g-plus").onclick = () => { st.guests++; update(); };
  goEl.addEventListener("click", e => { if (goEl.getAttribute("aria-disabled") === "true") e.preventDefault(); });
  /* расписание по дням недели */
  const weekEl = $("#week");
  if (weekEl) {
    const names = { 1: "Понедельник", 2: "Вторник", 3: "Среда", 4: "Четверг", 5: "Пятница", 6: "Суббота", 0: "Воскресенье" };
    weekEl.innerHTML = "<table><thead><tr><th>День</th><th>Сеансы (начало – конец вечера, затем уборка)</th></tr></thead><tbody>" +
      [1, 2, 3, 4, 5, 6, 0].map(d => "<tr><th scope='row'>" + names[d] + "</th><td>" + D.daySchedule(d).map(x => "<span class='ws'><b>" + x.start + "</b> " + x.film.name + " <small>до " + x.end + ", уборка до " + x.cleanEnd + "</small></span>").join("") + "</td></tr>").join("") + "</tbody></table>";
  }
  renderHalls(); renderFilms(); renderPlan(); update();
})();
