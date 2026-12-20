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
| [x] | E1-meta / E1-title | title + 4 meta: charset, author, keywords, description | views/fragmente/head.ejs : 2 (charset), 4 (author) · views/pagini/index.ejs : 7 (keywords), 8 (description), 10-12 (title) |
| [x] | E1-favicon | folder `resurse/ico` + favicon (realfavicongenerator) + `msapplication-TileColor` | views/fragmente/head.ejs : 6-13 · resurse/ico/ (fisierele generate) |
| [x] | E1-header-main-footer | body impartit in header, main, footer | views/fragmente/header.ejs : 2 (header) · views/pagini/index.ejs : 19 (main), 17 (include header), 333 (include footer) · views/fragmente/footer.ejs : 1 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | views/fragmente/header.ejs : 6-40 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | views/pagini/index.ejs : 22-104 (section), 53-91 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | views/pagini/index.ejs : 24-27 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | views/pagini/index.ejs : 30 (p), 56 (dl), 94 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | views/pagini/index.ejs : 106-139 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | views/pagini/index.ejs : 36-49 · resurse/imagini/ : ceai-mic.jpg (360x480, portret pentru telefon), ceai-mediu.jpg (800x530), ceai-mare.jpg (1200x795), original.jpg (link 4) |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | views/pagini/index.ejs : 59 (i), 99 (q), 145 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | views/pagini/index.ejs : 103 (1), 255 (2), 39 (4), 51 (5) · views/fragmente/footer.ejs : 26-29 (3, stilizat ca buton link-top) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | views/pagini/index.ejs : 257-269 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | views/pagini/index.ejs : 148-198 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | views/pagini/index.ejs : 284-309 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | views/pagini/index.ejs : 116-118 (valoare mare, verde), 124-126 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | views/fragmente/footer.ejs : 2-12 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | views/fragmente/footer.ejs : 22-23 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | views/pagini/index.ejs : 7 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - views/pagini/index.ejs : 213-243
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - views/pagini/index.ejs : 245-251 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - views/pagini/index.ejs : 66-89 (imaginea resurse/imagini/plicuri-harta.jpg, 800x530) · resurse/css/general.css : 209-219 (imaginea ramane 800px, scroll doar in container)
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - views/fragmente/footer.ejs : 14-17
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - views/pagini/index.ejs : 271-277

---

