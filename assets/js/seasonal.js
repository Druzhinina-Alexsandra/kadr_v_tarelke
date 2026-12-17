(function () {
  const $ = s => document.querySelector(s);
  const EV = {
    ny: ["Новогодние вечера", "Праздничные киновечера в декабре и январе. Темы, даты и меню — черновик, утверждает маркетолог."],
    feb: ["14 и 23 февраля", "Вечера для пар и компаний: романтические и «киноклассика». Условия и пакеты уточняются."],
    mar: ["8 марта", "Тематический вечер к празднику. Состав и цена пакета ещё не утверждены."],
    hal: ["Хэллоуин", "Вечер ужасов и мистики с декором зала. Возрастные ограничения определит выбранный фильм."]
  };
  const MO = [
    ["Декабрь","snow","","Зимние сказки и новогодние вечера"],["Январь","tree","","Каникулы: семейное кино и уют"],
    ["Февраль","heart","hot","Вечера для пар и 23 февраля"],["Март","tulip","hot","Праздник 8 марта"],
    ["Апрель","sun","warm","Весенние премьеры и фестивальное кино"],["Май","leaf","warm","Майские: компании и друзья"],
    ["Июнь","cap","","Выпускные и студенческие вечера"],["Июль","reel","","Летние хиты и ночные показы"],
    ["Август","star","warm","Кино под занавес лета"],["Сентябрь","bell","","Новый сезон, возвращение студентов"],
    ["Октябрь","maple","warm","Осень: детективы и триллеры"],["Ноябрь","pumpkin","hot","Хэллоуин и осенние марафоны"]
  ];
  const detail = (box, title, text) => { box.hidden = false; box.innerHTML = "<b>" + title + "</b><p style='margin:6px auto 0'>" + text + " <span class='note'>(идея, не утверждено)</span></p>"; };
  const evs = document.querySelectorAll(".ev");
  evs.forEach(b => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-pressed") === "true";
    evs.forEach(x => x.setAttribute("aria-pressed", "false"));
    if (open) { $("#ev-detail").hidden = true; return; }
    b.setAttribute("aria-pressed", "true"); detail($("#ev-detail"), EV[b.dataset.k][0], EV[b.dataset.k][1]);
  }));
  const m = $("#months");
  MO.forEach(([n, ic, cls, txt]) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "mo " + cls; b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<svg aria-hidden="true"><use href="#i-' + ic + '"/></svg><span>' + n + "</span>";
    b.onclick = () => { const was = b.getAttribute("aria-pressed") === "true"; m.querySelectorAll(".mo").forEach(x => x.setAttribute("aria-pressed", "false")); if (was) { $("#mo-detail").hidden = true; return; } b.setAttribute("aria-pressed", "true"); detail($("#mo-detail"), n, txt); };
    m.appendChild(b);
  });
  const dlg = $("#card-dlg");
  $("#card-open").onclick = () => dlg.showModal();
  $("#card-x").onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
})();
