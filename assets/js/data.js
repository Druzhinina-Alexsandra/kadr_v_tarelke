/* Условные данные прототипа: цены, фильмы, залы. Не использовать как реальные. */
window.KADR_DATA = (function () {
  const FILMS = [
    { id: "a", name: "Фильм А (условный)", times: ["16:00"], price: 3000, days: [2, 4, 6, 0] },
    { id: "b", name: "Фильм Б (условный)", times: ["19:20"], price: 3800, days: [3, 5, 6] },
    { id: "v", name: "Фильм В (условный)", times: ["19:20"], price: 4800, days: [5, 6, 0] }
  ];
  const CHILD_DISCOUNT = 0.25;
  /* [центр x, верх y, мест]. Вместимость залов 30 / 25 / 18 сохранена; столы на 4 места условные. */
  const HALLS = {
    big: { name: "Большой зал", cap: 30, tables: [
      [150,60,2],[400,60,4],[650,60,2],[150,200,2],[400,200,2],[650,200,3],
      [150,340,2],[400,340,4],[650,340,2],[150,480,3],[400,480,2],[650,480,2]] },
    mid: { name: "Средний зал", cap: 25, tables: [
      [150,60,2],[400,60,4],[650,60,2],[275,200,3],[525,200,2],
      [150,340,3],[400,340,2],[650,340,3],[275,480,2],[525,480,2]] },
    small: { name: "Малый зал", cap: 18, tables: [
      [150,60,2],[400,60,4],[650,60,2],[275,200,3],[525,200,3],[275,340,2],[525,340,2]] }
  };
  const GUEST_RANGE = { 2: [1, 2], 3: [1, 3], 4: [2, 4] };
  const PACKS = [
    { id: "base", name: "Базовый", unit: 3000, icon: "clap" },
    { id: "std", name: "Стандартный", unit: 3800, icon: "popcorn" },
    { id: "ext", name: "Расширенный", unit: 4800, icon: "reel" }
  ];
  const fmt = n => new Intl.NumberFormat("ru-RU").format(n).replace(/\u00a0/g, "\u00a0") + "\u00a0₽";
  const pad = n => String(n).padStart(2, "0");
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const ruDate = s => { const [y, m, d] = s.split("-"); return d + "." + m + "." + y; };
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(seed) { let s = seed || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function sessions(film, date) {
    const dow = new Date(date + "T12:00:00").getDay();
    if (!film.days.includes(dow)) return [];
    const wk = dow === 6 || dow === 0;
    return wk && film.id !== "a" ? ["16:00", "19:20"] : film.times.slice();
  }
  function busyMap(hall, film, date, time) {
    const key = [hall, film, date, time].join("|"), h = hash(key), r = rnd(h), t = HALLS[hall].tables;
    if (h % 7 === 0) return t.map(() => true);
    return t.map(() => r() < 0.34);
  }
  function seatsLeft(hall, film, date, time) {
    const m = busyMap(hall, film, date, time);
    return HALLS[hall].tables.reduce((s, t, i) => s + (m[i] ? 0 : t[2]), 0);
  }
  function total(unit, adults, children) { return Math.round(unit * adults + unit * (1 - CHILD_DISCOUNT) * children); }
  return { FILMS, HALLS, GUEST_RANGE, PACKS, CHILD_DISCOUNT, fmt, iso, ruDate, sessions, busyMap, seatsLeft, total, pad };
})();
