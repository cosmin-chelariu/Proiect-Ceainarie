# Checklist proiect - Ceainaria Frunza Verde

Lista ceruta la prezentare: pentru fiecare cerinta, **fisierul si liniile**
unde e implementata. La prezentare: deschide fisierul, Ctrl+G, numarul liniei.

- Liniile se actualizeaza la fiecare pas; inainte de fiecare prezentare le
  reverificam pe toate dupa comentariile `<!-- [ID] -->` din cod.
- O cerinta poate avea cod in mai multe fisiere: `fisier1 : linii · fisier2 : linii`.

🎤 = cerinta care necesita prezentare separata

---

## Etapa 0 - documentatia (Google Docs, 1/2 - 1 pagina)

Scrisa in `documentatie.md` (sectiunile 1-5). Ramane de copiat intr-un Google Doc.

- [x] **E0-tema** - descrierea succinta a temei (documentatie.md, sectiunea 1)
- [x] **E0-categorii** - impartirea informatiilor pe categorii si subcategorii (sectiunea 2)
- [x] **E0-pagini** - paginile site-ului (4-5) si legaturile dintre ele (sectiunea 3)
- [x] **E0-cuvinte-cheie** - cuvinte cheie pentru site + pentru fiecare pagina (sectiunea 4)
- [x] **E0-site-uri-similare** - 4 site-uri similare, 2 pro si 2 contra fiecare, cu linkuri (sectiunea 5)
- [ ] **E0-google-doc** - documentatia copiata in Google Docs si trimisa

---

## Etapa 1 - prima pagina, doar HTML

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | E1-doctype-lang | doctype + `lang` pe html | index.html : 1-2 |
| [x] | E1-meta / E1-title | title + 4 meta: charset, author, keywords, description | index.html : 5-13 |
| [x] | E1-favicon | folder `resurse/ico` + favicon (realfavicongenerator) + `msapplication-TileColor` | index.html : 15-22 · resurse/ico/ (fisierele generate) |
| [x] | E1-header-main-footer | body impartit in header, main, footer | index.html : 41 (header), 82 (main), 396 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | index.html : 45-79 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | index.html : 85-167 (section), 116-154 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | index.html : 87-90 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | index.html : 93 (p), 119 (dl), 157 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | index.html : 169-202 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | index.html : 99-112 · resurse/imagini/ : ceai-mic.jpg (360x480, portret pentru telefon), ceai-mediu.jpg (800x530), ceai-mare.jpg (1200x795), original.jpg (link 4) |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | index.html : 122 (i), 162 (q), 208 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | index.html : 166 (1), 318 (2), 418-421 (3, stilizat ca buton link-top), 102 (4), 114 (5) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | index.html : 320-332 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | index.html : 211-261 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | index.html : 347-372 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | index.html : 179-181 (valoare mare, verde), 187-189 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | index.html : 397-407 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | index.html : 414-415 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | index.html : 8 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - index.html : 276-306
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - index.html : 308-314 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - index.html : 129-152 (imaginea resurse/imagini/plicuri-harta.jpg, 800x530) · resurse/css/general.css : 209-219 (imaginea ramane 800px, scroll doar in container)
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - index.html : 409-412
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - index.html : 334-340

---

