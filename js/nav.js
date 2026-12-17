// Spustni meni na manjših zaslonih.
(() => {
  const top = document.querySelector('.top'), btn = top && top.querySelector('.menu-btn');
  if (!btn) return;
  const set = open => { top.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(!top.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) set(false); });
})();

// Spustna menija »Bordo Studio« in »Učenje kitare«.
(() => {
  document.querySelectorAll('.top .dd').forEach(dd => {
    const btn = dd.querySelector('.dd-btn');
    const set = open => { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', e => { e.stopPropagation(); set(!dd.classList.contains('open')); });
    document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    const here = location.pathname.replace(/index\.html$/, '');
    dd.querySelectorAll('.dd-menu a').forEach(a => {
      const u = new URL(a.href);
      if (!u.hash && u.pathname === here) a.setAttribute('aria-current', 'page');
    });
  });
})();

// Klik na povezavo v meniju zapre meni (tudi pri skoku znotraj iste strani, npr. #cenik).
(() => {
  const top = document.querySelector('.top');
  if (!top) return;
  top.querySelectorAll('nav a').forEach(a => a.addEventListener('click', e => {
    const u = new URL(a.href);
    if (u.hash && u.pathname === location.pathname) {
      const t = document.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (t) { e.preventDefault(); history.replaceState(null, '', u.hash); t.scrollIntoView({ behavior: 'smooth' }); }
    }
    top.classList.remove('open');
    const mb = top.querySelector('.menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false');
    top.querySelectorAll('.dd').forEach(dd => {
      dd.classList.remove('open');
      const b = dd.querySelector('.dd-btn'); if (b) b.setAttribute('aria-expanded', 'false');
      if (dd.contains(a)) { dd.classList.add('shut'); dd.addEventListener('mouseleave', () => dd.classList.remove('shut'), { once: true }); }
    });
  }));
})();
