/* Общая логика форм: маски, проверки, отправка. Платежей, писем, SMS и бота нет. */
(function () {
  const cfg = window.KADR_CONFIG || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const V = {
    phone: v => { const d = v.replace(/\D/g, ""); return d.length === 11 && (d[0] === "7" || d[0] === "8"); },
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    fio: v => /^[A-Za-zА-Яа-яЁё-]{2,}\s+[A-Za-zА-Яа-яЁё-]{2,}(\s+[A-Za-zА-Яа-яЁё-]+\.?){0,2}$/.test(v.trim()),
    birth: v => {
      const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(v.trim()); if (!m) return false;
      const d = +m[1], mo = +m[2], y = +m[3], dt = new Date(y, mo - 1, d);
      if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return false;
      return y >= 1900 && dt <= new Date();
    }
  };

  function maskPhone(el) {
    el.addEventListener("input", () => {
      let d = el.value.replace(/\D/g, "");
      if (!d) { el.value = ""; return; }
      if (d[0] === "8" || d[0] === "7") d = d.slice(1);
      d = d.slice(0, 10);
      let s = "+7";
      if (d.length) s += " (" + d.slice(0, 3);
      if (d.length >= 3) s += ")";
      if (d.length > 3) s += " " + d.slice(3, 6);
      if (d.length > 6) s += "-" + d.slice(6, 8);
      if (d.length > 8) s += "-" + d.slice(8, 10);
      el.value = s;
    });
  }
  function maskDate(el) {
    el.addEventListener("input", () => {
      const d = el.value.replace(/\D/g, "").slice(0, 8);
      let s = d.slice(0, 2); if (d.length > 2) s += "." + d.slice(2, 4); if (d.length > 4) s += "." + d.slice(4);
      el.value = s;
    });
  }
  function setErr(el, bad) {
    el.classList.toggle("err", !!bad);
    if (el.type === "checkbox" || el.type === "radio") { const c = el.closest(".chk"); if (c) c.classList.toggle("err", !!bad); }
    el.setAttribute("aria-invalid", bad ? "true" : "false");
  }
  function orderNo() { return "KT-" + String(Math.floor(100000 + Math.random() * 900000)); }

  function demoText() {
    return cfg.formEndpoint
      ? "Это учебный прототип. Данные отправляются команде проекта «Кадр в тарелке»."
      : "Демо-режим: данные никуда не отправляются. Не вводите реальные персональные данные.";
  }

  /* Отправка. Для Google Apps Script и похожих приёмников: POST text/plain, режим no-cors. */
  function send(formName, data) {
    const payload = Object.assign({ form: formName, ts: new Date().toISOString(), page: location.pathname.split("/").pop() || "index.html", site: "kadr_v_tarelke" }, data);
    if (!cfg.formEndpoint) return Promise.resolve({ ok: true, demo: true, payload });
    return fetch(cfg.formEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
      .then(() => ({ ok: true, demo: false, payload }))
      .catch(() => ({ ok: false, demo: false, payload }));
  }

  function formData(form) {
    const o = {};
    $$("input,select,textarea", form).forEach(el => {
      if (!el.name || el.name === "website") return;
      if (el.type === "radio") { if (el.checked) o[el.name] = el.value; }
      else if (el.type === "checkbox") o[el.name] = el.checked ? "да" : "нет";
      else o[el.name] = el.value.trim();
    });
    return o;
  }

  function checkField(el) {
    if (el.disabled || el.closest("[hidden]")) return true;
    const v = (el.value || "").trim();
    let bad = false;
    if (el.type === "checkbox") bad = el.required && !el.checked;
    else if (el.type === "radio") bad = false;
    else if (el.required && !v) bad = true;
    else if (v) {
      if (el.type === "tel") bad = !V.phone(v);
      else if (el.type === "email") bad = !V.email(v);
      else if (el.name === "fio") bad = !V.fio(v);
      else if (el.name === "birth") bad = !V.birth(v);
    }
    setErr(el, bad);
    return !bad;
  }

  function validate(form) {
    let ok = true, first = null;
    $$("input,select,textarea", form).forEach(el => {
      if (el.name === "website" || el.type === "hidden") return;
      if (!checkField(el)) { ok = false; first = first || el; }
    });
    /* особые правила */
    const contact = form.elements.contact;
    if (contact && contact.value.trim()) {
      const v = contact.value.trim(), good = V.phone(v) || V.email(v);
      setErr(contact, !good); if (!good) { ok = false; first = first || contact; }
    }
    if (form.dataset.form === "fix_contacts") {
      const e = form.elements.email, p = form.elements.phone;
      if (!e.value.trim() && !p.value.trim()) { setErr(e, true); setErr(p, true); ok = false; first = first || e; }
    }
    const pf = form.elements.p_from, pt = form.elements.p_to;
    if (pf && !pf.closest("[hidden]") && pf.value && pt.value) {
      const bad = pt.value <= pf.value || pf.value < "16:00" || pt.value > "23:00";
      setErr(pt, bad); if (bad) { pt.nextElementSibling.textContent = "Время с 16:00 до 23:00, окончание позже начала"; ok = false; first = first || pt; }
    }
    const pg = form.elements.p_guests;
    if (pg && !pg.closest("[hidden]") && pg.value) { const bad = !(+pg.value >= 1 && +pg.value <= 30); setErr(pg, bad); if (bad) { ok = false; first = first || pg; } }
    const tc = form.elements.to_contact;
    if (tc && tc.value.trim()) { const g = V.phone(tc.value) || V.email(tc.value); setErr(tc, !g); if (!g) { ok = false; first = first || tc; } }
    return { ok, first };
  }

  function bind(form) {
    const hp = document.createElement("input");
    hp.type = "text"; hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true");
    hp.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
    form.appendChild(hp);
    $$('input[type="tel"], input[name="to_contact"]', form).forEach(el => { if (el.type === "tel") maskPhone(el); });
    $$('input[name="birth"]', form).forEach(maskDate);
    $$("input,select,textarea", form).forEach(el => {
      const ev = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "blur";
      el.addEventListener(ev, () => { if (el.name !== "website") checkField(el); });
      el.addEventListener("input", () => { if (el.classList.contains("err")) checkField(el); });
    });
    $$("[data-demo-note]", form).forEach(n => { n.textContent = demoText(); });
    if (form.dataset.custom) return;
    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      const errBox = $(".form-err", form) || $(".msg-err[role=alert]", form);
      if (errBox) { errBox.classList.remove("show"); errBox.textContent = ""; }
      if (form.elements.website && form.elements.website.value) return; /* бот */
      const r = validate(form);
      if (!r.ok) { if (errBox) { errBox.textContent = "Проверьте выделенные поля."; errBox.classList.add("show"); } if (r.first) r.first.focus(); return; }
      const btn = $('button[type="submit"]', form); if (btn) { btn.disabled = true; }
      const name = form.dataset.form || "form";
      const res = await send(name, formData(form));
      if (btn) btn.disabled = false;
      if (!res.ok) { if (errBox) { errBox.textContent = "Не удалось отправить. Попробуйте ещё раз или напишите нам позже."; errBox.classList.add("show"); } return; }
      if (form.dataset.redirect) {
        const no = orderNo(); sessionStorage.setItem("kadr_order", no);
        location.href = form.dataset.redirect + "?order=" + no; return;
      }
      const done = document.createElement("div");
      done.className = "plate"; done.setAttribute("role", "status");
      done.innerHTML = "<b>Спасибо! Сообщение принято.</b><br><span class='note'>" + (res.demo ? "Демо-режим: данные никуда не отправлены." : "Мы свяжемся с вами по указанным контактам.") + "</span>";
      form.reset(); form.parentNode.insertBefore(done, form.nextSibling); setTimeout(() => done.remove(), 9000);
    });
  }

  window.KADR = Object.assign(window.KADR || {}, { V, send, formData, validate, checkField, setErr, orderNo, maskPhone, maskDate, demoText });
  document.addEventListener("DOMContentLoaded", () => $$("form[data-form], #wl-form").forEach(f => { if (!f.dataset.form) f.dataset.form = "waitlist"; bind(f); }));
})();
