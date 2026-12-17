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
| [x] | E1-header-main-footer | body impartit in header, main, footer | index.html : 38 (header), 61 (main), 375 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | index.html : 43-58 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | index.html : 64-146 (section), 95-133 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | index.html : 66-69 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | index.html : 72 (p), 98 (dl), 136 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | index.html : 148-181 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | index.html : 78-91 · resurse/imagini/ : ceai-mic.jpg (360x480, portret pentru telefon), ceai-mediu.jpg (800x530), ceai-mare.jpg (1200x795), original.jpg (link 4) |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | index.html : 101 (i), 141 (q), 187 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | index.html : 145 (1), 297 (2), 397-400 (3, stilizat ca buton link-top), 81 (4), 93 (5) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | index.html : 299-311 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | index.html : 190-240 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | index.html : 326-351 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | index.html : 158-160 (valoare mare, verde), 166-168 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | index.html : 376-386 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | index.html : 393-394 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | index.html : 8 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - index.html : 255-285
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - index.html : 287-293 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - index.html : 108-131 (imaginea resurse/imagini/plicuri-harta.jpg, 800x530) · resurse/css/general.css : 106-116 (imaginea ramane 800px, scroll doar in container)
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - index.html : 388-391
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - index.html : 313-319

---

## Etapa 2 - CSS (cerinte custom + generale)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | resurse/css/general.css : 1-30 (variabilele de culoare in body: 3-9) · index.html : 30-31 (link) · documentatie.md : sectiunea 6 + schema-cromatica.png |
| [x] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | resurse/css/general.css : 41-45 (font + tranzitie), 47-58 (grid mare, 4 coloane), 81-88 (zonele 1-8), 68-70 si 90-104 (fara scroll orizontal), 290-312 (mediu, 2 coloane), 314-346 (mic, 1 coloana + animatii oprite) · index.html : 64 (zona 1), 183 (zona 2), 149 (zona 3), 243-248 (zona 4), 250-353 (zona 8), 355-371 (zonele 5-7) |
| [x] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | index.html : 299-311 (container-iframe, taburi-iframe) · resurse/css/general.css : 118-124 (flexbox row-reverse, taburi in dreapta, jos), 130-135 (flexbox pe coloana), 137-150 (forma taburilor), 152-157 (hover cu tranzitie) |
| [x] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | index.html : 191-240 (div container-tabel) · resurse/css/general.css : 160-164 (container: colturi rotunjite + overflow-x), 166-170 (border-collapse), 172-176 (caption jos), 178-184 (celule + tranzitie), 186-193 (coloane alternate cu nth-child), 195-199 (capul tabelului), 201-205 (hover pe rand), 207-211 (hover pe celula), 339-342 (latime minima pe ecran mic: scroll doar in container) |
| [x] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | index.html : 396-400 (link cu `title` = tooltip, span pentru cerc + span pentru sageata &#8593;) · resurse/css/general.css : 214-223 (position fixed dreapta-jos, opacity 0.5), 226-235 (cerc: border-radius 50%, border dashed, linear-gradient inchis-deschis-inchis), 238-248 (sageata absolut peste cerc, centrata cu text-align + line-height), 250-252 (opac la hover), 254-256 (doar cercul se roteste, tranzitie 0.5s in ambele sensuri) |
| [x] | design-rudimentar | variabile pentru spatiere stanga/dreapta, grid-gap, zone izolate (min 3 efecte), padding egal, media cu latime in % + min/max | resurse/css/general.css : 11-14 (variabile spatiere), 19-21 (spatiere stanga/dreapta), 56-57 (grid-gap), 60-66 (border, colturi rotunjite, box-shadow, padding egal), 72-79 (background diferit header/footer), 90-104 (media in % cu min/max), 293-296 si 317-320 (spatieri mai mici pe mediu/mic) |
| [x] | iconuri-font | font extern Google Fonts + icon Font Awesome static + icon animat | index.html : 24-25 (Google Fonts), 27-28 (Font Awesome), 39-40 (icon static fa-leaf), 150-151 (icon animat fa-mug-hot fa-bounce) · resurse/css/general.css : 32-39 (font-family) |

**Bonusuri etapa 2 (optionale):**
- [ ] reset CSS (unitati relative peste tot in afara de html/body, variabile pentru valori dependente)
- [x] stilizarea formulei MathML (parti diferite cu stil diferit) - index.html : 279-283 (rezultatul grupat in `mrow class="rezultat"`) · resurse/css/general.css : 258-262 (formula mai mare), 264-268 (variabile mi: verde, bold), 270-274 (operatori mo: alta culoare, bold), 276-280 (indici mtext: italic, 0.8em), 282-287 (rezultat: fundal evidentiat)

## Etapa 3

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | variante-meniu 🎤 | meniu in SASS, ::before la hover, submeniu scalat, iconuri Font Awesome, hamburger pe mobil | |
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
