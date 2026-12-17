/* Анкета бронирования. Данные брони приходят из адресной строки; оплаты нет. */
(function () {
  const D = window.KADR_DATA, K = window.KADR; if (!D || !K) return;
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const form = $("#q-form"); form.dataset.custom = "1";
  const q = new URLSearchParams(location.search);
  const f = D.FILMS.find(x => x.id === q.get("film")), hall = D.HALLS[q.get("hall")];
  const date = q.get("date"), time = q.get("time"), table = +q.get("table"), seats = +q.get("seats"), guests = +q.get("guests");
  const okSel = f && hall && /^\d{4}-\d{2}-\d{2}$/.test(date || "") && time && table > 0 && seats && guests >= 1 && guests <= seats;
  let A = guests || 0, C = 0; /* взрослые + дети = число гостей; без взрослого — только дети от 10 лет */
  const noKids = !!(f && f.age > D.CHILD_MAX_AGE && !f.kidMin), kidMin = (f && f.kidMin) || 0;
  const evDate = date ? new Date(date + "T12:00:00") : new Date();
  const ageAt = str => { const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(str || ""); if (!m || !K.V.birth(str)) return null; let a = evDate.getFullYear() - +m[3]; if (evDate.getMonth() + 1 < +m[2] || (evDate.getMonth() + 1 === +m[2] && evDate.getDate() < +m[1])) a--; return a; };
  const kidsBox = $("#kids"), aloneBox = $("#alone");
  const kidAges = () => $$("#kids input").map(i => ageAt(i.value));
  const allKids10 = () => C > 0 && kidAges().every(a => a !== null && a >= D.KID_ALONE_FROM && a <= D.CHILD_MAX_AGE);
  function drawKids(skip) {
    const old = $$("#kids input").map(i => i.value);
    if (skip !== undefined) old.splice(skip, 1);
    kidsBox.innerHTML = ""; kidsBox.hidden = C === 0;
    for (let i = 0; i < C; i++) {
      const w = document.createElement("div"); w.className = "kid-card";
      w.innerHTML = "<b>Ребёнок " + (i + 1) + "</b><label class='field ic-inp'><span>Ребёнок " + (i + 1) + ": дата рождения *</span><svg><use href='#i-cal'/></svg><input class='inp' name='child" + (i + 1) + "_birth' placeholder='Дата рождения (ДД.ММ.ГГГГ) *' inputmode='numeric' maxlength='10' autocomplete='off'><span class='msg-err'>Укажите дату рождения; детский билет до 12 лет включительно</span></label>";
      const inp = w.querySelector("input"); inp.value = old[i] || ""; K.maskDate(inp);
      inp.addEventListener("input", () => {
        const idx = $$("#kids input").indexOf(inp), a = ageAt(inp.value);
        if (kidMin && a !== null && a < kidMin && inp.value.length === 10) { C--; drawKids(idx); const n = $("#kids-no"); n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash"); }
        render(); sync();
      });
      inp.addEventListener("blur", () => { const a = ageAt(inp.value); const bad = inp.value && (a === null || a > D.CHILD_MAX_AGE); K.setErr(inp, bad); });
      kidsBox.appendChild(w);
    }
  }
  const bar = $("#os-text");
  /* минимум взрослых: 1, а если все дети от 10 лет и даты рождения введены — 0 */
  const minAdults = () => (allKids10() ? 0 : 1);
  const total = () => A + C;
  function render() {
    if (!okSel) { bar.textContent = "Бронь не выбрана. Выберите вечер на главной странице."; return; }
    const g = total(), sum = D.total(hall.price, A, C);
    bar.innerHTML = "Тематический вечер: " + f.name + " · " + D.ruDate(date) + " · " + time + " · " + hall.name + " · стол " + table + " · " + g + " гост. × " + D.fmt(hall.price) + (C ? " (детей: " + C + ", −25%)" : "") + " = <b>" + D.fmt(sum) + "</b>";
    $("#c-a").textContent = A; $("#c-c").textContent = C;
    const full = g >= seats;
    $('[data-c="a+"]').disabled = full;
    $('[data-c="a-"]').disabled = A - 1 < minAdults() || g <= 1;
    $('[data-c="c+"]').disabled = noKids || full;
    $('[data-c="c-"]').disabled = C <= 0;
    const n = $("#kids-no");
    if (noKids) { n.hidden = false; n.textContent = "Этот фильм имеет маркировку выше 12+: дети за стол не допускаются."; }
    else if (kidMin) { n.hidden = false; n.textContent = "К просмотру этого фильма разрешены дети от " + kidMin + " лет (включительно)."; }
    else n.hidden = true;
    aloneBox.hidden = !(A === 0 && C > 0);
    $("#alone-err").classList.toggle("show", A === 0 && C > 0 && !allKids10());
  }
  if (okSel) $("#compo").hidden = false;
  $$("[data-c]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.c, g = total();
    if (k === "a+" && g < seats) A++;
    else if (k === "a-" && A - 1 >= minAdults() && g > 1) A--;
    else if (k === "c+" && !noKids && g < seats) C++;
    else if (k === "c-" && C > 0) C--;
    else return;
    drawKids(); render(); sync();
  }));

  /* напоминание */
  const rem = $$('input[name="remind"]'), ie = $("#info-email"), it = $("#info-tg");
  rem.forEach(r => r.addEventListener("change", () => {
    ie.hidden = r.value !== "email" || !r.checked; it.hidden = r.value !== "telegram" || !r.checked;
    $("#rem-err").classList.remove("show"); sync();
  }));
  $("#adjust").addEventListener("change", e => { $("#adjust-box").hidden = !e.target.checked; });
  $$("#q-form input").forEach(i => i.addEventListener("input", sync)); $$("#q-form input").forEach(i => i.addEventListener("change", sync));
  $$("#q-form input[type=tel]").forEach(el => K.maskPhone(el)); K.maskDate(form.elements.birth);
  $$("#q-form .inp").forEach(el => { el.addEventListener("blur", () => K.checkField(el)); el.addEventListener("input", () => { if (el.classList.contains("err")) K.checkField(el); }); });
  $$("[data-demo-note]").forEach(n => n.textContent = K.demoText());

  function valid() {
    const e = form.elements, v = K.V, rv = (form.querySelector('input[name="remind"]:checked') || {}).value;
    const ages = kidAges(), kidsOk = C === 0 ? true : ages.every(a => a !== null && a <= D.CHILD_MAX_AGE) && (A > 0 || ages.every(a => a >= D.KID_ALONE_FROM));
    const aloneOk = A > 0 || C === 0 ? true : v.fio(e.parent_fio.value) && v.phone(e.parent_phone.value) && e.parent_ok.checked;
    return okSel && !(noKids && C > 0) && kidsOk && aloneOk && v.fio(e.fio.value) && v.phone(e.phone.value) && v.email(e.email.value) && v.birth(e.birth.value) &&
      !!rv && (rv !== "telegram" || e.botterms.checked) && e.c_pd.checked && e.c_rules.checked;
  }
  function sync() { const ok = valid(), b = $("#q-next"); b.disabled = !ok; b.setAttribute("aria-disabled", String(!ok)); }

  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    if (form.elements.website && form.elements.website.value) return;
    const e = form.elements; let bad = false;
    ["fio", "phone", "email", "birth"].forEach(n => { if (!K.checkField(e[n])) bad = true; });
    if (!form.querySelector('input[name="remind"]:checked')) { $("#rem-err").classList.add("show"); bad = true; }
    if (bad || !valid()) { form.querySelector(".err") && form.querySelector(".err").focus(); return; }
    const data = K.formData(form); delete data.website;
    const order = K.orderNo();
    Object.assign(data, { order, hall: q.get("hall"), film: f.name, date, time, table, seats, guests: total(), adults: A, children: C, children_birth: kidAges().length ? $$("#kids input").map(i => i.value).join("; ") : "", alone: A === 0 && C > 0 ? "да" : "нет", film_age: D.ageLabel(f), pack: hall.pack, unit_price: hall.price, total: D.total(hall.price, A, C) });
    const b = $("#q-next"); b.disabled = true;
    const res = await K.send("booking", data);
    if (!res.ok) { b.disabled = false; const er = $(".form-err"); er.textContent = "Не удалось отправить анкету. Попробуйте ещё раз."; er.classList.add("show"); return; }
    sessionStorage.setItem("kadr_order", order);
    location.href = "coming-soon.html?order=" + order + "&from=booking";
  });
  render(); sync();
})();
