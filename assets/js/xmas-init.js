/* Определяет, включать ли зимнее оформление: с 1 декабря по 31 января (месяцы 11 и 0). ?xmas=1 / ?xmas=0 — ручной просмотр. */
(function () {
  var m = new Date().getMonth(), q = location.search, v = null;
  try { v = sessionStorage.getItem("kadr_xmas"); } catch (e) {}
  if (/[?&]xmas=1/.test(q)) v = "1"; else if (/[?&]xmas=0/.test(q)) v = "0";
  try { if (v) sessionStorage.setItem("kadr_xmas", v); } catch (e) {}
  if (v === "1" || (v !== "0" && (m === 11 || m === 0))) document.documentElement.classList.add("xmas");
})();
