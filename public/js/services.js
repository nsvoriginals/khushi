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
      if (match) {
        shown += 1;
        // re-trigger a tiny entrance so the grid doesn't feel static
        card.classList.remove('is-visible');
        // eslint-disable-next-line no-unused-expressions
        void card.offsetWidth;
        card.style.setProperty('--d', `${Math.min(shown, 8) * 35}ms`);
        card.classList.add('is-visible');
      }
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
