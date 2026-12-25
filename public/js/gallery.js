/* Khushi Dental Clinic — gallery filter + lightbox */
(function () {
  'use strict';
  const masonry = document.getElementById('galleryMasonry');
  const lightbox = document.getElementById('lightbox');
  if (!masonry) return;

  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const chips = $$('[data-gallery-filter]');
  const tiles = $$('.gallery-tile', masonry);
  let visible = tiles.slice();
  let index = 0;
  let lastFocused = null;

  /* ---------- Filter ---------- */
  function applyFilter(filter) {
    visible = [];
    tiles.forEach((tile) => {
      const match = filter === 'All' || tile.dataset.category === filter;
      tile.classList.toggle('is-hidden', !match);
      if (match) {
        visible.push(tile);
        tile.classList.remove('is-visible');
        // eslint-disable-next-line no-unused-expressions
        void tile.offsetWidth;
        tile.classList.add('is-visible');
      }
    });
    chips.forEach((chip) => {
      const active = chip.dataset.galleryFilter === filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-selected', String(active));
    });
  }
  chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.galleryFilter)));

  /* ---------- Lightbox ---------- */
  if (!lightbox) return;
  const lbImage = document.getElementById('lbImage');
  const lbTitle = document.getElementById('lbTitle');
  const lbLabel = document.getElementById('lbLabel');
  const lbCount = document.getElementById('lbCount');

  function render() {
    const tile = visible[index];
    if (!tile) return;
    lbImage.src = tile.dataset.image || '';
    lbImage.alt = tile.dataset.title || '';
    lbTitle.textContent = tile.dataset.title || '';
    lbLabel.textContent = tile.dataset.label || '';
    lbCount.textContent = `${index + 1} / ${visible.length}`;
  }
  function open(tile) {
    index = Math.max(0, visible.indexOf(tile));
    lastFocused = document.activeElement;
    render();
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    const closeBtn = lightbox.querySelector('[data-lb-close]');
    if (closeBtn) closeBtn.focus();
  }
  function close() {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }
  function step(dir) {
    if (!visible.length) return;
    index = (index + dir + visible.length) % visible.length;
    render();
  }

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => open(tile));
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('[data-lb-close]')) close();
    else if (e.target.closest('[data-lb-prev]')) step(-1);
    else if (e.target.closest('[data-lb-next]')) step(1);
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  // Touch swipe
  let touchX = null;
  lightbox.addEventListener('touchstart', (e) => (touchX = e.changedTouches[0].clientX), { passive: true });
  lightbox.addEventListener(
    'touchend',
    (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      touchX = null;
    },
    { passive: true },
  );
})();
