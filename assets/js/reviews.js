/* Отзывы гостей: показываются только проверенные и одобренные записи из таблицы.
   Источник: KADR_CONFIG.reviewsEndpoint (или formEndpoint) + "?action=reviews". Выдумок нет: без источника список пуст. */
(function () {
  const cfg = window.KADR_CONFIG || {};
  const list = document.getElementById("reviews-list");
  const form = document.getElementById("fb-form");
  if (form) {
    const rr = document.getElementById("rating-row"), pr = document.getElementById("publish-row");
    const upd = () => { const r = form.querySelector('input[name="kind"]:checked'); const on = r && r.value === "отзыв"; rr.hidden = !on; pr.hidden = !on; };
    form.querySelectorAll('input[name="kind"]').forEach(i => i.addEventListener("change", upd)); upd();
    form.addEventListener("reset", () => setTimeout(upd, 0));
  }
  if (!list) return;
  const url = cfg.reviewsEndpoint || cfg.formEndpoint;
  const empty = txt => { list.innerHTML = ""; const p = document.createElement("p"); p.className = "note rev-empty"; p.textContent = txt; list.appendChild(p); };
  if (!url) { empty("Пока отзывов нет. Станьте первым."); return; }
  fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "action=reviews", { method: "GET" })
    .then(r => r.json())
    .then(items => {
      if (!Array.isArray(items) || !items.length) { empty("Пока отзывов нет. Станьте первым."); return; }
      list.innerHTML = "";
      items.slice(0, 20).forEach(it => {
        const card = document.createElement("article"); card.className = "rev";
        const head = document.createElement("div"); head.className = "rev-head";
        const n = document.createElement("b"); n.textContent = String(it.name || "Гость").slice(0, 60);
        head.appendChild(n);
        const rt = Math.round(Number(it.rating));
        if (rt >= 1 && rt <= 5) { const s = document.createElement("span"); s.className = "rev-stars"; s.setAttribute("aria-label", "Оценка " + rt + " из 5"); s.textContent = "★".repeat(rt) + "☆".repeat(5 - rt); head.appendChild(s); }
        const p = document.createElement("p"); p.textContent = String(it.message || "").slice(0, 600);
        card.appendChild(head); card.appendChild(p);
        if (it.date) { const d = document.createElement("small"); d.className = "note"; d.textContent = String(it.date).slice(0, 10); card.appendChild(d); }
        list.appendChild(card);
      });
    })
    .catch(() => empty("Отзывы сейчас недоступны. Попробуйте позже."));
})();
