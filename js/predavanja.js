// Predavanja: zvočni val iz pokončnih stolpcev, ki se izmenično dvigujejo kot glas.
(() => {
  const w = document.getElementById('wave');
  let s = '<rect x="0" y="129" width="520" height="2" fill="#0a5a66"/>';
  const n = 40;
  for (let i = 0; i < n; i++) {
    const env = Math.sin(Math.PI * (i + .5) / n);             // višji v sredini
    const h = 30 + 190 * env * (.55 + .45 * Math.abs(Math.sin(i * 1.7)));
    const x = 6 + i * 13;
    const t = (.35 + (i * 37 % 10) / 20).toFixed(2), d = (-(i * 53 % 17) / 17).toFixed(2);
    s += `<rect class="b" x="${x}" y="${(130 - h / 2).toFixed(1)}" width="7" height="${h.toFixed(1)}" fill="${i % 7 === 3 ? '#ffffff' : '#19E3FF'}" style="--t:${t}s;--d:${d}s"/>`;
  }
  s += '<text x="0" y="252" fill="#5f8a92" font-family="Share Tech Mono,monospace" font-size="13" letter-spacing="2">MIC 01 // −12 dB // LIVE</text>';
  w.innerHTML = s;
})();
