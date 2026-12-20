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
| [x] | E1-doctype-lang | doctype + `lang` pe html | views/pagini/index.ejs : 1-2 |
| [x] | E1-meta / E1-title | title + 4 meta: charset, author, keywords, description | views/pagini/index.ejs : 5-13 |
| [x] | E1-favicon | folder `resurse/ico` + favicon (realfavicongenerator) + `msapplication-TileColor` | views/pagini/index.ejs : 15-22 · resurse/ico/ (fisierele generate) |
| [x] | E1-header-main-footer | body impartit in header, main, footer | views/pagini/index.ejs : 47 (header), 88 (main), 402 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | views/pagini/index.ejs : 51-85 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | views/pagini/index.ejs : 91-173 (section), 122-160 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | views/pagini/index.ejs : 93-96 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | views/pagini/index.ejs : 99 (p), 125 (dl), 163 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | views/pagini/index.ejs : 175-208 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | views/pagini/index.ejs : 105-118 · resurse/imagini/ : ceai-mic.jpg (360x480, portret pentru telefon), ceai-mediu.jpg (800x530), ceai-mare.jpg (1200x795), original.jpg (link 4) |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | views/pagini/index.ejs : 128 (i), 168 (q), 214 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | views/pagini/index.ejs : 172 (1), 324 (2), 427-430 (3, stilizat ca buton link-top), 108 (4), 120 (5) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | views/pagini/index.ejs : 326-338 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | views/pagini/index.ejs : 217-267 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | views/pagini/index.ejs : 353-378 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | views/pagini/index.ejs : 185-187 (valoare mare, verde), 193-195 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | views/pagini/index.ejs : 403-413 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | views/pagini/index.ejs : 423-424 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | views/pagini/index.ejs : 8 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - views/pagini/index.ejs : 282-312
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - views/pagini/index.ejs : 314-320 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - views/pagini/index.ejs : 135-158 (imaginea resurse/imagini/plicuri-harta.jpg, 800x530) · resurse/css/general.css : 209-219 (imaginea ramane 800px, scroll doar in container)
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - views/pagini/index.ejs : 415-418
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - views/pagini/index.ejs : 340-346

---