## Etapa 2 - CSS (cerinte custom + generale)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | resurse/css/general.css : 1-43 si 122-128 (variabilele de culoare in body: 3-9) · index.html : 33-34 (link) · documentatie.md : sectiunea 6 + schema-cromatica.png |
| [x] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | resurse/css/general.css : 139-143 (font + tranzitie), 145-156 (grid mare, 4 coloane), 179-186 (zonele 1-8), 166-168 si 188-207 (fara scroll orizontal), 391-413 (mediu, 2 coloane), 415-448 (mic, 1 coloana + animatii oprite) · index.html : 85 (zona 1), 204 (zona 2), 170 (zona 3), 264-269 (zona 4), 271-374 (zona 8), 376-392 (zonele 5-7) |
| [x] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | index.html : 320-332 (container-iframe, taburi-iframe) · resurse/css/general.css : 221-227 (flexbox row-reverse, taburi in dreapta, jos), 233-238 (flexbox pe coloana), 240-253 (forma taburilor), 255-260 (hover cu tranzitie) |
| [x] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | index.html : 212-261 (div container-tabel) · resurse/css/general.css : 263-267 (container: colturi rotunjite + overflow-x), 269-273 (border-collapse), 275-279 (caption jos), 281-287 (celule + tranzitie), 289-296 (coloane alternate cu nth-child), 298-302 (capul tabelului), 304-308 (hover pe rand), 310-314 (hover pe celula), 440-443 (latime minima pe ecran mic: scroll doar in container) |
| [x] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | index.html : 417-421 (link cu `title` = tooltip, span pentru cerc + span pentru sageata &#8593;) · resurse/css/general.css : 317-326 (position fixed dreapta-jos, opacity 0.5), 329-337 (cerc: border-radius 50%, border dashed, linear-gradient inchis-deschis-inchis), 340-350 (sageata absolut peste cerc, centrata cu text-align + line-height), 352-354 (opac la hover), 356-358 (doar cercul se roteste, tranzitie 0.5s in ambele sensuri) |
| [x] | design-rudimentar | variabile pentru spatiere stanga/dreapta, grid-gap, zone izolate (min 3 efecte), padding egal, media cu latime in % + min/max | resurse/css/general.css : 11-14 (variabile spatiere), 41-42 (spatiere stanga/dreapta), 154-155 (grid-gap), 158-164 (border, colturi rotunjite, box-shadow, padding egal), 170-177 (background diferit header/footer), 188-207 (media in % cu min/max), 394-397 si 418-421 (spatieri mai mici pe mediu/mic) |
| [x] | iconuri-font | font extern Google Fonts + icon Font Awesome static + icon animat | index.html : 24-25 (Google Fonts), 27-28 (Font Awesome), 42-43 (icon static fa-leaf), 171-172 (icon animat fa-mug-hot fa-bounce) · resurse/css/general.css : 130-137 (font-family) |

**Bonusuri etapa 2 (optionale):**
- [x] reset CSS (unitati relative peste tot in afara de html/body, variabile pentru valori dependente) - resurse/css/reset.css : 3-5 (box-sizing), 7-16 (margini, padding, border, font anulate), 18-20 (fara buline), 22-25 (tabel), 27-29 (fara ghilimele), 31-33 (media de tip block) · index.html : 29-30 (reset.css legat inaintea lui general.css) · resurse/css/general.css : 16-35 (variabile dependente: fonturi, borduri, raza, latimi, durata), 45-120 (redefinire: titluri, spatieri, bold/italic, liste, citat, ghilimele romanesti), 161-162, 191-192, 203-204, 216, 230, 248, 250, 252, 265-266, 284, 286, 325, 333, 336 (px si valorile repetate inlocuite cu variabile) · ajustari dupa reset: 198 (PDF cu aspect-ratio 4/3), 241 (taburi 7.5rem, din cauza box-sizing)
- [x] stilizarea formulei MathML (parti diferite cu stil diferit) - index.html : 300-304 (rezultatul grupat in `mrow class="rezultat"`) · resurse/css/general.css : 360-364 (formula mai mare), 366-370 (variabile mi: verde, bold), 372-376 (operatori mo: alta culoare, bold), 378-382 (indici mtext: italic, 0.8em), 384-389 (rezultat: fundal evidentiat)

## Etapa 3

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | variante-meniu 🎤 | meniu in SASS, ::before la hover, submeniu scalat, iconuri Font Awesome, hamburger pe mobil | in lucru · index.html : 45-79 (nav cu ul.meniu), 57/66/69/76 (iconuri fa-house, fa-bag-shopping, fa-images, fa-users), 58-63 (submeniu cu sectiuni din pagina Acasa), 70-73 (submeniu cu pagini: Galerie statica / animata), 48-53 (label hamburger + checkbox) |
| [ ] | css-printare 🎤 | banner sus, media ascunsa, page break, watermark, margini stanga/dreapta | |

## Etapa 4

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | video-vtt 🎤 | poster, controale, preload, 2 surse, 2 trackuri VTT stilizate | |
| [ ] | stilizare-linkuri | vizitate, ⮳ la externe, pata radiala la hover, border la :active | |

## Etapa 5

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | efect-css-stilizare-hr | hr cu steluta in mijloc | |
| [ ] | efect-css-duotone | duotone cu before/after + mix-blend-mode | |
| [ ] | efect-css-reflexie-text | reflexie blurata care se alungeste la hover | |
| [ ] | galerie-statica 🎤 | JSON, filtrare dupa ora, sharp, grid, counter A/B/C, rotire 360°, imagine CC-BY | |
| [ ] | galerie-animata | 2/4/8/16 imagini, clip-path, SASS compilat din Node | |

## Etapa 6

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | format-entitati | produse din PostgreSQL, pagina produs, meniu din enum, filtre, sortare, calcul, resetare, validare | |

## Etapa 7

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | bootstrap_js_ | acordeon Bootstrap cu starea salvata | |
| [ ] | animatie-banner 🎤 | banner animat + cookie-uri (deleteCookie, deleteAllCookies) | |

## Etapa 8

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | sistem_utilizatori | inregistrare, mail de confirmare, login, profil, admin, utilizatori online, stergere cont | |

---

## Bibliografie

Lista completa e in `documentatie.md`, sectiunea 8 (de trecut si in site).