## Etapa 2 - CSS (cerinte custom + generale)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | resurse/css/general.css : 1-43 si 122-128 (variabilele de culoare in body: 3-9) · views/fragmente/head.ejs : 24-25 (link) · documentatie.md : sectiunea 6 + schema-cromatica.png |
| [x] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | resurse/css/general.css : 139-143 (font + tranzitie), 145-156 (grid mare, 4 coloane), 179-186 (zonele 1-8), 166-168 si 188-207 (fara scroll orizontal), 391-413 (mediu, 2 coloane), 415-448 (mic, 1 coloana + animatii oprite) · views/pagini/index.ejs : 22 (zona 1), 141 (zona 2), 107 (zona 3), 201-206 (zona 4), 208-311 (zona 8), 313-329 (zonele views/fragmente/head.ejs 2-7) |
| [x] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | views/pagini/index.ejs : 257-269 (container-iframe, taburi-iframe) · resurse/css/general.css : 221-227 (flexbox row-reverse, taburi in dreapta, jos), 233-238 (flexbox pe coloana), 240-253 (forma taburilor), 255-260 (hover cu tranzitie) |
| [x] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | views/pagini/index.ejs : 149-198 (div container-tabel) · resurse/css/general.css : 263-267 (container: colturi rotunjite + overflow-x), 269-273 (border-collapse), 275-279 (caption jos), 281-287 (celule + tranzitie), 289-296 (coloane alternate cu nth-child), 298-302 (capul tabelului), 304-308 (hover pe rand), 310-314 (hover pe celula), 440-443 (latime minima pe ecran mic: scroll doar in container) |
| [x] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | views/fragmente/footer.ejs : 25-29 (link cu `title` = tooltip, span pentru cerc + span pentru sageata &#8593;) · resurse/css/general.css : 317-326 (position fixed dreapta-jos, opacity 0.5), 329-337 (cerc: border-radius 50%, border dashed, linear-gradient inchis-deschis-inchis), 340-350 (sageata absolut peste cerc, centrata cu text-align + line-height), 352-354 (opac la hover), 356-358 (doar cercul se roteste, tranzitie 0.5s in ambele sensuri) |
| [x] | design-rudimentar | variabile pentru spatiere stanga/dreapta, grid-gap, zone izolate (min 3 efecte), padding egal, media cu latime in % + min/max | resurse/css/general.css : 11-14 (variabile spatiere), 41-42 (spatiere stanga/dreapta), 154-155 (grid-gap), 158-164 (border, colturi rotunjite, box-shadow, padding egal), 170-177 (background diferit header/footer), 188-207 (media in % cu min/max), 394-397 si 418-421 (spatieri mai mici pe mediu/mic) |
| [x] | iconuri-font | font extern Google Fonts + icon Font Awesome static + icon animat | views/fragmente/head.ejs : 15-16 (Google Fonts), views/fragmente/head.ejs 18-19 (Font Awesome), views/fragmente/header.ejs 3-4 (icon static fa-leaf) · views/pagini/index.ejs : 108-109 (icon animat fa-mug-hot fa-bounce, linia 109) · resurse/css/general.css : 130-137 (font-family) |

**Bonusuri etapa 2 (optionale):**
- [x] reset CSS (unitati relative peste tot in afara de html/body, variabile pentru valori dependente) - resurse/css/reset.css : 3-5 (box-sizing), 7-16 (margini, padding, border, font anulate), 18-20 (fara buline), 22-25 (tabel), 27-29 (fara ghilimele), 31-33 (media de tip block) · views/fragmente/head.ejs : 20-21 (reset.css legat inaintea lui general.css) · resurse/css/general.css : 16-35 (variabile dependente: fonturi, borduri, raza, latimi, durata), 45-120 (redefinire: titluri, spatieri, bold/italic, liste, citat, ghilimele romanesti), 161-162, 191-192, 203-204, 216, 230, 248, 250, 252, 265-266, 284, 286, 325, 333, 336 (px si valorile repetate inlocuite cu variabile) · ajustari dupa reset: 198 (PDF cu aspect-ratio 4/3), 241 (taburi 7.5rem, din cauza box-sizing)
- [x] stilizarea formulei MathML (parti diferite cu stil diferit) - views/pagini/index.ejs : 237-241 (rezultatul grupat in `mrow class="rezultat"`) · resurse/css/general.css : 360-364 (formula mai mare), 366-370 (variabile mi: verde, bold), 372-376 (operatori mo: alta culoare, bold), 378-382 (indici mtext: italic, 0.8em), 384-389 (rezultat: fundal evidentiat)

## Etapa 3

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | variante-meniu 🎤 | meniu in SASS, ::before la hover, submeniu scalat, iconuri Font Awesome, hamburger pe mobil | views/fragmente/header.ejs : 6-40 (nav cu ul.meniu), views/fragmente/header.ejs 18/27/30/37 (iconuri fa-house, fa-bag-shopping, fa-images, fa-users), views/fragmente/header.ejs 19-24 (submeniu cu sectiuni din pagina Acasa), views/fragmente/header.ejs 31-34 (submeniu cu pagini: Galerie statica / animata), views/fragmente/header.ejs 8-14 (label hamburger + checkbox), views/fragmente/head.ejs 30-31 (link spre meniu.css) · resurse/scss/meniu.scss : 4-7 si 130-133 (variabile SASS), 10-20 (variabile CSS pentru tema, in body), 23-31 (placeholder %buton-meniu, preluat cu @extend la 53 si 97), 39-112 (imbricare), 60-75 (a. ::before scalat din centru), 79-94 (b. submeniu scalat din coltul stanga-sus), 100-105 (c. hover cu fundal, culoare si text-shadow), 115-127 (ecran mediu: font mai mic, doar iconuri), 135-203 (ecran mic: hamburger), 181-183 (prima optiune doar cu icon-casuta), 185-196 (submeniu cu clip-path in forma de sageata), 200-202 (meniul apare la bifarea checkbox-ului) · resurse/css/meniu.css (generat cu sass) |
| [x] | css-printare 🎤 | banner sus, media ascunsa, page break, watermark, margini stanga/dreapta | views/fragmente/footer.ejs : 20 (bannerul din footer) · views/pagini/index.ejs : 51/67/246/272 (paragrafe cu class="descriere-media") · views/fragmente/head.ejs : 33-34 (link spre printare.css) · resurse/css/printare.css : 3-12 (7. @page :left / :right cu margini 2.5cm / 0.5cm), 16-25 (1. banner absolut sus pe prima pagina, 80%, dotted negru), 27-31 (2. media, descrieri si link-top ascunse), 33-40 (3. grid ca block), 42-46 (4. linkuri ca text normal), 48-68 (5. meniu ascuns, h1 centrat, subliniat, 2.5rem, page break dupa header), 70-72 (page break inainte de footer), 74-88 (6. watermark fix cu numele: 100px x 2cm, border double, opacity 0.65) |

**Bonusuri etapa 3 (optionale):**
- [x] hamburger din 3 span-uri pozitionate absolut (background, width, height) - views/fragmente/header.ejs : 9-13 · resurse/scss/meniu.scss : 137-164
- [x] animatie de aparitie a barelor cu 3 cadre cheie: culoare, transformare (scaleX), opacitate - resurse/scss/meniu.scss : 153-154, 205-222 · resurse/css/general.css : 445 (animatia hamburgerului e exceptata de la oprirea animatiilor pe ecran mic)
- [x] fiecare bara porneste cu 300ms mai tarziu, delay generat cu @for in SASS - resurse/scss/meniu.scss : 157-163

## Etapa 4

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | node-ejs | site pe Node + Express + EJS: npm init, server pe 8080, folder static, fragmente, erori 404/403/400 din JSON, pagina noua, IP, folder temp | package.json (npm init: nume, autor, descriere, cuvinte cheie; express + ejs) · index.js : 2-4 (require), 9 (view engine ejs), 12-14 (obGlobal cu obErori: null), 16-18 (__dirname, __filename, process.cwd()), 20-27 (vect_foldere: folderul temp creat automat, cu path.join), 30-41 (initErori: citeste erori.json, cale absoluta pentru imagini), 43-59 (afisareEroare: argumentele au prioritate fata de JSON, altfel eroare_default), 62 (resurse ca folder static), 64-68 (middleware app.use: IP-ul utilizatorului in res.locals, apoi next()), 70-73 (/favicon.ico cu sendFile), 75-78 (prima pagina pe /, /index, /home), 80-103 (app.get general "/*pagina", ultimul: 82-83 eroare 400 pentru .ejs, 85-86 eroare 403 pentru folder din resurse, 89-101 render cu callback: "Failed to lookup view" -> 404, alta eroare -> pagina generica), 105-107 (server pe portul 8080) · resurse/json/erori.json (cale_baza, eroare_default, info_erori cu 404/403/400) · resurse/imagini/erori/ (404.svg, 403.svg, 400.svg, eroare.svg, desenate pentru proiect) · views/pagini/eroare.ejs : 13 (titlu), 24-27 (imagine, titlu si text din locals) · resurse/css/eroare.css · views/pagini/despre.ejs (pagina noua, accesibila din meniu prin /despre, randata de app.get-ul general) · resurse/css/despre.css · views/pagini/index.ejs : 326-330 (zona 7: IP-ul utilizatorului, din locals.ip) · views/pagini/index.ejs (fostul index.html; caile spre resurse incep cu /resurse/) : 5 (include head), 7-12 (meta si title specifice paginii), 17 (include header), 333 (include footer) · views/fragmente/head.ejs (meta, favicon si CSS-urile comune) · views/fragmente/header.ejs (h1 si meniul) · views/fragmente/footer.ejs (contact, banner, copyright, link-top) |
| [ ] | video-vtt 🎤 | poster, controale, preload, 2 surse, 2 trackuri VTT stilizate | |
| [x] | stilizare-linkuri | vizitate, ⮳ la externe, pata radiala la hover, border la :active | views/fragmente/head.ejs : 27-28 (link spre linkuri.css, inclus in toate paginile) · resurse/css/linkuri.css : 4-9 (variabile CSS pentru culori, din schema cromatica), 11-14 (1. linkuri vizitate cu --culoare-link-vizitat), 16-23 (2. ::before cu ⮳ pe a[href^="http"], font-size 1.5em), 25-28 (3. simbolul isi schimba culoarea la hover), 30-40 (4. gradient radial c1 0% si 40%, transparent 80% si 100%, centrat, background-size 0), 42-45 (pata creste la 100% cu tranzitie), 47-50 (5. border la :active) |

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
