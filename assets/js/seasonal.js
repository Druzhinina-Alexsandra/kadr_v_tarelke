(function () {
  const $ = s => document.querySelector(s);
  const EV = {
    ny: ["Новый год и Рождество", "Ежегодное событие: с 1 декабря по 31 января. Залы украшаются в зимней теме, идут семейные и праздничные киновечера."],
    feb: ["14 и 23 февраля", "Ежегодное событие: к каждому празднику действуют три дня до, день события и три дня после (14 февраля: 11–17 февраля; 23 февраля: 20–26 февраля). Вечера для пар и компаний."],
    mar: ["8 марта", "Ежегодное событие: с 8 марта (в любой день недели) и ещё 7 дней после него. Праздничные вечера с весенним оформлением зала."],
    hal: ["Хэллоуин", "Ежегодное событие: 3 недели, с 10 октября по 1 ноября. Вечера ужасов и мистики с декором зала; возрастные ограничения задаёт выбранный фильм."]
  };
  const TIP = {
    ny: "Ежегодно: с 1 декабря по 31 января",
    feb: "Ежегодно: за 3 дня до, в день и 3 дня после 14 и 23 февраля",
    mar: "Ежегодно: с 8 марта (любой день недели) и ещё 7 дней после",
    hal: "Ежегодно: 3 недели, с 10 октября по 1 ноября"
  };
  /* окна событий: [месяц 1-12, день] .. [месяц, день] */
  const WIN = [
    ["Новый год и Рождество", [12, 1], [1, 31]],
    ["Хэллоуин", [10, 10], [11, 1]],
    ["14 февраля (11–17 февраля)", [2, 11], [2, 17]],
    ["23 февраля (20–26 февраля)", [2, 20], [2, 26]],
    ["8 марта (8–15 марта)", [3, 8], [3, 15]]
  ];
  /* закрытые дни и закрытые мероприятия: "ГГГГ-ММ-ДД": "причина". План составляется заново каждый год. */
  const CLOSED = {};
  const D = window.KADR_DATA;
  const DOW = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"], DNUM = [1, 2, 3, 4, 5, 6, 0];
  const MO = [
    ["Декабрь",12,"snow","","Зимние сказки и новогодние вечера"],["Январь",1,"tree","","Каникулы: семейное кино и уют"],
    ["Февраль",2,"heart","hot","Вечера для пар и 23 февраля"],["Март",3,"tulip","hot","Праздник 8 марта"],
    ["Апрель",4,"sun","warm","Весенние премьеры и фестивальное кино"],["Май",5,"leaf","warm","Майские: компании и друзья"],
    ["Июнь",6,"cap","","Выпускные и студенческие вечера"],["Июль",7,"reel","","Летние хиты и ночные показы"],
    ["Август",8,"star","warm","Кино под занавес лета"],["Сентябрь",9,"bell","","Новый сезон, возвращение студентов"],
    ["Октябрь",10,"maple","warm","Осень: детективы и триллеры"],["Ноябрь",11,"pumpkin","hot","Хэллоуин и осенние марафоны"]
  ];
  const detail = (box, title, text) => { box.hidden = false; box.innerHTML = "<b>" + title + "</b><p style='margin:6px auto 0'>" + text + " <span class='note'>(идея, не утверждено)</span></p>"; };
  const evs = document.querySelectorAll(".ev");
  evs.forEach(b => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-pressed") === "true";
    evs.forEach(x => x.setAttribute("aria-pressed", "false"));
    if (open) { $("#ev-detail").hidden = true; return; }
    b.setAttribute("aria-pressed", "true"); detail($("#ev-detail"), EV[b.dataset.k][0], EV[b.dataset.k][1]);
  }));
  evs.forEach(b => { b.dataset.tip = TIP[b.dataset.k]; b.setAttribute("aria-label", b.textContent + ". " + TIP[b.dataset.k]); });
  const MN = ["", "января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  function monthHtml(n, num, idea) {
    let h = "<b>" + n + "</b><p class='note' style='margin:6px auto 10px'>Примерный план показов. Он составляется заново каждый год и меняется в течение года по необходимости или по запросу.</p>";
    const ev = WIN.filter(w => { const [m1, d1] = w[1], [m2, d2] = w[2]; return m1 === num || m2 === num || (m1 > m2 && (num > m1 || num < m2)); });
    if (ev.length) h += "<p style='margin:0 0 8px'>События месяца: " + ev.map(w => w[0]).join("; ") + ".</p>";
    if (num === 12 || num === 1) {
      h += "<p style='margin:0 0 4px'>Показы по дням недели (повторяются каждую неделю):</p><ul class='plan-list'>" + DNUM.map((d, i) => {
        const l = D.daySchedule(d); return "<li><b>" + DOW[i] + ":</b> " + (l.length ? l.map(x => x.start + " — " + x.film.name).join("; ") : "показов нет") + "</li>";
      }).join("") + "</ul>";
    } else {
      h += "<p style='margin:0 0 8px'>Фильмы месяца пока не утверждены. Идея месяца: " + idea + ".</p>";
    }
    const cl = Object.keys(CLOSED).filter(k => +k.slice(5, 7) === num).sort();
    h += "<p style='margin:8px 0 0'><b>Закрытые дни и закрытые мероприятия:</b> " + (cl.length ? cl.map(k => +k.slice(8) + " " + MN[num] + " — " + CLOSED[k]).join("; ") : "пока не назначены") + ".</p>";
    h += "<p class='note' style='margin:10px 0 0'>Хотите посмотреть определённые фильмы — напишите нам в <a href='faq.html#h-fb'>обратной связи</a> с пометкой «вопрос».</p>";
    return h;
  }
  const m = $("#months");
  MO.forEach(([n, num, ic, cls, txt]) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "mo " + cls; b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<svg aria-hidden="true"><use href="#i-' + ic + '"/></svg><span>' + n + "</span>";
    b.onclick = () => {
      const was = b.getAttribute("aria-pressed") === "true"; m.querySelectorAll(".mo").forEach(x => x.setAttribute("aria-pressed", "false"));
      const box = $("#mo-detail"); if (was) { box.hidden = true; return; }
      b.setAttribute("aria-pressed", "true"); box.hidden = false; box.innerHTML = monthHtml(n, num, txt);
    };
    m.appendChild(b);
  });
  /* подсказка при наведении и фокусе */
  const tip = document.createElement("div"); tip.id = "ev-tip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip);
  const showTip = b => { tip.textContent = b.dataset.tip; const r = b.getBoundingClientRect(); tip.classList.add("on"); const w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = (r.bottom + 10) + "px"; };
  evs.forEach(b => { b.addEventListener("mouseenter", () => showTip(b)); b.addEventListener("focus", () => showTip(b)); b.addEventListener("mouseleave", () => tip.classList.remove("on")); b.addEventListener("blur", () => tip.classList.remove("on")); });
  const dlg = $("#card-dlg");
  $("#card-open").onclick = () => dlg.showModal();
  $("#card-x").onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
})();
