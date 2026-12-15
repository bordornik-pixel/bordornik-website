// Zgodba: drevo na glavo. Korenine zgoraj, med branjem raste navzdol, na koncu se odpre krošnja.
(() => {
  const svg = document.getElementById('utree'), wrap = document.getElementById('stwrap');
  const g = (d, w, a, b) => `<path class="grow" pathLength="1" d="${d}" stroke-width="${w}" data-a="${a}" data-b="${b}"/>`;
  const pad = (x, y, w, a, b) => `<g class="pop" data-a="${a}" data-b="${b}"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.36}" fill="${C.b}"/><ellipse cx="${x-w*.12}" cy="${y+8}" rx="${w*.78}" ry="${w*.26}" fill="${C.r}"/><ellipse cx="${x+w*.38}" cy="${y+14}" rx="${w*.42}" ry="${w*.18}" fill="${C.r}"/></g>`;
  const dia = (x, y, s, a, b, c = C.g) => `<g class="pop" data-a="${a}" data-b="${b}"><rect x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" fill="${c}" transform="rotate(45 ${x} ${y})"/></g>`;
  let v = '';
  seed = 21; v += stars(70, 600, 160);
  // korenine
  v += g('M300 170C300 120 260 90 200 60C170 45 150 20 140 0', 8, 0, .1)
     + g('M300 170C310 110 360 90 420 70C460 55 480 30 490 5', 7, 0, .1)
     + g('M300 170C296 120 300 70 310 10', 5, 0, .1)
     + g('M250 100C220 100 180 110 120 100', 3, .02, .12)
     + g('M380 85C420 100 470 100 540 90', 3, .02, .12)
     + g('M200 60C190 40 200 20 215 0', 2, .04, .12);
  // zemlja
  v += `<rect x="40" y="166" width="520" height="12" fill="${C.r}"/><rect x="40" y="178" width="520" height="5" fill="${C.b}"/>`;
  // deblo
  v += g('M300 183C290 260 320 320 300 400', 26, .1, .32) + g('M300 400C282 470 318 520 300 600', 22, .3, .52);
  // veje
  v += g('M300 470C250 500 200 520 140 600', 12, .45, .62) + g('M300 520C350 550 410 570 460 640', 12, .5, .67)
     + g('M300 598C270 650 240 690 210 740', 9, .58, .76) + g('M300 598C330 650 360 700 400 750', 9, .6, .78)
     + g('M140 600C120 630 100 660 90 700', 5, .6, .76) + g('M460 640C490 670 510 700 515 740', 5, .64, .8);
  // poglavja na deblu
  v += dia(300, 260, 18, .2, .24) + dia(300, 420, 18, .38, .42) + dia(300, 560, 18, .56, .6);
  // krošnja
  v += pad(120, 700, 100, .76, .86) + pad(480, 735, 100, .78, .88) + pad(215, 770, 92, .8, .9) + pad(400, 790, 96, .82, .92) + pad(300, 820, 150, .84, .95);
  [[150,740],[260,800],[350,860],[450,770],[90,720],[520,760],[300,880]].forEach(([x, y], i) => v += dia(x, y, 14, .9 + i*.012, .94 + i*.012));
  svg.innerHTML = v;

  const els = [...svg.querySelectorAll('[data-a]')];
  const cl = x => Math.max(0, Math.min(1, x));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const upd = () => {
    const r = wrap.getBoundingClientRect();
    const p = still ? 1 : cl((innerHeight * .55 - r.top) / (r.height - innerHeight * .35));
    els.forEach(e => {
      const a = +e.dataset.a, b = +e.dataset.b, t = cl((p - a) / ((b - a) || 1e-3));
      if (e.classList.contains('grow')) e.style.strokeDashoffset = 1 - t;
      else e.style.transform = `scale(${t})`;
    });
  };
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
})();
