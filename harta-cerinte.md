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
| [x] | E1-header-main-footer | body impartit in header, main, footer | views/fragmente/header.ejs : 2 (header) · views/pagini/index.ejs : 19 (main), 17 (include header), 387 (include footer) · views/fragmente/footer.ejs : 1 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | views/fragmente/header.ejs : 38-99 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | views/pagini/index.ejs : 22-116 (section), 65-103 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | views/pagini/index.ejs : 24-27 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | views/pagini/index.ejs : 30 (p), 68 (dl), 106 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | views/pagini/index.ejs : 118-151 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | views/pagini/index.ejs : 36-49 · resurse/imagini/ : ceai-mic.jpg (360x480, portret pentru telefon), ceai-mediu.jpg (800x530), ceai-mare.jpg (1200x795), original.jpg (link 4) |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | views/pagini/index.ejs : 71 (i), 111 (q), 157 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | views/pagini/index.ejs : 115 (1), 277 (2), 39 (4), 51 (5) · views/fragmente/footer.ejs : 29-32 (3, stilizat ca buton link-top) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | views/pagini/index.ejs : 279-291 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | views/pagini/index.ejs : 160-210 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | views/pagini/index.ejs : 306-331 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | views/pagini/index.ejs : 128-130 (valoare mare, verde), 136-138 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | views/fragmente/footer.ejs : 2-12 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | views/fragmente/footer.ejs : 25-26 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | views/pagini/index.ejs : 7 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - views/pagini/index.ejs : 235-265
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - views/pagini/index.ejs : 267-273 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - views/pagini/index.ejs : 78-101 (imaginea resurse/imagini/plicuri-harta.jpg, 800x530) · resurse/css/general.css : 237-247 (imaginea ramane 800px, scroll doar in container)
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - views/fragmente/footer.ejs : 14-17
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - views/pagini/index.ejs : 293-299

---

