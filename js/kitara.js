// Učenje kitare: razsvetljeno bonsaj drevo, vsaka veja je stopnja učenja.
(() => {
  const lessons = [
    { id:'root',  x:320, y:560, st:'done', k:'Korenine',     t:'Prvi akordi',    p:'Em, Am, C, G, D. Kako držati kitaro in brenkati brez bolečine.', m:['6 lekcij','2 tedna'] },
    { id:'trunk', x:316, y:440, st:'done', k:'Deblo',        t:'Ritem',          p:'Vzorci brenkanja, metronom, menjave akordov v taktu.', m:['8 lekcij','3 tedni'] },
    { id:'l1',    x:150, y:352, st:'next', k:'Leva veja',    t:'Barré akordi',   p:'F, Bm in vsi premični akordi. Ko to obvladaš, je odprt ves vrat.', m:['6 lekcij','4 tedni'] },
    { id:'r1',    x:486, y:290, st:'lock', k:'Desna veja',   t:'Prstna tehnika', p:'Fingerstyle, arpeggiji in palec, ki drži bas.', m:['10 lekcij','6 tednov'] },
    { id:'l2',    x:196, y:196, st:'lock', k:'Zgornja veja', t:'Improvizacija',  p:'Pentatonika, solo čez akorde, igranje po posluhu.', m:['8 lekcij','5 tednov'] },
    { id:'top',   x:330, y:112, st:'lock', k:'Krošnja',      t:'Tvoja pesem',    p:'Priredba ali avtorska pesem, posneta od začetka do konca.', m:['Projekt','Tvoj tempo'] },
  ];
  const label = { done:'osnove', next:'naslednji korak', lock:'za naprednejše' };
  const tree = document.getElementById('tree'), panel = document.getElementById('panel');
  const cx = 320, cy = 250;
  let svg = `<circle cx="${cx}" cy="${cy}" r="250" fill="#1e050a"/><circle cx="${cx}" cy="${cy}" r="196" fill="#2c0710"/><circle cx="${cx}" cy="${cy}" r="140" fill="${C.s}"/>`;
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, r1 = 262, r2 = i % 2 ? 290 : 310;
    svg += `<line x1="${cx+r1*Math.cos(a)}" y1="${cy+r1*Math.sin(a)}" x2="${cx+r2*Math.cos(a)}" y2="${cy+r2*Math.sin(a)}" stroke="${C.g}" stroke-width="2"/>`;
  }
  svg += `<circle cx="${cx}" cy="${cy}" r="222" fill="none" stroke="${C.g}" stroke-width="1" stroke-dasharray="2 8"/>`;
  seed = 5; svg += stars(60, 640, 400);
  // lonec
  svg += `<rect x="160" y="520" width="320" height="20" fill="${C.r}"/><path d="M180 540H460L436 600H204Z" fill="${C.b}"/><rect x="204" y="560" width="232" height="4" fill="${C.s}"/>`;
  svg += `<path d="M250 520Q270 504 300 516M340 516Q370 500 396 520" stroke="${C.i}" stroke-width="4" fill="none"/>`;
  // deblo in veje
  const br = (d, w) => `<path d="${d}" stroke="${C.i}" stroke-width="${w}" fill="none" stroke-linecap="square"/>`;
  svg += br('M318 522C300 470 350 440 318 400C290 366 300 330 340 300C376 272 360 230 330 200C306 176 320 150 330 120', 24);
  svg += br('M312 392C270 380 220 372 160 352', 13) + br('M336 302C390 300 440 300 486 290', 12) + br('M330 204C290 200 240 200 196 196', 9) + br('M300 452C270 446 250 440 236 430', 6);
  // krošnje
  const pad = (x, y, w) => `<ellipse cx="${x}" cy="${y+8}" rx="${w}" ry="${w*.34}" fill="${C.b}"/><ellipse cx="${x-w*.15}" cy="${y}" rx="${w*.8}" ry="${w*.28}" fill="${C.r}"/><ellipse cx="${x+w*.35}" cy="${y-4}" rx="${w*.45}" ry="${w*.2}" fill="${C.r}"/>`;
  svg += pad(150,340,92) + pad(490,278,86) + pad(196,186,70) + pad(330,104,96) + pad(232,424,34);
  svg += spark(330,40,14,C.g) + spark(420,70,7,C.g) + spark(240,62,6,C.w) + spark(560,200,8,C.g) + spark(80,260,7,C.w);
  [[110,430],[540,380],[470,470],[160,480]].forEach(([x, y]) => svg += `<rect x="${x}" y="${y}" width="8" height="8" fill="${C.r}" transform="rotate(45 ${x+4} ${y+4})"/>`);
  // vozlišča
  lessons.forEach(l => {
    const f = l.st === 'done' ? C.g : l.st === 'next' ? '#000' : C.b, s = l.st === 'lock' ? C.s : C.g;
    svg += `<g class="node" data-id="${l.id}" tabindex="0" role="button" aria-label="${l.t}"><rect x="${l.x-15}" y="${l.y-15}" width="30" height="30" fill="${f}" stroke="${s}" stroke-width="3" transform="rotate(45 ${l.x} ${l.y})"/>`
      + (l.st === 'next' ? `<rect x="${l.x-5}" y="${l.y-5}" width="10" height="10" fill="${C.g}" transform="rotate(45 ${l.x} ${l.y})"/>` : '')
      + `<text x="${l.x+26}" y="${l.y+5}" fill="#fff" font-family="Barlow Condensed,Bahnschrift,Arial Narrow,sans-serif" font-weight="700" font-size="15" letter-spacing="1">${l.t.toUpperCase()}</text></g>`;
  });
  tree.innerHTML = svg;

  const show = id => {
    const l = lessons.find(z => z.id === id);
    panel.innerHTML = `<div class="k">${l.k} · ${label[l.st]}</div><h2>${l.t}</h2><p>${l.p}</p><div class="meta"><span>${l.m[0]}</span><span>${l.m[1]}</span></div><a class="go" href="mailto:kitara@bordornik.com?subject=${encodeURIComponent('Učenje kitare: ' + l.t)}">Prijavi se</a>`;
  };
  tree.querySelectorAll('.node').forEach(n => {
    n.addEventListener('click', () => show(n.dataset.id));
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(n.dataset.id); } });
  });
  show('l1');
})();
