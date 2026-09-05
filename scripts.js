/**
 * Portal Educativo Infantil - Script de interacción y filtros
 */
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const gameCards = document.querySelectorAll('.kid-card');

  // Lógica de filtrado de juegos por asignatura
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Modificar estado visual de los botones
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedFilter = button.getAttribute('data-filter');

      gameCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (selectedFilter === 'all' || cardCategory === selectedFilter) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          
          // Micro-animación suave al aparecer
          requestAnimationFrame(() => {
            card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Efecto de sonido visual o vibración táctil al pulsar los botones en móvil
  const playButtons = document.querySelectorAll('.play-btn');
  playButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(30); // Respuesta háptica sutil en móviles
      }
    });
  });
});