## Etapa 2 - CSS (cerinte custom + generale)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | resurse/css/general.css : 1-43 si 122-128 (variabilele de culoare in body: 3-9) · views/pagini/index.ejs : 33-34 (link) · documentatie.md : sectiunea 6 + schema-cromatica.png |
| [x] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | resurse/css/general.css : 139-143 (font + tranzitie), 145-156 (grid mare, 4 coloane), 179-186 (zonele 1-8), 166-168 si 188-207 (fara scroll orizontal), 391-413 (mediu, 2 coloane), 415-448 (mic, 1 coloana + animatii oprite) · views/pagini/index.ejs : 91 (zona 1), 210 (zona 2), 176 (zona 3), 270-275 (zona 4), 277-380 (zona 8), 382-398 (zonele 5-7) |
| [x] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | views/pagini/index.ejs : 326-338 (container-iframe, taburi-iframe) · resurse/css/general.css : 221-227 (flexbox row-reverse, taburi in dreapta, jos), 233-238 (flexbox pe coloana), 240-253 (forma taburilor), 255-260 (hover cu tranzitie) |
| [x] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | views/pagini/index.ejs : 218-267 (div container-tabel) · resurse/css/general.css : 263-267 (container: colturi rotunjite + overflow-x), 269-273 (border-collapse), 275-279 (caption jos), 281-287 (celule + tranzitie), 289-296 (coloane alternate cu nth-child), 298-302 (capul tabelului), 304-308 (hover pe rand), 310-314 (hover pe celula), 440-443 (latime minima pe ecran mic: scroll doar in container) |
| [x] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | views/pagini/index.ejs : 426-430 (link cu `title` = tooltip, span pentru cerc + span pentru sageata &#8593;) · resurse/css/general.css : 317-326 (position fixed dreapta-jos, opacity 0.5), 329-337 (cerc: border-radius 50%, border dashed, linear-gradient inchis-deschis-inchis), 340-350 (sageata absolut peste cerc, centrata cu text-align + line-height), 352-354 (opac la hover), 356-358 (doar cercul se roteste, tranzitie 0.5s in ambele sensuri) |
| [x] | design-rudimentar | variabile pentru spatiere stanga/dreapta, grid-gap, zone izolate (min 3 efecte), padding egal, media cu latime in % + min/max | resurse/css/general.css : 11-14 (variabile spatiere), 41-42 (spatiere stanga/dreapta), 154-155 (grid-gap), 158-164 (border, colturi rotunjite, box-shadow, padding egal), 170-177 (background diferit header/footer), 188-207 (media in % cu min/max), 394-397 si 418-421 (spatieri mai mici pe mediu/mic) |
| [x] | iconuri-font | font extern Google Fonts + icon Font Awesome static + icon animat | views/pagini/index.ejs : 24-25 (Google Fonts), 27-28 (Font Awesome), 48-49 (icon static fa-leaf), 177-178 (icon animat fa-mug-hot fa-bounce) · resurse/css/general.css : 130-137 (font-family) |

**Bonusuri etapa 2 (optionale):**
- [x] reset CSS (unitati relative peste tot in afara de html/body, variabile pentru valori dependente) - resurse/css/reset.css : 3-5 (box-sizing), 7-16 (margini, padding, border, font anulate), 18-20 (fara buline), 22-25 (tabel), 27-29 (fara ghilimele), 31-33 (media de tip block) · views/pagini/index.ejs : 29-30 (reset.css legat inaintea lui general.css) · resurse/css/general.css : 16-35 (variabile dependente: fonturi, borduri, raza, latimi, durata), 45-120 (redefinire: titluri, spatieri, bold/italic, liste, citat, ghilimele romanesti), 161-162, 191-192, 203-204, 216, 230, 248, 250, 252, 265-266, 284, 286, 325, 333, 336 (px si valorile repetate inlocuite cu variabile) · ajustari dupa reset: 198 (PDF cu aspect-ratio 4/3), 241 (taburi 7.5rem, din cauza box-sizing)
- [x] stilizarea formulei MathML (parti diferite cu stil diferit) - views/pagini/index.ejs : 306-310 (rezultatul grupat in `mrow class="rezultat"`) · resurse/css/general.css : 360-364 (formula mai mare), 366-370 (variabile mi: verde, bold), 372-376 (operatori mo: alta culoare, bold), 378-382 (indici mtext: italic, 0.8em), 384-389 (rezultat: fundal evidentiat)

## Etapa 3

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | variante-meniu 🎤 | meniu in SASS, ::before la hover, submeniu scalat, iconuri Font Awesome, hamburger pe mobil | views/pagini/index.ejs : 51-85 (nav cu ul.meniu), 63/72/75/82 (iconuri fa-house, fa-bag-shopping, fa-images, fa-users), 64-69 (submeniu cu sectiuni din pagina Acasa), 76-79 (submeniu cu pagini: Galerie statica / animata), 53-59 (label hamburger + checkbox), 36-37 (link spre meniu.css) · resurse/scss/meniu.scss : 4-7 si 130-133 (variabile SASS), 10-20 (variabile CSS pentru tema, in body), 23-31 (placeholder %buton-meniu, preluat cu @extend la 53 si 97), 39-112 (imbricare), 60-75 (a. ::before scalat din centru), 79-94 (b. submeniu scalat din coltul stanga-sus), 100-105 (c. hover cu fundal, culoare si text-shadow), 115-127 (ecran mediu: font mai mic, doar iconuri), 135-203 (ecran mic: hamburger), 181-183 (prima optiune doar cu icon-casuta), 185-196 (submeniu cu clip-path in forma de sageata), 200-202 (meniul apare la bifarea checkbox-ului) · resurse/css/meniu.css (generat cu sass) |
| [x] | css-printare 🎤 | banner sus, media ascunsa, page break, watermark, margini stanga/dreapta | views/pagini/index.ejs : 421 (bannerul din footer), 120/136/315/341 (paragrafe cu class="descriere-media"), 39-40 (link spre printare.css) · resurse/css/printare.css : 3-12 (7. @page :left / :right cu margini 2.5cm / 0.5cm), 16-25 (1. banner absolut sus pe prima pagina, 80%, dotted negru), 27-31 (2. media, descrieri si link-top ascunse), 33-40 (3. grid ca block), 42-46 (4. linkuri ca text normal), 48-68 (5. meniu ascuns, h1 centrat, subliniat, 2.5rem, page break dupa header), 70-72 (page break inainte de footer), 74-88 (6. watermark fix cu numele: 100px x 2cm, border double, opacity 0.65) |

**Bonusuri etapa 3 (optionale):**
- [x] hamburger din 3 span-uri pozitionate absolut (background, width, height) - views/pagini/index.ejs : 54-58 · resurse/scss/meniu.scss : 137-164
- [x] animatie de aparitie a barelor cu 3 cadre cheie: culoare, transformare (scaleX), opacitate - resurse/scss/meniu.scss : 153-154, 205-222 · resurse/css/general.css : 445 (animatia hamburgerului e exceptata de la oprirea animatiilor pe ecran mic)
- [x] fiecare bara porneste cu 300ms mai tarziu, delay generat cu @for in SASS - resurse/scss/meniu.scss : 157-163

## Etapa 4

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | node-ejs | site pe Node + Express + EJS: npm init, server pe 8080, folder static, fragmente, erori 404/403/400 din JSON, pagina noua, IP, folder temp | in lucru · package.json (npm init: nume, autor, descriere, cuvinte cheie; express + ejs) · index.js : 2-4 (require), 9 (view engine ejs), 11-13 (__dirname, __filename, process.cwd()), 15-22 (vect_foldere: folderul temp creat automat), 24-25 (resurse ca folder static), 27-30 (/favicon.ico cu sendFile), 32-35 (prima pagina pe /, /index, /home), 37-39 (server pe portul 8080) · views/pagini/index.ejs (fostul index.html; caile spre resurse incep cu /resurse/) |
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
