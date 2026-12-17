/* Анкета бронирования. Данные брони приходят из адресной строки; оплаты нет. */
(function () {
  const D = window.KADR_DATA, K = window.KADR; if (!D || !K) return;
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const form = $("#q-form"); form.dataset.custom = "1";
  const q = new URLSearchParams(location.search);
  const f = D.FILMS.find(x => x.id === q.get("film")), hall = D.HALLS[q.get("hall")];
  const date = q.get("date"), time = q.get("time"), table = +q.get("table"), seats = +q.get("seats"), guests = +q.get("guests");
  const okSel = f && hall && /^\d{4}-\d{2}-\d{2}$/.test(date || "") && time && table > 0 && seats && guests >= 1 && guests <= seats;
  let A = guests || 0, C = 0; /* взрослые + дети = число гостей; минимум один взрослый */
  const bar = $("#os-text");
  function render() {
    if (!okSel) { bar.textContent = "Бронь не выбрана. Выберите вечер на главной странице."; return; }
    const sum = D.total(hall.price, A, C);
    bar.innerHTML = "Тематический вечер: " + f.name + " · " + D.ruDate(date) + " · " + time + " · " + hall.name + " · стол " + table + " · " + guests + " гост. × " + D.fmt(hall.price) + (C ? " (детей: " + C + ", −25%)" : "") + " = <b>" + D.fmt(sum) + "</b>";
    $("#c-a").textContent = A; $("#c-c").textContent = C;
    $('[data-c="a+"]').disabled = C <= 0; $('[data-c="c-"]').disabled = C <= 0;
    $('[data-c="a-"]').disabled = A <= 1; $('[data-c="c+"]').disabled = A <= 1;
  }
  if (okSel) $("#compo").hidden = false;
  $$("[data-c]").forEach(b => b.addEventListener("click", () => {
    const toChild = b.dataset.c === "c+" || b.dataset.c === "a-";
    if (toChild && A > 1) { A--; C++; } else if (!toChild && C > 0) { C--; A++; }
    render();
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
    return okSel && v.fio(e.fio.value) && v.phone(e.phone.value) && v.email(e.email.value) && v.birth(e.birth.value) &&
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
    Object.assign(data, { order, hall: q.get("hall"), film: f.name, date, time, table, seats, guests, adults: A, children: C, pack: hall.pack, unit_price: hall.price, total: D.total(hall.price, A, C) });
    const b = $("#q-next"); b.disabled = true;
    const res = await K.send("booking", data);
    if (!res.ok) { b.disabled = false; const er = $(".form-err"); er.textContent = "Не удалось отправить анкету. Попробуйте ещё раз."; er.classList.add("show"); return; }
    sessionStorage.setItem("kadr_order", order);
    location.href = "coming-soon.html?order=" + order + "&from=booking";
  });
  render(); sync();
})();
