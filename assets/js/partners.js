(function () {
  const $ = s => document.querySelector(s);
  const form = $("#partner-form"), tj = $("#tab-job"), tp = $("#tab-partner");
  function set(job) {
    tj.setAttribute("aria-selected", job); tp.setAttribute("aria-selected", !job); tj.tabIndex = job ? 0 : -1; tp.tabIndex = job ? -1 : 0;
    form.dataset.form = job ? "job" : "partner"; form.elements.kind.value = job ? "job" : "partner";
    form.setAttribute("aria-labelledby", job ? "tab-job" : "tab-partner");
    form.elements.position.placeholder = job ? "Должность, на которую вы претендуете *" : "Организация *";
    form.elements.message.placeholder = job ? "Расскажите о себе и опыте *" : "Ваше предложение *";
  }
  tj.onclick = () => set(true); tp.onclick = () => set(false);
  [tj, tp].forEach(b => b.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const j = b === tp; set(j); (j ? tj : tp).focus(); } }));
  set(true);
})();
