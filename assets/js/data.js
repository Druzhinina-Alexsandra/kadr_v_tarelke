/* Условные данные прототипа: цены, фильмы, залы. Не использовать как реальные. */
window.KADR_DATA = (function () {
  /* Фильмы и длительность (мин) — данные команды. Права на показ не подтверждены. */
  /* age — возрастная маркировка по данным Кинопоиска на 17.12.2026 (источники расходятся, проверить по прокатному удостоверению). Выше 12 — детей за стол брать нельзя. */
  const FILMS = [
    { id: "kl", name: "Клаус", min: 96, age: 6 },
    { id: "dom", name: "Один дома", min: 103, age: 0 },
    { id: "dom2", name: "Один дома 2", min: 119, age: 0 },
    { id: "ch", name: "Чарли и шоколадная фабрика", min: 100, age: 18 },
    { id: "xm", name: "Рождественская история (2009)", min: 91, age: 12 },
    { id: "el", name: "Ёлки", min: 90, age: 12, kidMin: 9 },
    { id: "gr", name: "Гринч — похититель Рождества (2000)", min: 104, age: 12, kidMin: 9 },
    { id: "ed", name: "Эдвард руки-ножницы", min: 105, age: 16 },
    { id: "ir", name: "Ирония судьбы, или С лёгким паром!", min: 184, age: 12 }
  ];
  const ageLabel = f => f.age + "+";
  const CHILD_MAX_AGE = 12, KID_ALONE_FROM = 10;

  /* Слот: welcome 20 + вступление 10 + фильм + обсуждение/квиз 30 + завершение 10; затем пересменка 30 (уборка и новая сервировка).
     Источник параметров: Сценарий_тайминг.xlsx (проектное предложение). Режим 16:00–23:00 — допущение финмодели v2. */
  const SLOT = { welcome: 20, intro: 10, quiz: 30, finish: 10, shift: 30 };
  const slotMin = f => SLOT.welcome + SLOT.intro + f.min + SLOT.quiz + SLOT.finish;
  const toMin = t => +t.slice(0, 2) * 60 + +t.slice(3);
  const toTime = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  /* Расписание по дням недели (0 = воскресенье): [фильм, начало]. Фильмы «взрослее» стоят позже. Допущение, не утверждено. */
  const WEEK = {
    1: [["kl", "16:00"], ["ch", "19:20"]],
    2: [["xm", "16:00"], ["ed", "19:15"]],
    3: [["ir", "18:00"]],
    4: [["dom2", "16:00"], ["el", "19:40"]],
    5: [["ir", "18:00"]],
    6: [["dom", "16:00"], ["gr", "19:25"]],
    0: [["gr", "16:00"], ["ed", "19:25"]]
  };
  const CHILD_DISCOUNT = 0.25;
  /* [центр x, верх y, мест]. Вместимость залов 30 / 25 / 18 сохранена; столы на 4 места условные. */
  /* Столы в шахматном порядке: [строки], в строке — число мест. Координаты считаются ниже. */
  function stagger(rows) {
    const out = []; const XS = { 2: [315, 485], 3: [230, 400, 570], 4: [145, 315, 485, 655] };
    rows.forEach((r, i) => r.forEach((n, j) => out.push([XS[r.length][j], 70 + i * 125, n])));
    return out;
  }
  const HALLS = {
    big: { name: "Большой зал", cap: 30, pack: "Базовый", price: 3000, tables: stagger([[2, 4, 2], [2, 2, 3, 2], [4, 2, 3], [2, 2]]) },
    mid: { name: "Средний зал", cap: 25, pack: "Стандартный", price: 3800, tables: stagger([[2, 4, 2], [3, 2, 3, 2], [3, 2, 2]]) },
    small: { name: "Малый зал", cap: 18, pack: "Расширенный", price: 4800, tables: stagger([[2, 4, 2], [3, 2, 3, 2]]) }
  };
  const GUEST_RANGE = { 2: [1, 2], 3: [1, 3], 4: [2, 4] };
  const PACKS = [
    { id: "base", name: "Базовый", unit: 3000, icon: "clap", hall: "Большой зал" },
    { id: "std", name: "Стандартный", unit: 3800, icon: "popcorn", hall: "Средний зал" },
    { id: "ext", name: "Расширенный", unit: 4800, icon: "reel", hall: "Малый зал" }
  ];
  const fmt = n => new Intl.NumberFormat("ru-RU").format(n).replace(/\u00a0/g, "\u00a0") + "\u00a0₽";
  const pad = n => String(n).padStart(2, "0");
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const ruDate = s => { const [y, m, d] = s.split("-"); return d + "." + m + "." + y; };
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(seed) { let s = seed || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function sessions(film, date) {
    const dow = new Date(date + "T12:00:00").getDay();
    return (WEEK[dow] || []).filter(x => x[0] === film.id).map(x => x[1]);
  }
  function daySchedule(dow) {
    return (WEEK[dow] || []).map(([id, t]) => { const f = FILMS.find(x => x.id === id), st = toMin(t), end = st + slotMin(f); return { film: f, start: t, end: toTime(end), cleanEnd: toTime(end + SLOT.shift) }; });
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
  return { FILMS, ageLabel, CHILD_MAX_AGE, KID_ALONE_FROM, WEEK, SLOT, slotMin, daySchedule, toMin, toTime, HALLS, GUEST_RANGE, PACKS, CHILD_DISCOUNT, fmt, iso, ruDate, sessions, busyMap, seatsLeft, total, pad };
})();