## Etapa 2 - CSS (cerinte custom + generale)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | resurse/css/general.css : 1-43 si 135-141 (variabilele de culoare in body: 3-9) · views/fragmente/head.ejs : 41-42 (link) · documentatie.md : sectiunea 6 + schema-cromatica.png |
| [x] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | resurse/css/general.css : 152-156 (font + tranzitie), 158-169 (grid mare, 4 coloane), 192-199 (zonele 1-8), 179-181 si 201-220 (fara scroll orizontal), 419-441 (mediu, 2 coloane), 443-476 (mic, 1 coloana + animatii oprite) · views/pagini/index.ejs : 22 (zona 1), 153 (zona 2), 119 (zona 3), 213-228 (zona 4), 230-333 (zona 8), 335-370 (zonele 5-7) |
| [x] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | views/pagini/index.ejs : 279-291 (container-iframe, taburi-iframe) · resurse/css/general.css : 249-255 (flexbox row-reverse, taburi in dreapta, jos), 261-266 (flexbox pe coloana), 268-281 (forma taburilor), 283-288 (hover cu tranzitie) |
| [x] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | views/pagini/index.ejs : 161-210 (div container-tabel) · resurse/css/general.css : 291-295 (container: colturi rotunjite + overflow-x), 297-301 (border-collapse), 303-307 (caption jos), 309-315 (celule + tranzitie), 317-324 (coloane alternate cu nth-child), 326-330 (capul tabelului), 332-336 (hover pe rand), 338-342 (hover pe celula), 468-471 (latime minima pe ecran mic: scroll doar in container) |
| [x] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | views/fragmente/footer.ejs : 28-32 (link cu `title` = tooltip, span pentru cerc + span pentru sageata &#8593;) · resurse/css/general.css : 345-354 (position fixed dreapta-jos, opacity 0.5), 357-365 (cerc: border-radius 50%, border dashed, linear-gradient inchis-deschis-inchis), 368-378 (sageata absolut peste cerc, centrata cu text-align + line-height), 380-382 (opac la hover), 384-386 (doar cercul se roteste, tranzitie 0.5s in ambele sensuri) |
| [x] | design-rudimentar | variabile pentru spatiere stanga/dreapta, grid-gap, zone izolate (min 3 efecte), padding egal, media cu latime in % + min/max | resurse/css/general.css : 11-14 (variabile spatiere), 41-42 (spatiere stanga/dreapta), 167-168 (grid-gap), 171-177 (border, colturi rotunjite, box-shadow, padding egal), 183-190 (background diferit header/footer), 201-220 (media in % cu min/max), 422-425 si 446-449 (spatieri mai mici pe mediu/mic) |
| [x] | iconuri-font | font extern Google Fonts + icon Font Awesome static + icon animat | views/fragmente/head.ejs : 15-16 (Google Fonts), views/fragmente/head.ejs 18-19 (Font Awesome), views/fragmente/header.ejs 3-4 (icon static fa-leaf) · views/pagini/index.ejs : 120-121 (icon animat fa-mug-hot fa-bounce, linia 121) · resurse/css/general.css : 143-150 (font-family) |

**Bonusuri etapa 2 (optionale):**
- [x] reset CSS (unitati relative peste tot in afara de html/body, variabile pentru valori dependente) - resurse/css/reset.css : 3-5 (box-sizing), 7-16 (margini, padding, border, font anulate), 18-20 (fara buline), 22-25 (tabel), 27-29 (fara ghilimele), 31-33 (media de tip block) · views/fragmente/head.ejs : 38-42 (reset.css legat inaintea lui general.css) · resurse/css/general.css : 16-35 (variabile dependente: fonturi, borduri, raza, latimi, durata), 45-120 (redefinire: titluri, spatieri, bold/italic, liste, citat, ghilimele romanesti), 174-175, 204-205, 216-217, 244, 258, 276, 278, 280, 293-294, 312, 314, 353, 361, 364 (px si valorile repetate inlocuite cu variabile) · ajustari dupa reset: 211 (PDF cu aspect-ratio 4/3), 269 (taburi 7.5rem, din cauza box-sizing)
- [x] stilizarea formulei MathML (parti diferite cu stil diferit) - views/pagini/index.ejs : 259-263 (rezultatul grupat in `mrow class="rezultat"`) · resurse/css/general.css : 388-392 (formula mai mare), 394-398 (variabile mi: verde, bold), 400-404 (operatori mo: alta culoare, bold), 406-410 (indici mtext: italic, 0.8em), 412-417 (rezultat: fundal evidentiat)

## Etapa 3

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | variante-meniu 🎤 | meniu in SASS, ::before la hover, submeniu scalat, iconuri Font Awesome, hamburger pe mobil | views/fragmente/header.ejs : 38-99 (nav cu ul.meniu), views/fragmente/header.ejs 28/37/47/54 (iconuri fa-house, fa-bag-shopping, fa-images, fa-users), views/fragmente/header.ejs 29-34 (submeniu cu sectiuni din pagina Acasa), views/fragmente/header.ejs 48-51 (submeniu cu pagini: Galerie statica / animata), views/fragmente/header.ejs 18-24 (label hamburger + checkbox), views/fragmente/head.ejs 54-55 (link spre meniu.css) · resurse/scss/meniu.scss : 4-7 si 130-133 (variabile SASS), 10-20 (variabile CSS pentru tema, in body), 23-31 (placeholder %buton-meniu, preluat cu @extend la 53 si 97), 39-113 (imbricare), 61-76 (a. ::before scalat din centru), 80-95 (b. submeniu scalat din coltul stanga-sus), 101-106 (c. hover cu fundal, culoare si text-shadow), 116-128 (ecran mediu: font mai mic, doar iconuri), 136-204 (ecran mic: hamburger), 182-184 (prima optiune doar cu icon-casuta), 186-197 (submeniu cu clip-path in forma de sageata), 201-203 (meniul apare la bifarea checkbox-ului) · resurse/css/meniu.css (generat cu sass) |
| [x] | css-printare 🎤 | banner sus, media ascunsa, page break, watermark, margini stanga/dreapta | views/fragmente/footer.ejs : 20 (bannerul din footer) · views/pagini/index.ejs : 51/79/268/294 (paragrafe cu class="descriere-media") · views/fragmente/head.ejs : 65-66 (link spre printare.css) · resurse/css/printare.css : 3-12 (7. @page :left / :right cu margini 2.5cm / 0.5cm), 16-25 (1. banner absolut sus pe prima pagina, 80%, dotted negru), 27-31 (2. media, descrieri si link-top ascunse), 33-40 (3. grid ca block), 42-46 (4. linkuri ca text normal), 48-68 (5. meniu ascuns, h1 centrat, subliniat, 2.5rem, page break dupa header), 70-72 (page break inainte de footer), 74-88 (6. watermark fix cu numele: 100px x 2cm, border double, opacity 0.65) |

**Bonusuri etapa 3 (optionale):**
- [x] hamburger din 3 span-uri pozitionate absolut (background, width, height) - views/fragmente/header.ejs : 40-45 · resurse/scss/meniu.scss : 138-165
- [x] animatie de aparitie a barelor cu 3 cadre cheie: culoare, transformare (scaleX), opacitate - resurse/scss/meniu.scss : 154-155, 205-222 · resurse/css/general.css : 473 (animatia hamburgerului e exceptata de la oprirea animatiilor pe ecran mic)
- [x] fiecare bara porneste cu 300ms mai tarziu, delay generat cu @for in SASS - resurse/scss/meniu.scss : 158-164

## Etapa 4

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | node-ejs | site pe Node + Express + EJS: npm init, server pe 8080, folder static, fragmente, erori 404/403/400 din JSON, pagina noua, IP, folder temp | package.json (npm init: nume, autor, descriere, cuvinte cheie; express + ejs) · index.js : 2-4 (require), 19 (view engine ejs), 22-28 (obGlobal cu obErori: null), 30-32 (__dirname, __filename, process.cwd()), 34-41 (vect_foldere: folderul temp creat automat, cu path.join), 102-113 (initErori: citeste erori.json, cale absoluta pentru imagini), 215-231 (afisareEroare: argumentele au prioritate fata de JSON, altfel eroare_default), 234 (resurse ca folder static), 259-262 (middleware app.use: IP-ul utilizatorului in res.locals, apoi next()), 426-428 (/favicon.ico cu sendFile), 431-437 (prima pagina pe /, /index, /home), 534-556 (app.get general "/*pagina", ultimul: 535-537 eroare 400 pentru .ejs, 538-540 eroare 403 pentru folder din resurse, 541-554 render cu callback: "Failed to lookup view" -> 404, alta eroare -> pagina generica), 558-560 (server pe portul 8080) · resurse/json/erori.json (cale_baza, eroare_default, info_erori cu 404/403/400) · resurse/imagini/erori/ (404.svg, 403.svg, 400.svg, eroare.svg, desenate pentru proiect) · views/pagini/eroare.ejs : 13 (titlu), 24-27 (imagine, titlu si text din locals) · resurse/css/eroare.css · views/pagini/despre.ejs (pagina noua, accesibila din meniu prin /despre, randata de app.get-ul general) · resurse/css/despre.css · views/pagini/index.ejs : 367-381 (zona 7: IP-ul utilizatorului, din locals.ip) · views/pagini/index.ejs (fostul index.html; caile spre resurse incep cu /resurse/) : 5 (include head), 7-12 (meta si title specifice paginii), 17 (include header), 360 (include footer) · views/fragmente/head.ejs (meta, favicon si CSS-urile comune) · views/fragmente/header.ejs (h1 si meniul) · views/fragmente/footer.ejs (contact, banner, copyright, link-top) |
| [x] | video-vtt 🎤 | poster, controale, preload, 2 surse, 2 trackuri VTT stilizate | views/pagini/index.ejs : 53-63 (video: 55 poster + controls + preload="metadata", 57-58 doua surse webm si mp4, 59-60 doua track-uri: romana default si engleza, cu srclang si label) · resurse/video/ : ceai.mp4 si ceai.webm (acelasi clip, 2 formate), poster-ceai.jpg, ceai-ro.vtt si ceai-en.vtt (cate 4 mesaje; line:0 position:50% align:center = sus, centrat; cuvant italic la mesajul 2) · resurse/css/general.css : 222-229 (latime 100%, min 12rem, max 31rem), 231-235 (::cue: fundal alb, text inchis din schema) |
| [x] | stilizare-linkuri | vizitate, ⮳ la externe, pata radiala la hover, border la :active | views/fragmente/head.ejs : 44-45 (link spre linkuri.css, inclus in toate paginile) · resurse/css/linkuri.css : 4-9 (variabile CSS pentru culori, din schema cromatica), 11-14 (1. linkuri vizitate cu --culoare-link-vizitat), 16-23 (2. ::before cu ⮳ pe a[href^="http"], font-size 1.5em), 25-28 (3. simbolul isi schimba culoarea la hover), 30-40 (4. gradient radial c1 0% si 40%, transparent 80% si 100%, centrat, background-size 0), 42-45 (pata creste la 100% cu tranzitie), 47-50 (5. border la :active) |

## Etapa 5

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | github | repository local + GitHub, .gitignore cu node_modules si temp | .gitignore · github.com/cosmin-chelariu/Proiect-Ceainarie |
| [x] | compilare-scss (0.5 + bonus 2) | compileazaScss, backup cu data in nume, compilare la pornire, fs.watch | package.json (pachetul sass) · index.js : 5 (require sass), 22-28 (obGlobal: folderScss, folderCss, folderBackup, cu __dirname), 35 (backup in vect_foldere), 44-82 (compileazaScss: 45-48 css cu numele scss-ului daca lipseste, 49-54 cai relative fata de folderScss / folderCss, 56-69 backup in backup/resurse/css, cu foldere create recursiv, nume cu Date.now() = bonus 2, mesaj de eroare la copiere, 71-81 compilare cu sass.compile), 84-90 (compilarea initiala a tuturor scss-urilor), 92-100 (fs.watch: recompilare la modificare/creare) · .gitignore (backup) |
| [x] | bootstrap (0.5) | Bootstrap customizat cu schema cromatica (custom.scss), compilat automat, corectare, elemente Bootstrap | package.json (bootstrap; sass 1.x, compatibil cu Bootstrap 5) · resurse/scss/custom.scss : 3-8 (culorile schemei ca variabile SASS), 10 (@use bootstrap with), 11-16 (background pentru teme: primary, secondary, light, dark, warning), 18-20 (culori de font), 22-24 (ecrane: md 700px, lg 1000px), 26-29 (raze de border), 31-37 (headinguri), 39-41 (font implicit), 43-46 (alte variabile) · resurse/css/custom.css (generat automat de compileazaScss la pornirea serverului) · views/fragmente/head.ejs : 35-36 (Bootstrap legat primul, inaintea lui reset.css) · resurse/css/general.css : 122-134 (corectare Bootstrap: caption, sub) · resurse/css/linkuri.css (butoanele .btn excluse de la pata si chenar) · views/pagini/index.ejs : 213-228 (zona 4: alert, badge, btn cu temele primary / secondary / warning) · views/pagini/despre.ejs : 48-73 (carduri in row-cols-1 / row-cols-md-2 / row-cols-lg-4: 1, 2 sau 4 pe rand dupa breakpoint-urile customizate) |
| [x] | efect-css-stilizare-hr (0.1) | hr cu steluta in mijloc | views/pagini/index.ejs : 221-222 (hr intre doua anunturi) · views/fragmente/head.ejs : 47-48 (link spre efecte.css) · resurse/css/efecte.css : 4-17 (hr: colturi rotunjite, overflow visible, gradient cu transparent intre 40% si 60% pentru spatiul liber), 19-28 (::after cu steluta ✦ centrata) |
| [x] | bonus ::selection (0.025) | textul selectat: fundal si culoare din schema | resurse/css/efecte.css : 62-65 |
| [x] | bonus column-count (0.025) | text pe 2 coloane cu column-rule, o coloana pe ecran mediu si mic | views/pagini/despre.ejs : 29-40 (istoricul in div.text-coloane) · resurse/css/efecte.css : 68-72 (2 coloane, column-rule), 74-78 (o coloana sub 1000px) |
| [x] | efect-css-duotone (0.05, bonus: efectele alese aveau deja 0.25) | duotone cu before/after + mix-blend-mode | views/pagini/despre.ejs : 41-43 (div.duotone cu imaginea ca background, role="img" si aria-label) · resurse/css/efecte.css : 81-96 (imaginea ca background-image; background-blend-mode: luminosity si tranzitia culorii de fundal), 98-100 (la hover, fundal gri: imaginea devine alb-negru), 102-108 (::before si ::after peste imagine, tranzitie pe transform), 111-115 (c1 = --culoare-text, mix-blend-mode: lighten, ascuns in stanga cu translateX(-100%)), 118-122 (c2 = --culoare-highlight, mix-blend-mode: darken, ascuns in dreapta cu translateX(100%)), 125-128 (la hover, ambele vin la translateX(0); la iesirea cursorului se retrag) |
| [x] | efect-css-reflexie-text (0.15) | reflexie blurata care se alungeste la hover | views/pagini/despre.ejs : 25-26 (h2 cu class="reflexie" si data-text) · resurse/css/efecte.css : 31-35 (titlul, cu loc pentru reflexie), 37-54 (::after cu attr(data-text), intors cu scaleY(-1) fata de marginea de jos, blur, estompat cu mask-image), 57-59 (la hover se alungeste: scaleY(-1.6), cu tranzitie) |
| [x] | galerie-statica 🎤 | JSON, filtrare dupa ora, sharp, grid, counter A/B/C, rotire 360°, imagine CC-BY | resurse/json/galerie.json (cale_galerie + 32 de imagini (11 dimineata, 11 zi, 10 noapte; 32 ca sa existe 16 imagini cu indice par pentru galeria animata): cale_relativa, nume, descriere, timp, alt (lipseste la 4, ca sa se vada numele folosit in loc), autor, licenta, sursa; 15 imagini CC BY) · resurse/imagini/galerie/ (originalele: dimineata-1..11, zi-1..11, noapte-1..10; mare/, mediu/, mic/ sunt generate de sharp si ignorate in .gitignore) · package.json (sharp) · index.js : 6 (require sharp), 24 (obImagini in obGlobal), 116-121 (initImagini: citeste galerie.json), 124-130 (dimensiunile: mare 450x300, mediu 360x240, mic 300x200), 133-147 (caleImagineGalerie: sharp decupeaza cu fit cover si salveaza webp, doar daca fisierul nu exista deja), 150-179 (imaginiGalerie: 151-162 momentul zilei dupa ora, dimineata 5-12 / zi 12-20 / noapte 20-5, 165-167 filtrare dupa timp, 168 trunchiere la multiplu de 3, 171-177 variantele mare / mediu / mic), 431-437 (galeria pe prima pagina), 440-443 (pagina /galerie-statica) · views/fragmente/galerie-statica.ejs : 2-24 (fragmentul comun), 9-14 (picture cu 2 source pentru mediu si mic), 12-13 (alt din JSON sau numele, title = descrierea), 15-20 (figcaption cu nume si descriere), 17-19 (autor, licenta si link pentru imaginile CC BY) · views/pagini/index.ejs : 383 (include fragment) · views/pagini/galerie-statica.ejs : 20-22 (pagina dedicata, acelasi fragment) · views/fragmente/head.ejs : 50-51 (link spre galerie-statica.css) · resurse/css/galerie-statica.css : 4-6 (toata latimea gridului din main), 9-11 (fara scroll orizontal de la imaginea marita), 20-25 (ecran mare: grid N x 3, gap, counter-reset), 29 (counter-increment), 38 (transition 0.6s), 42-46 (hover: rotate(360deg) scale(1.5), border-radius), 49-53 (index A, B, C cu counter(imagini, upper-alpha)), 60-82 (ecran mediu: 4 coloane, 2 imagini + 1 centrata, cum e in desenul din cerinta), 85-98 (ecran mic: o coloana) |
| [x] | galerie-animata (bonus) | 2/4/8/16 imagini, clip-path, SASS compilat din Node | index.js : 128 (dimensiunea animata, 600x400), 182-213 (galerieAnimata: 183-184 numar aleator 2, 4, 8 sau 16, la fiecare cerere, 187-189 primele imagini cu indice par din galerie.json, deci distincte, 192-196 imaginile generate cu sharp, 199-206 SASS-ul compilat din node cu sass.compileString, cu "$nr-imagini: N;" pus in fata, si salvat in resurse/css/galerie-animata/), 446-449 (pagina /galerie-animata) · resurse/scss/_galerie-animata.scss : 2 (sass:math), 5 ($nr-imagini !default), 7-12 (variabile: dimensiuni, durate, procentul unei imagini), 15-17 (clip-path: imaginea intreaga si imaginea decupata, cu aceleasi 8 puncte), 25-26 (border-image cu rama-galerie.svg), 28-37 (figure suprapuse, animatia), 58-64 (@for: z-index si animation-delay pentru fiecare imagine), 66-68 (pauza la hover), 75-84 (ascunsa pe ecran mediu si mic), 86-121 (@keyframes: 0-70% din tura imaginea intreaga, apoi decupare din centru spre sus si jos, apoi coboara sub celelalte; @if pentru cazul cu 2 imagini) · resurse/imagini/rama-galerie.svg (rama desenata pentru proiect, 90x90, impartita in 3x3 patrate de 30px) · views/pagini/galerie-animata.ejs : 8 (linkul spre CSS-ul generat), 29-35 (imaginile), 38 (mesaj pe ecran mediu si mic) · .gitignore (fisierele generate: resurse/imagini/galerie/animata/, resurse/css/galerie-animata/) |

## Etapa 6

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | corectare-meniu (0.05) | linkurile din meniu merg din orice pagina | views/fragmente/header.ejs : 52-55 (/#sectiune), 69 (/galerie-statica) |
| [x] | format-entitati (1.2) | produse din PostgreSQL, pagina produs, meniu din enum, filtre, sortare, calcul, resetare, validare | bd/1-creare-baza-si-utilizator.sql : 6 (baza de date), 9 (utilizatorul programului), 10 (drepturi pe baza) · bd/2-tabel-produse.sql : 8 (enumeratia categoriilor), 11 (enumeratia formelor), 13-28 (tabelul, cu literele a-l din cerinta), 30-49 (19 produse), 52-53 (drepturi pe tabel) · package.json (pg) · index.js : 9 si 237-238 (conexiunea, prin clasa AccesBD), module_proprii/accesbd.js : 69-86 (datele de conectare), 383-390 (categoriile din enum_range), 395-417 (numele categoriei, data in romana, disponibile in ejs), 419-423 (categoriile in res.locals, pentru meniu), 451-506 (/produse: 456-459 categorie inexistenta = 404, 460-463 filtrare pe server cu parametrul $1, 469-472 imagini la aceeasi dimensiune, 475-479 valorile pentru inputuri), 508-527 (/produs/:id, 554 daca nu exista) · views/fragmente/header.ejs : 58-67 (meniul Produse, generat din enumeratie) · views/pagini/produse.ejs : 28-153 (filtrele: 32 text, 39 range, 52 datalist, 64 radio, 77 checkbox, 88 select simplu, 99 textarea, 108 select multiplu, 125-152 butoanele), 159-186 (lista de articole, generata cu for) · views/pagini/produs.ejs : 25-82 (pagina unui produs, cu toate detaliile) · resurse/js/produse.js : 32-76 (validarea), 78-143 (filtrarea, cele 8 conditii), 202-206 (butonul de filtrare), 221-248 (sortarea dupa forma, apoi pret), 250-279 (pretul mediu, div creat cu createElement, sters dupa 2 secunde), 281-318 (resetarea cu confirm si ordinea initiala) · resurse/css/produse.css : 14-19 (grid), 33-38 (cele doua coloane), 56-62 (numele caracteristicii), 71-85 (divul fix cu rezultatul), 103-116 (pagina unui produs) |
| [x] | stilizare-inputuri (0.3) | inputuri si butoane Bootstrap, customizate din SASS | resurse/scss/custom.scss : 48-58 (grosimea si raza borderului), 60-65 (range: bulina de 1.5rem si culorile) · views/fragmente/head.ejs : 21-22 (Bootstrap Icons) · views/pagini/produse.ejs : 30-117 (grid Bootstrap cu row si col), 64-75 (radio ca butoane toggle, btn-check + btn-outline-primary), 99-106 (textarea cu floating label), 125-152 (butoane cu iconuri; pe ecran mic doar iconul: d-none d-md-inline) · resurse/js/produse.js : 34-43 (is-invalid), 73-76 (se corecteaza singur cand valoarea devine valida) |
| [x] | tema (0.2) | light / dark cu variabile CSS si localStorage, switch Bootstrap cu soare / luna | views/fragmente/header.ejs : 27-35 (switch-ul) · views/fragmente/head.ejs : 29-30 (tema.js, inainte de CSS), 53-54 (tema.css) · resurse/js/tema.js : 9-13 (aplica tema salvata), 15-46 (schimbarea si salvarea temei) · resurse/css/tema.css : 1-13 (culorile temei intunecate), 15-33 (switch-ul, soare / luna), 35-39 (contrastul butoanelor), 41-46 (ascuns la printare) |
| [x] | bonus 1 (0.1 pe tip de input, 5 din 8 facute) | atributele si optiunile inputurilor, generate din baza de date | index.js : 474-479 (interogarile), 492-499 (trimise in pagina) · views/pagini/produse.ejs : 42-48 (min si max la range), 55-59 (datalist), 79-84 (checkbox), 93-95 (ani), 112-114 (ingrediente). Nefacute: text, radio, textarea |
| [x] | bonus 3 (0.05) | mesaj cand nu ramane niciun produs | views/pagini/produse.ejs : 157 · resurse/js/produse.js : 199 |
| [x] | bonus 4 (0.4) | filtrare imediata, la schimbarea oricarui filtru | resurse/js/produse.js : 208-219 |
| [x] | bonus 7 (0.15) | cautare fara diacritice ("musetel" gaseste "Mușețel") | resurse/js/produse.js : 21-25 |
| [x] | bonus 14 (0.3) | cel mai ieftin produs din fiecare categorie | index.js : 481-486 · views/pagini/produse.ejs : 165-168 |
| [x] | bonus 15 (0.05) | numarul de produse afisate | views/pagini/produse.ejs : 156 · resurse/js/produse.js : 193-200 |

## Etapa 7

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | bootstrap_js_ (0.3) | acordeon Bootstrap cu starea salvata | index.js : 235-236 (scriptul Bootstrap, servit din node_modules) · views/pagini/produs.ejs : 16-18 (scripturile), 35-61 (acordeonul: descriere, ingrediente, mod de preparare; initial inchise) · resurse/js/acordeon.js : 4-15 (citirea din localStorage), 17-24 (redeschiderea la incarcare), 26-35 (salvarea la deschidere si inchidere) · resurse/css/produse.css : 87-101 (culorile temei) |
| [x] | animatie-banner (0.3) 🎤 | banner animat + cookie-uri (deleteCookie, deleteAllCookies) | views/fragmente/footer.ejs : 19-20 (bannerul, in forma ceruta) · resurse/css/banner.css : 4-31 (patrat de 25vw, fix in stanga jos, animatie de 5s cu forwards), 33-39 (culorile), 58-61 (ascuns dupa acceptare), 64-78 (@keyframes: scale 0 la 1, opacity 0 la 0.75, culoarea de fundal), 80-98 (static pe ecran mediu si mic), 100-105 (la printare fara intrebarea despre cookie-uri) · resurse/js/cookies.js : 4 (durata: o saptamana; **la prezentare se pune 6000**), 12-16 (setCookie), 23-31 (getCookie), 37-39 (deleteCookie), 42-48 (deleteAllCookies), 50-53 (bannerul acceptat nu mai apare), 56-59 (butonul Ok), 61-66 (al doilea cookie: ultimul produs vazut), 68-83 (afisarea lui) · views/pagini/index.ejs : 379-380 (locul unde apare, pe prima pagina) · views/fragmente/head.ejs : 32-33 (cookies.js), 59-60 (banner.css) |
| [x] | clasa AccesBD (0.5) 🎤 | Singleton, select, selectAsync, update, insert, delete | module_proprii/accesbd.js : 27 (instanta), 38-45 (constructorul arunca eroare), 51-60 (getInstanta), 62-79 (initLocal), 85-90 (getter client), 178 (select), 188 (selectAsync), 198 (update), 220 (insert), 241 (delete) · index.js : 264-265 (folosita de site) |
| [x] | drepturi (0.05) 🎤 | minim 7 drepturi, ca Symbol | module_proprii/drepturi.js : 8-30 (9 drepturi) |
| [x] | clasa Rol (0.25) 🎤 | RolAdmin, RolModerator, RolClient, RolFactory | module_proprii/roluri.js : 5-30 (Rol: cod, drepturi, areDreptul), 33-44 (RolAdmin), 47-63 (RolModerator), 66-80 (RolClient), 83-97 (RolFactory.creeazaRol) |
| [x] | clasa Utilizator (0.6) 🎤 | proprietati, verificari, lucrul cu tabelul, drepturi, mail | bd/3-tabel-utilizatori.sql (tabelul) · module_proprii/utilizator.js : 22 (constructorul), 58-125 (verificarile), 134-164 (parola criptata cu salt), 188 (salvareUtilizator), 212 (modifica), 249 (sterge), 275 (getUtilizDupaUsername), 290 (getUtilizDupaUsernameAsync), 341 (cauta), 356 (cautaAsync), 368 (areDreptul), 382 (trimiteMail) |
| [x] | JSDoc (0.2) | explicatii pentru clase si functii | module_proprii/ (toate cele 4 fisiere) |
| [x] | bonus OR intre conditii (0.3) | vector de vectori: AND in interior, OR intre ei | module_proprii/accesbd.js : 123-141 |
| [x] | bonus filtre persistente (0.4) | checkbox "Salveaza filtrarea", localStorage | views/pagini/produse.ejs : 119-123 · resurse/js/produse.js : 139-142 (salvare la fiecare filtrare), 145-160 (salveazaFiltre), 162-191 (restaureazaFiltre), 304-306 (stergere la resetare) |

## Etapa 8

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | sistem_utilizatori: tabele 🎤 | utilizatori, accesari | bd/3-tabel-utilizatori.sql · bd/4-tabel-accesari.sql : 4-14 |
| [x] | inregistrare 🎤 | formular, verificari in browser si pe server, parola criptata, poza salvata in poze_uploadate/[id]/poza.png | views/conturi/inregistrare.ejs · resurse/js/formular-cont.js : 3-52 · rute/utilizatori.js : 17-46 (datele comune cu profilul), 103-176 (rutele) · module_proprii/formulare.js : 16-30 (citirea formularului), 48-68 (poza) |
| [x] | mail de confirmare 🎤 | link cu token (secunde + 40-50 caractere aleatoare); fara confirmare nu merge loginul | module_proprii/formulare.js : 97-112 (tokenul) · rute/utilizatori.js : 180-196 (confirmarea) · module_proprii/utilizator.js : trimiteMail |
| [x] | login / logout 🎤 | formular in header pe toate paginile; dupa login apar poza si butonul logout | views/fragmente/header.ejs : 7-25 · rute/utilizatori.js : 200-260 · index.js : 267-315 (sesiunea si utilizatorul logat) · resurse/css/header.css |
| [x] | profil 🎤 | formular completat, username readonly, parola ceruta la orice modificare, poza suprascrisa, mail cu noile date | views/conturi/profil.ejs · rute/utilizatori.js : 360-435 |
| [x] | tema utilizatorului | la login se aplica tema din profil | views/fragmente/head.ejs : 24-27 · resurse/js/tema.js : 3-7 |
| [x] | stergere cont | cu parola; mail de la revedere | views/conturi/stergere-cont.ejs · rute/utilizatori.js : 451-484 |
| [x] | admin: Utilizatori 🎤 | tabel Bootstrap, resetarea parolei cu mail; dreptul il are doar adminul | views/conturi/utilizatori.ejs · rute/administrare.js : 93-101 (verificarea dreptului), 111-161 (rutele) · module_proprii/drepturi.js : 28-29 · views/fragmente/header.ejs : 78-99 (meniul) |
| [x] | admin: administrare produse 🎤 | adaugare, modificare, stergere | views/conturi/administrare.ejs · views/conturi/formular-produs.ejs · rute/administrare.js : 33-79 (verificarile), 165-280 (rutele) |
| [x] | utilizatori online 🎤 | activi in ultimele 7 minute, alfabetic, vechimea in title; accesarile de peste o zi se sterg din ora in ora | index.js : 317-331 (notarea accesarii), 333-342 (stergerea), 344-358 (lista) · views/pagini/index.ejs : 335-347 |
| [x] | zona Statistici | numar de produse, utilizatori, pagini deschise si cel mai vazut produs in ultimele 24 de ore | index.js : 360-381 · views/pagini/index.ejs : 349-364 |
| [x] | termeni, confidentialitate | doua pagini, cu linkuri in footer | views/pagini/termeni-si-conditii.ejs · views/pagini/politica-de-confidentialitate.ejs · views/fragmente/footer.ejs : 22-23 |
| [x] | bonus salt propriu (0.15) | fiecare utilizator are alt salt | module_proprii/utilizator.js : seteazaParola, cripteazaParola |
| [x] | bonus tema pe server (0.2) | tema schimbata cat timp e logat se scrie in tabel, cu fetch | resurse/js/tema.js : 35-44 · rute/utilizatori.js : 438-447 |
| [x] | bonus mentenanta (0.2) | "mentenanta": true in optiuni-server.json inlocuieste orice pagina cu un anunt | optiuni-server.json · index.js : 241-256 · views/conturi/mentenanta.ejs |
| [x] | bonus sugestii username (0.3) | 3 username-uri libere cand cel ales exista; click = completare | module_proprii/utilizator.js : 296-311 · views/conturi/inregistrare.ejs : 38-45 · resurse/js/formular-cont.js : 54-59 |
| [x] | bonus blocare login (0.2) | 5 greseli in 10 minute = blocat o ora + mail de avertizare | module_proprii/blocare.js · rute/utilizatori.js : 69-82 (mailul), 212-225 (verificarea la login) |
| [x] | bonus parola uitata (0.2) | link pe mail, valabil o ora, o singura folosire | rute/utilizatori.js : 262-356 · views/conturi/parola-uitata.ejs · views/conturi/resetare-parola.ejs · views/fragmente/header.ejs : 21-22 |
| [x] | bonus expirarea sesiunii (0.2) | delogare dupa minute_sesiune fara activitate; bifa "raman logat" in profil | optiuni-server.json · index.js : 291-304 · views/conturi/profil.ejs : 89-95 |
| [x] | bonus ultima logare (0.1) | pe prima pagina, timpul de la logarea anterioara | module_proprii/formulare.js : 129-149 · index.js : 433-435 · views/pagini/index.ejs : 371-378 |
| [x] | bonus resetare cu fetch | parola se reseteaza fara reincarcarea paginii Utilizatori | resurse/js/utilizatori.js · rute/administrare.js : 132-140 |
| [x] | coloanele pentru bonusuri | se ruleaza in pgAdmin | bd/5-bonusuri-utilizatori.sql |

---

## Bibliografie

Lista completa e in `documentatie.md`, sectiunea 8 (de trecut si in site).
