// Bordo Studio: vesolje z utripajočimi zvezdami, utrinkom, planetom z obročem
// in lunami, ki krožijo okoli planetov pri paketih (ena luna = en video na mesec).
(() => {
  const x = 1000, y = 260, r = 150;
  const band = (dy, h) => `<rect x="${x-r}" y="${y+dy}" width="${2*r}" height="${h}" fill="${C.s}"/>`;
  const ring = f => `<path d="${half(x, y, 262, 56, f)}" fill="none" stroke="#ff2340" stroke-width="14" stroke-linecap="round"/><path d="${half(x, y, 230, 46, f)}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  seed = 11;
  let st = stars(260, 1280, 600);
  st = st.replace(/<rect /g, () => (rnd() < .28 ? '<rect class="tw" ' : '<rect '));
  const grid = Array.from({ length: 9 }, (_, i) => `<line x1="${640 + i * 80}" y1="600" x2="${1000 + (i - 4) * 260}" y2="470" stroke="#3b060d" stroke-width="1"/>`).join('')
    + [480, 520, 560].map(yy => `<line x1="560" y1="${yy + 40}" x2="1280" y2="${yy + 40}" stroke="#3b060d" stroke-width="1"/>`).join('');
  document.getElementById('space').innerHTML = st + grid
    + spark(720, 90, 15) + spark(780, 60, 8, '#ff2340') + spark(660, 440, 9) + spark(1220, 520, 11)
    + `<g class="shoot"><line x1="1200" y1="40" x2="1290" y2="0" stroke="#fff" stroke-width="2"/></g>`
    + `<g transform="rotate(-18 ${x} ${y})">${ring(false)}${planet(x, y, r, C.b, C.s, band(-92,13)+band(-44,24)+band(48,10)+band(88,20))}${ring(true)}</g>`
    + `<g fill="none" stroke="#ff2340" stroke-width="2"><path d="M820 70h-30v30"/><path d="M1180 70h30v30"/><path d="M820 450h-30v-30"/><path d="M1180 450h30v-30"/></g>`;

  const moon = document.getElementById('moon');
  if (moon) moon.innerHTML = planet(36, 36, 29, '#fff', '#b9a9ac',
    '<circle cx="27" cy="27" r="6" fill="#b9a9ac"/><circle cx="41" cy="42" r="4" fill="#b9a9ac"/><circle cx="22" cy="46" r="3" fill="#b9a9ac"/>');

  // paketi: lune krožijo
  const orbits = [...document.querySelectorAll('svg[data-n]')].map(s => {
    const n = +s.dataset.n, rr = +s.dataset.r, hot = s.dataset.hot, cx = 100, cy = 56, rx = rr + 46, ry = rx * .36;
    const o = f => `<path d="${half(cx, cy, rx, ry, f)}" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>`;
    s.innerHTML = `<g transform="rotate(-12 100 56)">${o(false)}<g class="back"></g>${planet(cx, cy, rr, hot ? '#ff2340' : C.b, hot ? '#8d0b15' : C.s)}${o(true)}<g class="front"></g></g>`;
    return { n, cx, cy, rx, ry, back: s.querySelector('.back'), front: s.querySelector('.front') };
  });
  const draw = t => orbits.forEach(o => {
    let b = '', f = '';
    for (let i = 0; i < o.n; i++) {
      const a = (i + .5) / o.n * 2 * Math.PI + t, mx = o.cx + o.rx * Math.cos(a), my = o.cy + o.ry * Math.sin(a);
      const m = `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.6" fill="#fff"/>`;
      if (Math.sin(a) < 0) b += m; else f += m;
    }
    o.back.innerHTML = b; o.front.innerHTML = f;
  });
  draw(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const loop = ms => { draw(ms / 9000); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  // po koncu akcije pokaži redne cene
  const deal = document.querySelector('.deal[data-until]');
  if (deal && new Date() > new Date(deal.dataset.until + 'T23:59:59')) {
    deal.remove();
    document.querySelectorAll('.old, .dealterm').forEach(e => e.remove());
    document.querySelectorAll('[data-reg]').forEach(e => { e.textContent = e.dataset.reg; });
  }
})();

/* Hologram: menjava ciljnih skupin v okvirčku pod naslovom */
(function(){
  var box=document.querySelector('.holo-in');if(!box)return;
  var it=box.querySelectorAll('b'),i=0,slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setInterval(function(){
    var a=it[i];i=(i+1)%it.length;var b=it[i];
    a.classList.remove('on');a.classList.add('off');
    setTimeout(function(){a.classList.remove('off');},180);
    b.classList.add('on');
  },slow?2000:700);
})();
