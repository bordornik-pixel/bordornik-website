// Skupna ploskovna grafika: zvezde, iskrice, planeti. Brez prelivov, sence imajo oster rob.
const C = { b:'#6b0f1a', s:'#3b060d', r:'#d0111f', w:'#fff', g:'#e0b12f', i:'#f4ecd8' };
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const stars = (n, w, h, y0 = 0) => Array.from({ length: n }, () => {
  const s = rnd() < .85 ? 1.6 : 3;
  return `<rect x="${(rnd() * w).toFixed(1)}" y="${(y0 + rnd() * h).toFixed(1)}" width="${s}" height="${s}" fill="${rnd() < .12 ? C.r : C.w}" opacity="${rnd() < .5 ? .45 : .9}"/>`;
}).join('');
const spark = (x, y, r, c = C.w) =>
  `<path d="M${x} ${y-r}L${x+r*.16} ${y-r*.16}L${x+r} ${y}L${x+r*.16} ${y+r*.16}L${x} ${y+r}L${x-r*.16} ${y+r*.16}L${x-r} ${y}L${x-r*.16} ${y-r*.16}Z" fill="${c}"/>`;
let uid = 0;
const planet = (x, y, r, base, shade, inner = '') => {
  const id = 'pc' + uid++;
  return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="${shade}"/><circle cx="${x-r*.3}" cy="${y-r*.22}" r="${r}" fill="${base}"/>${inner}</g>`;
};
const half = (cx, cy, rx, ry, front) => `M${cx-rx} ${cy}A${rx} ${ry} 0 0 ${front ? 0 : 1} ${cx+rx} ${cy}`;
