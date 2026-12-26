/* Khushi Dental Clinic — services category filter */
(function () {
  'use strict';
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(grid.querySelectorAll('.service-card'));
  const empty = document.getElementById('filterEmpty');

  function apply(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === 'All' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) shown += 1;
    });
    if (empty) empty.hidden = shown !== 0;
    chips.forEach((chip) => {
      const active = chip.dataset.filter === filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-selected', String(active));
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => apply(chip.dataset.filter));
  });
})();
