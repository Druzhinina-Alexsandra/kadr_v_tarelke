/* Отзывы гостей: показываются записи из data/reviews.json в репозитории.
   Публикует и удаляет отзывы владелец репозитория через GitHub (правка файла). Выдумок нет: пустой файл = пустой список. */
(function () {
  const cfg = window.KADR_CONFIG || {};
  const list = document.getElementById("reviews-list");
  const form = document.getElementById("fb-form");
  if (form) {
    const rr = document.getElementById("rating-row"), pr = document.getElementById("publish-row");
    const upd = () => {
      const r = form.querySelector('input[name="kind"]:checked'); const on = r && r.value === "отзыв", priv = r && r.value === "частное мероприятие";
      rr.hidden = !on; pr.hidden = !on;
      const pb = document.getElementById("priv-box"); pb.hidden = !priv;
      ["p_date", "p_guests", "p_from", "p_to", "p_hall"].forEach(n => { form.elements[n].required = !!priv; });
      const m = form.elements.message; m.required = !priv;
      document.getElementById("msg-l").textContent = priv ? "Дополнительно (если мы не всё спросили)" : "Сообщение";
      m.placeholder = priv ? "Напишите, что ещё важно знать…" : "Напишите нам…";
    };
    form.querySelectorAll('input[name="kind"]').forEach(i => i.addEventListener("change", upd)); upd();
    form.addEventListener("reset", () => setTimeout(upd, 0));
  }
  if (!list) return;
  const url = cfg.reviewsFile || "data/reviews.json";
  const empty = txt => { list.innerHTML = ""; const p = document.createElement("p"); p.className = "note rev-empty"; p.textContent = txt; list.appendChild(p); };
  const get = (u, fallback) => fetch(u, { cache: "no-cache" }).then(r => r.json()).catch(() => fallback);
  /* отзывы и ответы на вопросы берутся из Google Таблицы (лист «Отзывы» и «Вопросы»); data/reviews.json остаётся запасным списком */
  const sheet = cfg.formEndpoint ? get(cfg.formEndpoint + "?action=reviews", null) : Promise.resolve(null);
  Promise.all([get(url, []), sheet]).then(([file, sh]) => {
    const items = [].concat(Array.isArray(file) ? file : [], (sh && sh.reviews) || []).map(x => Object.assign({ kind: "r" }, x))
      .concat(((sh && sh.qa) || []).map(x => ({ kind: "q", message: x.q, answer: x.a, date: x.date })));
    items.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    if (!items.length) { empty("Пока отзывов нет. Станьте первым."); return; }
    list.innerHTML = "";
    items.slice(0, 20).forEach(it => {
      const card = document.createElement("article"); card.className = "rev" + (it.kind === "q" ? " rev-q" : "");
      const head = document.createElement("div"); head.className = "rev-head";
      const n = document.createElement("b"); n.textContent = it.kind === "q" ? "Вопрос гостя" : String(it.name || "Гость").slice(0, 60);
      head.appendChild(n);
      const rt = Math.round(Number(it.rating));
      if (rt >= 1 && rt <= 5) { const s = document.createElement("span"); s.className = "rev-stars"; s.setAttribute("aria-label", "Оценка " + rt + " из 5"); s.textContent = "★".repeat(rt) + "☆".repeat(5 - rt); head.appendChild(s); }
      const p = document.createElement("p"); p.textContent = String(it.message || "").slice(0, 600);
      card.appendChild(head); card.appendChild(p);
      if (it.kind === "q") { const a = document.createElement("p"); a.className = "rev-a"; const b = document.createElement("b"); b.textContent = "Ответ: "; a.appendChild(b); a.appendChild(document.createTextNode(String(it.answer || "").slice(0, 800))); card.appendChild(a); }
      if (it.date) { const d = document.createElement("small"); d.className = "note"; d.textContent = String(it.date).slice(0, 10); card.appendChild(d); }
      list.appendChild(card);
    });
  }).catch(() => empty("Отзывы сейчас недоступны. Попробуйте позже."));
})();
