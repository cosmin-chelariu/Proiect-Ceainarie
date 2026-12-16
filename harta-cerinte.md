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
| [x] | E1-header-main-footer | body impartit in header, main, footer | index.html : 29 (header), 51 (main), 324 (footer) |
| [x] | E1-nav | nav cu ul, submeniu pentru „Acasa” cu linkuri spre sectiuni, h1 in header | index.html : 33-48 |
| [x] | E1-sectiuni | section in section, headinguri pe nivel (h2 -> h3) | index.html : 54-134 (section), 85-121 (section imbricat) |
| [x] | E1-hgroup | heading + subtitlu in hgroup | index.html : 56-59 |
| [x] | E1-grupare | minim 2 dintre p, blockquote, dl (le avem pe toate 3) | index.html : 62 (p), 88 (dl), 124 (blockquote) |
| [x] | E1-evenimente | lista cu `time datetime` (data + ora), nume in `b` | index.html : 136-168 |
| [x] | E1-figure | figure + figcaption, title, picture cu 3 variante | index.html : 68-81 |
| [x] | E1-text-semantic | 3 dintre: b, i, strong, em, s/ins, abbr, dfn, q, cite (avem b, i, q, strong) | index.html : 91 (i), 129 (q), 174 (strong), b peste tot |
| [x] | E1-linkuri | 1 extern tab nou · 2 extern #id + wbr · 3 sus · 4 imagine · 5 download | index.html : 133 (1), 267 (2), 346 (3), 71 (4), 83 (5) |
| [x] | E1-iframe | iframe YouTube + div deasupra cu 3 linkuri care se deschid in iframe (`name` + `target`) | index.html : 269-279 |
| [x] | E1-tabel | thead/tbody/tfoot, th (si `scope="row"`), 5x4, colspan, caption | index.html : 177-225 |
| [x] | E1-details | mai multe zone details/summary (4 intrebari, prima cu `open`) | index.html : 294-319 |
| [x] | E1-meter | 2x meter cu min/max/low/high/optimum: unul peste high, unul sub low | index.html : 145-147 (valoare mare, verde), 153-155 (valoare mica, rosu) |
| [x] | E1-address | in footer: telefon (tel:), adresa -> Google Maps (FMI) cu br, e-mail (mailto:), WhatsApp | index.html : 325-335 |
| [x] | E1-copyright | small + `&copy;` + data crearii in `time datetime` (doar data) | index.html : 342-343 |
| [x] | E1-cuvinte-cheie | toate cuvintele din meta keywords apar de mai multe ori in text, in taguri relevante | index.html : 8 (meta) · in text cu `b`: ceainarie x3, ceai verde x6, ceai negru x6, ceai de plante x5, magazin online de ceai x2 |
| [x] | E1-validare | pagina trece validatorul W3C (obligatoriu, se arata la inceputul prezentarii) | validator.w3.org: „No errors or warnings to show” (16.12.2026, revalidat dupa bonusuri) |

**Bonusuri etapa 1 (optionale):**
- [x] formula MathML cu sens in site (cantitatea de ceai: mfrac, msub, mi, mn, mo, mtext, mspace) - index.html : 227-255
- [x] PDF afisat cu `object` (data, type, continut de rezerva) - index.html : 257-263 · resurse/pdf/ghid-infuzare.pdf
- [x] harta de imagini (`map` + 5 `area`: 3 poly, 2 rect) - index.html : 98-119
- [x] iframe Google Maps cu adresa facultatii (`output=embed`) - index.html : 337-340
- [x] iframe cu playlist YouTube care se reia automat (playlist, loop, autoplay, mute, controls) - index.html : 281-287

---

## Etapa 2 - CSS (cerinte custom)

| Gata | ID | Cerinta | Fisier : linii |
|:---:|---|---|---|
| [ ] | schema-cromatica | 5+ culori din Adobe Color, variabile CSS in body, explicatie in documentatie | |
| [ ] | layout-responsive | grid cu grid-template-areas (zonele 1-8), font cu tranzitie, fara scroll orizontal, fara animatii pe mobil | |
| [ ] | stilizare-taburi | linkurile iframe-ului stilizate ca taburi, cu flexbox | |
| [ ] | stilizare-tabel 🎤 | caption jos, coloane alternate, hover rand/celula, colturi rotunjite, scroll pe mobil | |
| [ ] | link-top | buton rotund fix cu ↑, gradient, dashed, rotire la hover, tooltip, opacity | |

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
