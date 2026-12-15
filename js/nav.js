// Spustni meni na manjših zaslonih.
(() => {
  const top = document.querySelector('.top'), btn = top && top.querySelector('.menu-btn');
  if (!btn) return;
  const set = open => { top.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(!top.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) set(false); });
})();
