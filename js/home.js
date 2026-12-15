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
