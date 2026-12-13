/* 隐藏入口：连点右上角状态徽章 6 次进入后台管理页 */
(function () {
  var el = document.querySelector(".nav-status");
  if (!el) return;

  el.style.cursor = "pointer";
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.setAttribute("title", "");

  var hits = 0;
  var reset = null;

  function press() {
    hits++;
    if (reset) clearTimeout(reset);
    reset = setTimeout(function () { hits = 0; }, 1400);
    if (hits >= 6) {
      hits = 0;
      window.location.href = "admin.html";
    }
  }

  el.addEventListener("click", press);
  el.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      press();
    }
  });
})();