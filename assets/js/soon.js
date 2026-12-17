(function () {
  const q = new URLSearchParams(location.search), no = q.get("order") || sessionStorage.getItem("kadr_order");
  if (q.get("from") === "booking" || q.get("order")) {
    document.getElementById("soon-lead").textContent = "Мы рады, что наше заведение вас заинтересовало! Ваша анкета — голос «за» создание такого заведения. Спасибо!";
    document.getElementById("soon-note").textContent = "Оплаты и билетов в прототипе нет. Номер заказа условный.";
  }
  if (no && /^KT-\d{6}$/.test(no) && q.get("order")) { const el = document.getElementById("order-no"); el.hidden = false; el.innerHTML = "Условный номер заказа: <b class='num'>" + no + "</b>"; }
})();
