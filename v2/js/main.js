// Menú de navegación desplegable en pantallas angostas
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }

  toggle.addEventListener("click", function () {
    setOpen(!menu.classList.contains("is-open"));
  });

  // Cerrar al elegir un enlace, con Escape o al volver a pantalla ancha
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", function (e) {
    if (e.matches) setOpen(false);
  });
})();

// Si un video aún no está subido a media/, mostrar la foto de portada en su lugar
(function () {
  document.querySelectorAll(".story-item video").forEach(function (video) {
    function usePoster() {
      var img = document.createElement("img");
      img.src = video.getAttribute("poster");
      img.alt = "";
      video.replaceWith(img);
    }
    // El error puede ocurrir antes de que corra este script
    if (video.error) usePoster();
    else video.addEventListener("error", usePoster);
  });
})();
