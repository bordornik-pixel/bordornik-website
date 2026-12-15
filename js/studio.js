// Bordo Studio: vesolje v glavi, lune pri paketih (ena luna = en video), samodejni konec akcije.
(() => {
  // planet z obročem
  const x = 1010, y = 250, r = 150;
  const band = (dy, h) => `<rect x="${x-r}" y="${y+dy}" width="${2*r}" height="${h}" fill="${C.s}"/>`;
  const ring = f => `<path d="${half(x, y, 260, 55, f)}" fill="none" stroke="${C.r}" stroke-width="14" stroke-linecap="round"/><path d="${half(x, y, 228, 45, f)}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  document.getElementById('space').innerHTML = stars(240, 1280, 540)
    + spark(720, 90, 15) + spark(780, 60, 8, C.r) + spark(660, 440, 9) + spark(1220, 470, 11)
    + `<g transform="rotate(-18 ${x} ${y})">${ring(false)}${planet(x, y, r, C.b, C.s, band(-92,13)+band(-44,24)+band(48,10)+band(88,20))}${ring(true)}</g>`;

  // luna pri posameznem videu
  document.getElementById('moon').innerHTML = planet(36, 36, 29, '#fff', '#b9a9ac',
    '<circle cx="27" cy="27" r="6" fill="#b9a9ac"/><circle cx="41" cy="42" r="4" fill="#b9a9ac"/><circle cx="22" cy="46" r="3" fill="#b9a9ac"/>');

  // paketi: število lun = število videov na mesec
  document.querySelectorAll('svg[data-n]').forEach(s => {
    const n = +s.dataset.n, rr = +s.dataset.r, hot = s.dataset.hot, cx = 100, cy = 56, rx = rr + 46, ry = rx * .36;
    let back = '', front = '';
    for (let i = 0; i < n; i++) {
      const a = (i + .5) / n * 2 * Math.PI, mx = cx + rx * Math.cos(a), my = cy + ry * Math.sin(a);
      const m = `<circle cx="${mx}" cy="${my}" r="4.6" fill="#fff"/>`;
      if (Math.sin(a) < 0) back += m; else front += m;
    }
    const o = f => `<path d="${half(cx, cy, rx, ry, f)}" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>`;
    s.innerHTML = `<g transform="rotate(-12 100 56)">${o(false)}${planet(cx, cy, rr, hot ? C.r : C.b, hot ? '#8d0b15' : C.s)}${back}${o(true)}${front}</g>`;
  });

  // po koncu akcije pokaži redne cene
  const deal = document.querySelector('.deal[data-until]');
  if (deal && new Date() > new Date(deal.dataset.until + 'T23:59:59')) {
    deal.remove();
    document.querySelectorAll('.old, .dealterm').forEach(e => e.remove());
    document.querySelectorAll('[data-reg]').forEach(e => { e.textContent = e.dataset.reg; });
  }
})();
