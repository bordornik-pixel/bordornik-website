// Domača stran: pahljača črt in črtna koda. Vse ploskovno.
(() => {
  // pahljača: ravne črte, ki skupaj tvorijo krivuljo v spodnjem desnem kotu
  let f = '';
  for (let i = 0; i <= 44; i++) {
    f += `<line x1="1280" y1="${700 - i * 11}" x2="${1280 - i * 15}" y2="700" stroke="${i % 6 === 0 ? '#ffffff' : '#d0111f'}" stroke-width="1" opacity="${i % 6 === 0 ? .5 : .75}"/>`;
  }
  document.getElementById('fan').innerHTML = f;
  // črtna koda (vedno enaka)
  const w = [3,1,2,1,4,1,1,2,3,1,2,2,1,3,1,1,2,4,1,2];
  document.getElementById('barcode').innerHTML = w.map(x => `<i style="width:${x}px"></i>`).join('');
})();

/* Trak s podstranmi: sam se vrti, lahko ga povlečeš (miška, prst, sledilna ploščica) ali klikneš. */
(() => {
  const box = document.querySelector('.strip .in');
  if (!box) return;
  const track = document.createElement('div');
  track.className = 'track';
  while (box.firstChild) track.appendChild(box.firstChild);
  box.appendChild(track);
  box.classList.add('js');
  const items = [...track.querySelectorAll('a')];
  items.forEach(a => a.setAttribute('draggable', 'false'));
  for (let k = 0; k < 3; k++) items.forEach(a => {
    const c = a.cloneNode(true);
    c.tabIndex = -1;
    c.setAttribute('aria-hidden', 'true');
    track.appendChild(c);
  });

  let W = 0;
  const measure = () => { W = track.children[items.length].offsetLeft - track.children[0].offsetLeft; };
  measure();
  addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED = still ? 0 : -55;           // px/s, v levo
  let x = 0, v = SPEED, hold = false, hover = false;
  let down = false, moved = false, sx = 0, sPos = 0, lx = 0, lt = 0;

  const norm = () => { if (W > 0) { while (x <= -W) x += W; while (x > 0) x -= W; } };
  let last = performance.now();
  const frame = t => {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!down) {
      const target = hover || hold ? 0 : SPEED;
      v += (target - v) * Math.min(1, dt * 2.2);   // zalet po potegu se umiri nazaj v vrtenje
      x += v * dt;
    }
    norm();
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  box.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    down = true; moved = false; sx = lx = e.clientX; sPos = x; lt = performance.now(); v = 0;
  });
  box.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; box.classList.add('drag'); box.setPointerCapture(e.pointerId); }
    if (moved) {
      x = sPos + dx;
      const now = performance.now();
      v = Math.max(-2500, Math.min(2500, (e.clientX - lx) / Math.max(8, now - lt) * 1000));
      lx = e.clientX; lt = now;
    }
  });
  const up = () => {
    if (!down) return;
    down = false; box.classList.remove('drag');
    if (performance.now() - lt > 120) v = 0;   // spustil brez zamaha
  };
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', up);
  // če je bil poteg, to ni klik na podstran
  box.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

  box.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // navpično drsenje strani pusti pri miru
    e.preventDefault();
    x -= e.deltaX; v = 0;
  }, { passive: false });

  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  box.addEventListener('pointerleave', () => { hover = false; });
  box.addEventListener('focusin', () => { hold = true; });
  box.addEventListener('focusout', () => { hold = false; });
})();
