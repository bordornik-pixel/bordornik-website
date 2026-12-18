// Učenje kitare: šest strun, ki zanihajo ob dotiku (in same vsakih nekaj sekund),
// ter neonski bonsaj, kjer je vsako vozlišče mejnik na poti (podatki z ucenjekitare.eu).
(() => {
  const A = '#FF9F1C', G = '#FFD166', D = '#8a3b00', S = '#3a1a05', I = '#f4ecd8';

  /* ---------- strune ---------- */
  const sv = document.getElementById('strings');
  let s = '';
  for (let i = 0; i < 6; i++) {
    const y = 20 + i * 30, amp = 3 + i * .8, w = 1 + i * .55;
    let d = `M0 ${y}`;
    for (let x = 0; x <= 1280; x += 40) d += ` L${x} ${(y + Math.sin(x / 1280 * Math.PI) * amp * (x % 80 ? 1 : -1)).toFixed(1)}`;
    s += `<rect x="0" y="${y - 14}" width="1280" height="28" fill="transparent" data-i="${i}"/>`;
    s += `<path class="s" data-i="${i}" d="${d}" fill="none" stroke="${i < 3 ? G : A}" stroke-width="${w.toFixed(1)}"/>`;
  }
  for (let f = 1; f < 8; f++) s += `<rect x="${f * 160}" y="6" width="3" height="168" fill="${S}"/>`;
  sv.innerHTML = s;
  const strum = i => {
    const p = sv.querySelector(`.s[data-i="${i}"]`);
    p.classList.remove('on'); void p.getBoundingClientRect(); p.classList.add('on');
  };
  sv.addEventListener('pointerover', e => { const i = e.target.dataset.i; if (i != null) strum(i); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => { for (let i = 0; i < 6; i++) setTimeout(() => strum(i), i * 70); }, 5200);
    setTimeout(() => { for (let i = 0; i < 6; i++) setTimeout(() => strum(i), i * 70); }, 700);
  }

  /* ---------- bonsaj: pot učenja ---------- */
  const steps = [
    { id: 'root',  x: 320, y: 560, k: 'Korenine · začetek',     t: 'Testna ura',   p: 'Spoznavna ura brez obveznosti. Spoznamo tvoje cilje, prikažem sistem učenja in preizkusiš prva dva akorda.', m: ['45 minut', 'Brezplačno'] },
    { id: 'trunk', x: 316, y: 430, k: 'Deblo · 1. mesec',        t: 'Prvi akordi',  p: 'Obvladaš osnovne akorde in pravilno držo. Začneš čutiti ritem.', m: ['4 ure', '1 mesec'] },
    { id: 'l1',    x: 150, y: 352, k: 'Leva veja · 3 meseci',    t: 'Prva pesem',   p: 'Samozavestno zaigraš komad na pikniku ali pred prijatelji.', m: ['12 ur', '3 meseci'] },
    { id: 'r1',    x: 486, y: 290, k: 'Desna veja · 6 mesecev',  t: 'Repertoar',    p: 'Imaš nabor več pesmi. Menjave akordov so tekoče.', m: ['Več pesmi', '6 mesecev'] },
    { id: 'top',   x: 330, y: 112, k: 'Krošnja · 1 leto',        t: 'Samostojnost', p: 'Večina slovenskih komadov ti ne dela težav. Sam se naučiš nove pesmi.', m: ['Brez učitelja', '1 leto'] },
  ];
  // angleška različica (stran /en/): ista vozlišča, prevedena besedila
  const EN = (document.documentElement.lang || "").slice(0, 2) === "en";
  const stepsEn = {
    root:  { k: "Roots · start",           t: "Trial lesson", p: "A no-strings intro lesson. We go over your goals, I show you the learning system and you try your first two chords.", m: ["45 minutes", "Free"] },
    trunk: { k: "Trunk · month 1",         t: "First chords", p: "You master the basic chords and the right posture. You start to feel the rhythm.", m: ["4 hours", "1 month"] },
    l1:    { k: "Left branch · 3 months",  t: "First song",   p: "You confidently play a song at a picnic or in front of friends.", m: ["12 hours", "3 months"] },
    r1:    { k: "Right branch · 6 months", t: "Repertoire",   p: "You have a set of several songs. Your chord changes are smooth.", m: ["Several songs", "6 months"] },
    top:   { k: "Treetop · 1 year",        t: "Independence", p: "Most popular songs give you no trouble. You learn new songs on your own.", m: ["No teacher", "1 year"] },
  };
  if (EN) steps.forEach(st => Object.assign(st, stepsEn[st.id]));
  const BOOK = EN ? 'Book a free lesson' : 'Rezerviraj brezplačno uro';
  const tree = document.getElementById('tree'), panel = document.getElementById('panel');
  const cx = 320, cy = 250;
  let v = `<circle cx="${cx}" cy="${cy}" r="250" fill="#140a03"/><circle cx="${cx}" cy="${cy}" r="196" fill="#1d0f04"/><circle cx="${cx}" cy="${cy}" r="140" fill="#2a1505"/>`;
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, r1 = 262, r2 = i % 2 ? 290 : 310;
    v += `<line x1="${cx + r1 * Math.cos(a)}" y1="${cy + r1 * Math.sin(a)}" x2="${cx + r2 * Math.cos(a)}" y2="${cy + r2 * Math.sin(a)}" stroke="${A}" stroke-width="2"/>`;
  }
  v += `<circle cx="${cx}" cy="${cy}" r="222" fill="none" stroke="${A}" stroke-width="1" stroke-dasharray="2 8"/>`;
  // lonec
  v += `<rect x="160" y="520" width="320" height="18" fill="${A}"/><path d="M180 538H460L436 600H204Z" fill="${D}"/><rect x="204" y="558" width="232" height="4" fill="${S}"/>`;
  // deblo in veje (kot vezje s 45° koleni)
  const br = (d, w) => `<path d="${d}" stroke="${I}" stroke-width="${w}" fill="none" stroke-linecap="square" stroke-linejoin="miter"/>`;
  v += br('M318 520V470L340 448V400L300 360V320L340 280V200L320 180V120', 22);
  v += br('M306 372H220L160 352', 12) + br('M338 290H430L486 290', 11) + br('M330 200H260L196 196', 8) + br('M316 470H260L236 446', 6);
  // krošnje: porezane ploščice
  const pad = (x, y, w, h, c) => `<polygon points="${x - w / 2},${y - h / 2} ${x + w / 2 - 14},${y - h / 2} ${x + w / 2},${y - h / 2 + 14} ${x + w / 2},${y + h / 2} ${x - w / 2 + 14},${y + h / 2} ${x - w / 2},${y + h / 2 - 14}" fill="${c}"/>`;
  v += pad(150, 340, 170, 44, D) + pad(162, 330, 120, 28, A) + pad(490, 280, 160, 42, D) + pad(500, 270, 110, 26, A)
     + pad(196, 186, 120, 34, D) + pad(206, 178, 80, 20, A) + pad(330, 104, 190, 52, D) + pad(320, 94, 130, 30, A) + pad(232, 436, 60, 20, A);
  v += spark(330, 40, 14, G) + spark(420, 70, 7, G) + spark(240, 62, 6, '#fff') + spark(560, 200, 8, G) + spark(80, 260, 7, '#fff');
  steps.forEach(l => {
    v += `<g class="node" data-id="${l.id}" tabindex="0" role="button" aria-label="${l.t}"><rect x="${l.x - 15}" y="${l.y - 15}" width="30" height="30" fill="#000" stroke="${G}" stroke-width="3" transform="rotate(45 ${l.x} ${l.y})"/><rect x="${l.x - 6}" y="${l.y - 6}" width="12" height="12" fill="${G}" transform="rotate(45 ${l.x} ${l.y})"/>`
      + `<text x="${l.x + 26}" y="${l.y + 5}" fill="#fff" font-family="Chakra Petch,Barlow Condensed,sans-serif" font-weight="700" font-size="15" letter-spacing="1">${l.t.toUpperCase()}</text></g>`;
  });
  tree.innerHTML = v;
  const show = id => {
    const l = steps.find(z => z.id === id);
    tree.querySelectorAll('.node').forEach(n => n.classList.toggle('sel', n.dataset.id === id));
    panel.innerHTML = `<div class="k">${l.k}</div><h3>${l.t}</h3><p>${l.p}</p><div class="meta"><span>${l.m[0]}</span><span>${l.m[1]}</span></div><a class="btn" href="tel:+38670736738">${BOOK}</a>`;
  };
  tree.querySelectorAll('.node').forEach(n => {
    n.addEventListener('click', () => show(n.dataset.id));
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(n.dataset.id); } });
  });
  show('root');
})();

/* izjave: razpri ob kliku, najprej 3, nato vse */
(() => {
  const d = document.querySelector('.rev');
  if (!d) return;
  d.querySelector('.rev-more').addEventListener('click', () => d.classList.add('all'));
  const openIf = () => { if (location.hash === '#izjave') { d.open = true; } };
  openIf(); addEventListener('hashchange', openIf);
})();
