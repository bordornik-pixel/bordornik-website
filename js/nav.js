// Spustni meni na manjših zaslonih.
(() => {
  const top = document.querySelector('.top'), btn = top && top.querySelector('.menu-btn');
  if (!btn) return;
  const set = open => { top.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(!top.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) set(false); });
})();

// Spustni meni »Bordo Studio«.
(() => {
  document.querySelectorAll('.top .dd').forEach(dd => {
    const btn = dd.querySelector('.dd-btn');
    const set = open => { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', e => { e.stopPropagation(); set(!dd.classList.contains('open')); });
    document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    const here = location.pathname.replace(/index\.html$/, '');
    dd.querySelectorAll('.dd-menu a').forEach(a => {
      if (new URL(a.href).pathname === here) a.setAttribute('aria-current', 'page');
    });
  });
})();
