// Zgodba: vezje ob dnevniku se riše sproti s scrollanjem (nič ne stoji fiksno na zaslonu).
// Glavna sled teče navzdol s 45° koleni, k vsakemu vnosu gre odcep s pinom, ki zasveti,
// ko ga sled doseže. Naslovi se "dekodirajo" iz naključnih znakov, ko pridejo na zaslon.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sec = document.getElementById('zlog'), svg = document.getElementById('trace');
  const items = [...sec.querySelectorAll('.log li')];
  const NS = 'http://www.w3.org/2000/svg';
  let on = [], pins = [], spark, total = 1, marks = [];

  const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  // dolžina na poti, kjer pot doseže višino y (poti gredo samo navzdol)
  const atY = (path, y, max) => { let lo = 0, hi = max; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (path.getPointAtLength(m).y < y) lo = m; else hi = m; } return lo; };

  const build = () => {
    const narrow = innerWidth <= 980;
    const W = narrow ? 44 : 150, x0 = narrow ? 8 : 24, xb = narrow ? 30 : 110;
    const sr = sec.getBoundingClientRect();
    const ys = items.map(li => li.getBoundingClientRect().top - sr.top + (narrow ? 12 : 30));
    const H = sr.height;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let d = `M${x0} 0`, x = x0;
    const branches = [];
    ys.forEach((y, i) => {
      const nx = narrow ? x0 : (i % 2 ? x0 + 22 : x0);
      if (nx !== x) { d += ` V${y - 60} L${nx} ${y - 60 + Math.abs(nx - x)}`; x = nx; }
      d += ` V${y}`;
      branches.push(`M${x} ${y} H${xb - 16} L${xb} ${y - 16}`);
    });
    d += ` V${H}`;
    svg.innerHTML = '';
    [d, ...branches].forEach(p => svg.appendChild(mk('path', { d: p, class: 'tr', 'stroke-width': narrow ? 3 : 4 })));
    const main = mk('path', { d, class: 'on', 'stroke-width': narrow ? 3 : 4, pathLength: 1 });
    svg.appendChild(main);
    on = [main, ...branches.map(p => { const e = mk('path', { d: p, class: 'on', 'stroke-width': 3, pathLength: 1 }); svg.appendChild(e); return e; })];
    pins = ys.map(y => { const e = mk('rect', { class: 'pin', x: xb - 7, y: y - 23, width: 14, height: 14, transform: `rotate(45 ${xb} ${y - 16})` }); svg.appendChild(e); return e; });
    spark = mk('rect', { class: 'spark', width: 8, height: 8, x: -4, y: -4 });
    svg.appendChild(spark);
    total = main.getTotalLength();
    marks = ys.map(y => atY(main, y, total));
    upd();
  };

  const upd = () => {
    if (!on.length) return;
    const main = on[0];
    const len = still ? total : atY(main, innerHeight * 0.62 - sec.getBoundingClientRect().top, total);
    main.style.strokeDashoffset = 1 - len / total;
    const p = main.getPointAtLength(len);
    spark.setAttribute('transform', `translate(${p.x} ${p.y})`);
    spark.style.display = len <= 0 || len >= total - 1 ? 'none' : '';
    marks.forEach((m, i) => {
      const t = Math.max(0, Math.min(1, (len - m) / 60));
      on[i + 1].style.strokeDashoffset = 1 - t;
      pins[i].classList.toggle('lit', len >= m);
      if (len >= m && !items[i].classList.contains('in')) { items[i].classList.add('in'); decode(items[i].querySelector('.dec')); }
    });
  };

  // dekodiranje besedila: znaki se naključno menjajo, dokler se ne ustalijo
  const glyphs = '01<>/\\[]{}#*+=_$%&@';
  function decode(el) {
    if (!el || still || el.dataset.done) return;
    el.dataset.done = 1;
    const text = el.dataset.text || el.textContent;
    el.dataset.text = text;
    let f = 0;
    const steps = 18;
    const tick = () => {
      f++;
      const fixed = Math.floor(text.length * f / steps);
      el.innerHTML = [...text].map((c, i) => i < fixed || c === ' ' ? c : `<span class="x">${glyphs[(Math.random() * glyphs.length) | 0]}</span>`).join('');
      if (f < steps) setTimeout(tick, 45); else el.textContent = text;
    };
    tick();
  }

  document.querySelectorAll('.zg-hero .dec').forEach(decode);
  if (still) items.forEach(li => li.classList.add('in'));
  addEventListener('scroll', upd, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  if (document.fonts) document.fonts.ready.then(build);
  build();
})();
