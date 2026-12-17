/* Карточки пакетов, превью сертификата (обе стороны) и заявка. Цены условные: цена пакета на 1 гостя × 2. */
(function () {
  const D = window.KADR_DATA; if (!D) return;
  const $ = s => document.querySelector(s);
  const SITE = "druzhinina-alexsandra.github.io/kadr_v_tarelke";
  const ADDR1 = "г. Ростов-на-Дону, мкр. Северный,", ADDR2 = "бул. Комарова, рядом со зданием 23/37";
  let uid = 0;

  function film(d, w, id, flip) {
    return '<path class="fw-band" d="' + d + '" stroke-width="' + w + '" style="stroke:#8C1A12"/>' +
      '<path class="fw-perf" d="' + d + '" stroke-width="' + w + '" style="stroke:#FBF3E3;stroke-dasharray:2.4 3.6"/>' +
      '<path class="fw-core" d="' + d + '" stroke-width="' + (w - 3.6) + '" style="stroke:#8C1A12"/>' +
      '<path class="fw-frame" d="' + d + '" stroke-width="' + (w - 6.4) + '" style="stroke:rgba(255,255,255,.22);stroke-dasharray:9 3"/>';
  }
  function shell(inner, key) {
    const m = "m" + key + (uid++);
    let holes = "";
    for (let y = 10; y < 210; y += 14) holes += '<circle cx="0" cy="' + y + '" r="3.6" fill="#000"/><circle cx="100" cy="' + y + '" r="3.6" fill="#000"/>';
    return '<svg class="cert-svg" viewBox="0 0 100 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Макет сертификата" preserveAspectRatio="xMidYMid meet">' +
      '<defs><mask id="' + m + '"><rect width="100" height="210" fill="#fff"/>' + holes + '</mask></defs>' +
      '<g mask="url(#' + m + ')"><rect width="100" height="210" fill="#FBF3E3"/>' +
      '<rect x="4" y="4" width="92" height="202" fill="none" stroke="#8C1A12" stroke-width=".5" stroke-dasharray="1.4 1.6"/>' +
      '<rect x="6.5" y="6.5" width="87" height="197" fill="none" stroke="#8C1A12" stroke-width=".35"/>' +
      '<g>' + film("M -8 34 C 6 26 12 12 30 -4", 10) + film("M 108 176 C 92 186 90 200 74 216", 10) + '</g>' +
      inner + '</g></svg>';
  }
  const sp = (x, y, s, d) => '<path class="c-spark" style="animation-delay:' + (d || 0) + 's" fill="#8A7A3C" d="M' + x + ' ' + (y - s) + 'C' + (x + s * .1) + ' ' + (y - s * .3) + ' ' + (x + s * .3) + ' ' + (y - s * .1) + ' ' + (x + s) + ' ' + y + ' ' + (x + s * .3) + ' ' + (y + s * .1) + ' ' + (x + s * .1) + ' ' + (y + s * .3) + ' ' + x + ' ' + (y + s) + ' ' + (x - s * .1) + ' ' + (y + s * .3) + ' ' + (x - s * .3) + ' ' + (y + s * .1) + ' ' + (x - s) + ' ' + y + ' ' + (x - s * .3) + ' ' + (y - s * .1) + ' ' + (x - s * .1) + ' ' + (y - s * .3) + 'Z"/>';
  const t = (x, y, s, txt, o) => '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="' + ((o && o.a) || "middle") + '" fill="' + ((o && o.c) || "#5E0F13") + '"' + ((o && o.h) ? ' class="h"' : '') + ((o && o.b) ? ' font-weight="700"' : '') + ((o && o.i) ? ' font-style="italic"' : '') + '>' + txt + '</text>';
  const line = (y, x1, x2) => '<path d="M' + (x1 || 18) + ' ' + y + 'H' + (x2 || 82) + '" stroke="#5E0F13" stroke-width=".3" stroke-dasharray=".8 1"/>';
  const num = n => D.fmt(n);

  function footer(y) {
    return t(50, y, 3.1, SITE, { b: 1 }) + t(50, y + 4.6, 2.9, ADDR1, {}) + t(50, y + 8.2, 2.9, ADDR2, {}) + t(50, y + 12, 2.9, "Телефон и соцсети: скоро", { i: 1 });
  }
  function front(p) {
    const sum = p.unit * 2;
    return shell(
      sp(50, 15, 3.2, 0) + sp(30, 22, 1.6, 1) + sp(72, 20, 1.8, 2) +
      t(50, 38, 8.6, "Подарочный", { h: 1, b: 1 }) + t(50, 47, 8.6, "сертификат", { h: 1, b: 1 }) +
      '<path d="M26 52h48" stroke="#8A7A3C" stroke-width=".5"/>' + sp(50, 52, 1.4, 1.4) +
      t(50, 59, 3.5, "на 1 поход на 2 персоны", {}) + t(50, 63.5, 3.5, "на любой киновечер", {}) +
      t(50, 71, 3.2, "на сумму", { i: 1 }) + t(50, 82, 12, num(sum), { h: 1, b: 1 }) + t(50, 87, 2.8, "пакет «" + p.name + "»", { c: "#8A5A2B" }) +
      '<rect x="16" y="92" width="68" height="42" rx="3" fill="rgba(255,255,255,.55)" stroke="#8C1A12" stroke-width=".4"/>' +
      t(20, 99, 2.8, "Кому:", { a: "start", b: 1 }) + line(100.4, 32, 80) +
      t(20, 107, 2.8, "Поздравление:", { a: "start", b: 1 }) + line(113, 20) + line(119) + line(125) + line(131) +
      t(50, 142, 3.1, "Действителен до: ____________", {}) + t(50, 146.6, 2.7, "Срок действия — 6 месяцев", { i: 1 }) +
      footer(153) +
      '<g transform="translate(36 176) scale(.42)"><use href="#i-popcorn" width="64" height="80"/></g>' + sp(26, 186, 1.7, .6) + sp(76, 182, 1.4, 1.6), "f");
  }
  function back(p) {
    return shell(
      sp(50, 15, 2.6, .5) + t(50, 30, 6, "Подарочный", { h: 1, b: 1 }) + t(50, 37, 6, "сертификат", { h: 1, b: 1 }) +
      '<path d="M28 41h44" stroke="#8A7A3C" stroke-width=".5"/>' +
      t(18, 52, 2.8, "Поздравление:", { a: "start", b: 1 }) + line(57) + line(63) + line(69) +
      t(18, 80, 2.8, "Фильм:", { a: "start", b: 1 }) + line(80.6, 34) +
      t(18, 90, 2.8, "Дата:", { a: "start", b: 1 }) + line(90.6, 30, 56) + t(58, 90, 2.8, "Зал:", { a: "start", b: 1 }) + line(90.6, 67) +
      t(18, 100, 2.8, "Стол:", { a: "start", b: 1 }) + line(100.6, 31) +
      '<rect x="16" y="108" width="68" height="26" rx="3" fill="none" stroke="#8C1A12" stroke-width=".35" stroke-dasharray="1.2 1"/>' +
      '<g transform="translate(19 113) scale(.45)" fill="#8C1A12"><use href="#i-plane" width="24" height="24" style="color:#8C1A12"/></g>' +
      t(32, 114, 2.7, "Напоминания о посещении —", { a: "start" }) + t(32, 118, 2.7, "в Telegram-боте заведения", { a: "start" }) + t(32, 122, 2.7, "(ссылка скоро). Бот ничего", { a: "start" }) + t(32, 126, 2.7, "не вписывает в сертификат.", { a: "start" }) +
      t(50, 142, 3.1, "Действителен до: ____________", {}) + t(50, 146.6, 2.7, "Срок действия — 6 месяцев", { i: 1 }) +
      footer(153) + sp(26, 188, 1.5, .8) + sp(74, 190, 1.8, 1.8), "b");
  }
  function keyring() {
    return '<svg viewBox="0 0 120 160" role="img" aria-label="Акриловый брелок-хлопушка"><g class="float"><circle cx="60" cy="16" r="12" fill="none" stroke="#6E1015" stroke-width="3"/><path d="M60 28v14" stroke="#6E1015" stroke-width="2.5" stroke-dasharray="4 2.5"/>' +
      '<g transform="translate(14 44)"><path d="M0 26h92v66H0Z" fill="rgba(255,255,255,.55)" stroke="#6E1015" stroke-width="3"/><path d="M2 8l88-12 4 18-88 12Z" fill="#6E1015"/><path d="M14 4l12 15M34 2l12 15M54 -1l12 15M74 -3l12 15" stroke="#FBF3E3" stroke-width="6"/>' +
      '<text x="46" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6E1015" font-family="Playfair Display,serif">Кадр</text><text x="46" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6E1015" font-family="Playfair Display,serif">в тарелке</text></g></g></svg>';
  }
  const PACK_ICON = { clap: "clap", popcorn: "popcorn", reel: "reel" };
  function cards(target, clickable) {
    target.innerHTML = D.PACKS.map(p => '<article class="tk pkg"><h3>' + p.name + '</h3><div class="sum num">' + num(p.unit * 2) + '</div><svg class="ill" viewBox="0 0 ' + (p.icon === "popcorn" ? "64 80" : p.icon === "reel" ? "48 48" : "64 64") + '" style="color:#8C0902" role="img" aria-label="' + p.name + '"><use href="#i-' + PACK_ICON[p.icon] + '"/></svg><div class="for">на 2 персоны · '+p.hall.toLowerCase()+'</div>' +
      (clickable ? '<button type="button" class="btn btn--ghost btn--sm" style="margin-top:10px" data-pick="' + p.id + '">Показать макет</button>' : "") + '</article>').join("") +
      '<div class="keyring" aria-label="Брелок">+ ' + keyring() + '<span>Акриловый брелок-хлопушка</span><small style="font-weight:400">только к подарочным сертификатам</small></div>';
  }

  const cardsEl = $("#cert-cards");
  if (cardsEl) cards(cardsEl, !!$("#pack-switch"));

  /* страница сертификата */
  const sw = $("#pack-switch"); if (!sw) return;
  let cur = D.PACKS[1];
  sw.innerHTML = D.PACKS.map(p => '<label><input type="radio" name="pk" value="' + p.id + '"' + (p.id === cur.id ? " checked" : "") + '><span>' + p.name + ' · ' + num(p.unit * 2) + '</span></label>').join("");
  const faces = { fa: $("#face-front-a"), fb: $("#face-front-b"), ba: $("#face-back-a"), bb: $("#face-back-b") };
  function draw() {
    uid = 0; const f = front(cur), b = back(cur);
    faces.fa.innerHTML = f; faces.fb.innerHTML = b; faces.ba.innerHTML = b; faces.bb.innerHTML = f;
    $("#meta-sum").textContent = num(cur.unit * 2);
    const sel = document.querySelector('select[name="pack"]'); if (sel && sel.value !== cur.id) { sel.value = cur.id; totals(); }
  }
  function setPack(id) { cur = D.PACKS.find(p => p.id === id) || cur; sw.querySelector('input[value="' + cur.id + '"]').checked = true; draw(); }
  sw.addEventListener("change", e => setPack(e.target.value));
  document.addEventListener("click", e => { const b = e.target.closest("[data-pick]"); if (b) { setPack(b.dataset.pick); document.querySelector(".cert-top").scrollIntoView({ behavior: "smooth", block: "start" }); } });
  ["#flip-front", "#flip-back"].forEach(id => $(id).addEventListener("click", e => e.currentTarget.classList.toggle("turned")));

  const form = $("#cert-form"), sel = form.elements.pack, qty = form.elements.qty;
  function totals() {
    const p = D.PACKS.find(x => x.id === sel.value), n = +qty.value || 1;
    $("#cert-total").textContent = p ? "Итого: " + num(p.unit * 2 * n) + " (" + n + " × " + num(p.unit * 2) + " за двоих)" : "Выберите пакет, чтобы увидеть сумму.";
  }
  sel.addEventListener("change", () => { if (sel.value) setPack(sel.value); totals(); }); qty.addEventListener("change", totals);
  form.dataset.redirect = "coming-soon.html";
  draw(); totals();
})();
