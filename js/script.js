// PRIME POOL SERVICE — script mínimo: año en el pie y cierre del menú
// móvil al tocar un enlace.

(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var menu = document.getElementById("menu");
  if (menu) {
    menu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show") && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
  }
})();
