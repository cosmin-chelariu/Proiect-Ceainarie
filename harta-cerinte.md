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
| [x] | E1-header-main-footer | body impartit in header, main, footer | index.html : 38 (header), 61 (main), 371 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | index.html : 43-58 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | index.html : 64-144 (section), 95-131 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | index.html : 66-69 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | index.html : 72 (p), 98 (dl), 134 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | index.html : 146-179 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | index.html : 78-91 |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | index.html : 101 (i), 139 (q), 185 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | index.html : 143 (1), 293 (2), 393 (3), 81 (4), 93 (5) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | index.html : 295-307 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | index.html : 188-238 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | index.html : 322-347 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | index.html : 156-158 (valoare mare, verde), 164-166 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | index.html : 372-382 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | index.html : 389-390 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | index.html : 8 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - index.html : 253-281
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - index.html : 283-289 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - index.html : 108-129
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - index.html : 384-387
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - index.html : 309-315

---

## Etapa 2 - CSS (cerinte custom + generale)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [x] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | resurse/css/general.css : 1-30 (variabilele de culoare in body: 3-9) · index.html : 30-31 (link) · documentatie.md : sectiunea 6 + schema-cromatica.png |
| [x] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | resurse/css/general.css : 41-45 (font + tranzitie), 47-58 (grid mare, 4 coloane), 81-88 (zonele 1-8), 68-70 si 90-104 (fara scroll orizontal), 201-223 (mediu, 2 coloane), 225-258 (mic, 1 coloana + animatii oprite) · index.html : 64 (zona 1), 181 (zona 2), 147 (zona 3), 241-246 (zona 4), 248-349 (zona 8), 351-367 (zonele 5-7) |
| [x] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | index.html : 295-307 (container-iframe, taburi-iframe) · resurse/css/general.css : 106-112 (flexbox row-reverse, taburi in dreapta, jos), 118-123 (flexbox pe coloana), 125-138 (forma taburilor), 140-145 (hover cu tranzitie) |
| [x] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | index.html : 189-238 (div container-tabel) · resurse/css/general.css : 148-152 (container: colturi rotunjite + overflow-x), 154-158 (border-collapse), 160-164 (caption jos), 166-172 (celule + tranzitie), 174-181 (coloane alternate cu nth-child), 183-187 (capul tabelului), 189-193 (hover pe rand), 195-199 (hover pe celula), 250-253 (latime minima pe ecran mic: scroll doar in container) |
| [ ] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | |
| [x] | design-rudimentar | variabile pentru spatiere stanga/dreapta, grid-gap, zone izolate (min 3 efecte), padding egal, media cu latime in % + min/max | resurse/css/general.css : 11-14 (variabile spatiere), 19-21 (spatiere stanga/dreapta), 56-57 (grid-gap), 60-66 (border, colturi rotunjite, box-shadow, padding egal), 72-79 (background diferit header/footer), 90-104 (media in % cu min/max), 204-207 si 228-231 (spatieri mai mici pe mediu/mic) |
| [x] | iconuri-font | font extern Google Fonts + icon Font Awesome static + icon animat | index.html : 24-25 (Google Fonts), 27-28 (Font Awesome), 39-40 (icon static fa-leaf), 148-149 (icon animat fa-mug-hot fa-bounce) · resurse/css/general.css : 32-39 (font-family) |

**Bonusuri etapa 2 (optionale):**
- [ ] reset CSS (unitati relative peste tot in afara de html/body, variabile pentru valori dependente)
- [ ] stilizarea formulei MathML (parti diferite cu stil diferit)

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
