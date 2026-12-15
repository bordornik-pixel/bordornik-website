// Zgodba: drevo kot vezje, na glavo. Korenine zgoraj, med branjem raste navzdol,
// na koncu se odpre krošnja iz čipov. Ko je veja zrasla, po njej tečejo impulzi.
(() => {
  const svg = document.getElementById('utree'), wrap = document.getElementById('stwrap');
  const R = '#ff2a3a', B = '#6b0f1a', W = '#fff';
  const g = (d, w, a, b, red) =>
    `<path class="grow${red ? ' red' : ''}" pathLength="1" d="${d}" stroke-width="${w}" data-a="${a}" data-b="${b}"/>` +
    `<path class="pulse" pathLength="1" d="${d}" data-p="${b}" style="animation-delay:${(a * 7) % 2.4}s"/>`;
  const chip = (x, y, w, h, a, b, fill) => {
    const c = Math.min(12, h / 3);
    let pins = '';
    for (let px = x + 10; px < x + w - 8; px += 12) pins += `<rect x="${px}" y="${y + h}" width="4" height="8" fill="${W}"/>`;
    return `<g class="pop" data-a="${a}" data-b="${b}"><polygon points="${x},${y} ${x + w - c},${y} ${x + w},${y + c} ${x + w},${y + h} ${x + c},${y + h} ${x},${y + h - c}" fill="${fill}"/>${pins}<rect x="${x + 8}" y="${y + 8}" width="${w * .4}" height="4" fill="${W}" opacity=".8"/></g>`;
  };
  const node = (x, y, s, a, b, c = W) => `<g class="pop" data-a="${a}" data-b="${b}"><rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" fill="${c}"/></g>`;
  let v = '';
  // korenine (zgoraj, kot sledi na tiskanini)
  v += g('M300 166V120L250 70V0', 6, 0, .1) + g('M300 166V130L360 70H430L470 30V0', 6, 0, .1)
     + g('M300 150H200L160 110H80', 3, .02, .12, 1) + g('M300 140H390L420 110H540', 3, .02, .12, 1)
     + g('M250 70H210L190 50V16', 2, .04, .12) + g('M430 70V40', 2, .05, .12);
  v += node(80, 110, 10, .1, .12, R) + node(540, 110, 10, .1, .12, R) + node(190, 16, 8, .1, .12) + node(430, 40, 8, .1, .12);
  // zemlja
  v += `<rect x="40" y="166" width="520" height="10" fill="${R}"/><rect x="40" y="180" width="520" height="4" fill="${B}"/>`;
  // deblo: glavno vodilo z dvema vzporednima linijama
  v += g('M300 184V300L320 320V420L300 440V600', 14, .1, .52)
     + g('M280 184V300L300 320V420L280 440V600', 3, .12, .52, 1) + g('M320 184V300L340 320V420L320 440V600', 3, .12, .52, 1);
  // veje
  v += g('M300 470H230L170 530V600', 8, .45, .62) + g('M300 520H370L430 580V640', 8, .5, .67)
     + g('M300 600L240 660V700', 6, .58, .74) + g('M300 600L360 660V720', 6, .6, .76)
     + g('M170 600L120 650V676', 4, .6, .74, 1) + g('M430 640L490 700V712', 4, .64, .78, 1);
  // poglavja na deblu
  v += node(300, 250, 16, .2, .24, R) + node(310, 380, 16, .36, .4, R) + node(300, 540, 16, .5, .54, R);
  // krošnja iz čipov
  v += chip(70, 676, 110, 56, .76, .86, R) + chip(430, 712, 120, 60, .78, .88, B) + chip(185, 700, 110, 54, .8, .9, B)
     + chip(310, 720, 120, 58, .82, .92, R) + chip(200, 790, 220, 74, .86, .96, R) + chip(440, 800, 110, 48, .9, .98, B);
  [[120, 760], [250, 878], [470, 870], [60, 750], [540, 790]].forEach(([x, y], i) => v += node(x, y, 8, .92 + i * .015, .96 + i * .01));
  svg.innerHTML = v;

  const els = [...svg.querySelectorAll('[data-a]')], pulses = [...svg.querySelectorAll('.pulse')];
  const cl = x => Math.max(0, Math.min(1, x));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const upd = () => {
    const r = wrap.getBoundingClientRect();
    const p = still ? 1 : cl((innerHeight * .55 - r.top) / (r.height - innerHeight * .9));
    els.forEach(e => {
      const a = +e.dataset.a, b = +e.dataset.b, t = cl((p - a) / ((b - a) || 1e-3));
      if (e.classList.contains('grow')) e.style.strokeDashoffset = 1 - t;
      else e.style.transform = `scale(${t})`;
    });
    pulses.forEach(e => { e.style.opacity = p >= +e.dataset.p ? .9 : 0; });
  };
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
})();
