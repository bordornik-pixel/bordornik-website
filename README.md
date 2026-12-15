# bordornik.com

Osebna spletna stran Bora Dornika. Čist HTML, CSS in JavaScript, brez ogrodja in brez gradnje.

## Strani

| Pot | Vsebina | Slog |
|---|---|---|
| `/` | Bor Dornik, kratko o meni | cyberpunk |
| `/zgodba/` | zgodba z drevesom na glavo, ki raste med branjem | grški, temen |
| `/vseven/` | VseVen, odvoz kosovnih odpadkov (vir: vseven.si) | cyberpunk |
| `/predavanja/` | teme predavanj | rdeč plakat |
| `/studio/` | Bordo Studio, cenik in primeri | vesolje |
| `/prodaja/` | pospeševanje prodaje, prodajni zastopnik | plakat |
| `/kitara/` | učenje kitare, bonsaj drevo | razsvetljeno drevo |

## Kaj še dopolniti

Iskanje `TODO Bor` v datotekah pokaže vsa mesta za tvoje besedilo.

- `img/bor.jpg`: tvoja slika za domačo stran (pokončna, približno 3 : 4, prikaže se v bordo duotonu).
- Besedilo o sebi in citat (`index.html`), poglavja zgodbe (`zgodba/index.html`), teme predavanj, besedilo za prodajo, način dela in cene ur kitare.

## Lokalni predogled

```
node serve.js
```

Nato odpri http://localhost:8080.

## Objava

Stran gosti GitHub Pages iz veje `main`. Do nastavitve domene je dosegljiva na https://bordornik-pixel.github.io/bordornik-website/.
Ko želiš preklopiti na bordornik.com, pri ponudniku domene nastavi DNS, nato v GitHubu (Settings → Pages → Custom domain) vpiši `bordornik.com`:

- štiri A zapise za `bordornik.com`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME zapis za `www`: `bordornik-pixel.github.io`

Akcija −25 % na strani Bordo Studio se po 31. 12. 2026 samodejno skrije in pokažejo se redne cene.
