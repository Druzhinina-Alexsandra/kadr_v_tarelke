(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* шапка */
  const hdr = $(".hdr");
  if (hdr) addEventListener("scroll", () => hdr.classList.toggle("stuck", scrollY > 8), { passive: true });
  const burger = $(".burger"), drawer = $("#drawer");
  function openD(o) {
    if (!drawer) return;
    drawer.hidden = !o; drawer.classList.toggle("open", o);
    burger.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : "";
    if (o) $(".close", drawer).focus(); else burger.focus();
  }
  if (burger && drawer) {
    burger.addEventListener("click", () => openD(true));
    $(".close", drawer).addEventListener("click", () => openD(false));
    drawer.addEventListener("click", e => { if (e.target === drawer || e.target.tagName === "A") openD(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && !drawer.hidden) openD(false); });
  }

  /* аккордеон: одновременно открыт один пункт */
  const accs = $$("[data-acc] .acc-i button");
  accs.forEach(b => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    accs.forEach(x => x.setAttribute("aria-expanded", "false"));
    b.setAttribute("aria-expanded", String(!open));
  }));

  /* полоска прогресса на мобильных */
  const bar = $(".progress");
  if (bar) addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
  }, { passive: true });

  /* точечная навигация главной */
  const secs = $$("[data-dot]");
  if (secs.length) {
    const nav = document.createElement("nav"); nav.className = "dotnav"; nav.setAttribute("aria-label", "Разделы страницы");
    secs.forEach((s, i) => {
      const a = document.createElement("a"); a.href = "#" + s.id; a.innerHTML = "<span>" + s.dataset.dot + "</span>";
      a.setAttribute("aria-label", (i + 1) + ". " + s.dataset.dot);
      a.addEventListener("click", e => { e.preventDefault(); s.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); history.replaceState(null, "", "#" + s.id); });
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
    const links = $$("a", nav);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const i = secs.indexOf(e.target); links.forEach((l, j) => l.setAttribute("aria-current", j === i ? "true" : "false")); }
    }), { rootMargin: "-40% 0px -55% 0px" });
    secs.forEach(s => io.observe(s));
  }

  /* плавающая кнопка «Купить билет» */
  const fabOn = document.body.dataset.fab;
  if (fabOn) {
    const f = document.createElement("a"); f.className = "btn fab"; f.href = fabOn === "home" ? "#booking" : "index.html#booking"; f.textContent = "Купить билет";
    document.body.appendChild(f); document.body.classList.add("has-fab");
    if (fabOn === "home") {
      const hide = () => {
        const prim = $$("[data-primary]").some(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && getComputedStyle(el).visibility !== "hidden"; });
        const b = $("#s3"), r = b && b.getBoundingClientRect(), inB = r && r.top < innerHeight * .6 && r.bottom > innerHeight * .3;
        f.classList.toggle("hide", prim || inB);
      };
      addEventListener("scroll", hide, { passive: true }); addEventListener("resize", hide); hide();
    }
  }
  /* плавный скролл к якорю с учётом шапки */
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = $(a.getAttribute("href")); if (!t) return; e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }));
})();
