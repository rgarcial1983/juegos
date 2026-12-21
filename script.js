// Filtro de juegos por categoría: Todos / Lengua y Palabras / Matemáticas y Tiempo
document.addEventListener("DOMContentLoaded", function () {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".kid-card");

  if (!buttons.length || !cards.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      buttons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      cards.forEach(function (card) {
        var category = card.getAttribute("data-category");
        var show = filter === "all" || category === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });
});
