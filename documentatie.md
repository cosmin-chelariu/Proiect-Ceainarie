# Ceainăria Frunza Verde - documentație

**Autor:** Cosmin Chelariu
**Proiect:** Tehnici Web, Învățământ la Distanță, anul 1, 2025-2026
**Repository:** https://github.com/cosmin-chelariu/Proiect-Ceainarie

---

## 1. Tema site-ului

**Ceainăria Frunza Verde** este un magazin online de ceaiuri vrac, ceaiuri la plic și
infuzii de plante și fructe, provenite mai ales din China, Japonia, India și Sri Lanka. Pe lângă
vânzarea produselor, ceainăria organizează degustări și ateliere de preparare și oferă
informații despre tipurile de ceai și modul corect de infuzare.

Publicul țintă: iubitorii de ceai care vor să descopere sortimente noi, începătorii
care vor să învețe cum se prepară corect ceaiul și cei care caută un cadou.

**Entitățile site-ului** (folosite în partea de JavaScript și în baza de date) sunt
**ceaiurile**. Fiecare ceai are: nume, descriere, imagine, tip de ceai (categoria),
formă de prezentare (subcategoria), preț, gramaj, data adăugării, țara de origine,
ingrediente (mai multe valori), temperatura apei, timpul de infuzare și dacă este bio (da/nu).

## 2. Categorii și subcategorii

**Produse**
- **Tipul de ceai** (categoria principală): ceai verde, ceai negru, ceai de plante,
  ceai de fructe
- **Forma de prezentare** (subcategoria): vrac, plicuri, cutie cadou

**Servicii**
- Degustări de ceai
- Ateliere de preparare (de exemplu atelierul de matcha)

**Informații**
- Despre ceai: istoria și tipurile de ceai
- Ghid de infuzare: temperatura apei și timpul de infuzare pentru fiecare tip
- Întrebări frecvente
- Evenimente

## 3. Paginile site-ului și legăturile dintre ele

| Pagină | Conținut | Subsecțiuni (în aceeași pagină) |
|---|---|---|
| **Acasă** | prezentarea ceainăriei, imagine, evenimente, ghid de infuzare, întrebări frecvente | Despre ceai, Evenimente, Ghid de infuzare, Întrebări frecvente |
| **Produse** | lista ceaiurilor, cu filtrare, sortare și calcule | filtrare după tipul de ceai (din meniu) |
| **Produs** | o pagină generată pentru fiecare ceai, cu toate detaliile lui | - |
| **Galerie** | galeria de imagini (statică și animată) | - |
| **Despre noi** | povestea ceainăriei, date de contact, hartă | - |

**Legături între pagini**
- Meniul de navigare apare pe fiecare pagină și leagă toate paginile între ele.
  Opțiunea „Acasă” are un submeniu cu linkuri spre secțiunile primei pagini.
- Din pagina **Produse** se ajunge la pagina fiecărui **Produs**; din meniu se poate
  deschide direct lista unei singure categorii de ceai.
- Footer-ul conține pe fiecare pagină datele de contact, linkul către începutul paginii
  și linkurile spre „Termeni și condiții” și „Politica de confidențialitate”.
- Paginile pentru utilizatori sunt înregistrarea, profilul și ștergerea contului; administratorul are în plus
  paginile Utilizatori și Administrare.

## 4. Cuvinte cheie

**Pentru tot site-ul:** ceainărie, ceai verde, ceai negru, ceai de plante, magazin online de ceai

**Pe pagini:**
- **Acasă:** ceainărie, ceai verde, ceai negru, ceai de plante, degustare ceai,
  ghid de infuzare, plicuri de ceai
- **Produse:** ceai vrac, ceai la plic, ceai bio, matcha, oolong, infuzii fără cofeină,
  preț ceai
- **Produs:** numele ceaiului, țara de origine, arome, gramaj, timp de infuzare
- **Galerie:** fotografii ceai, ceremonia ceaiului, plantație de ceai
- **Despre noi:** ceainărie online, contact ceainărie, degustări și ateliere

## 5. Site-uri similare

### 5.1 Kusmi Tea - https://www.kusmitea.com
Magazin francez de ceaiuri și infuzii bio, cu meniu orizontal pe categorii
(Thés & Infusions, Bien-être, Coffrets & Cadeaux, Accessoires, Conseils).

- **Pro:** produsele sunt grupate și după nevoia clientului (secțiunea „Bien-être”),
  nu doar după tipul de ceai, ceea ce ajută începătorii.
- **Pro:** are o secțiune de sfaturi („Conseils”) și afișează notele clienților
  direct lângă produse, ceea ce crește încrederea.
- **Contra:** prima pagină e încărcată de bannere și oferte de sezon care concurează
  între ele pentru atenție.
- **Contra:** un videoclip pornește automat într-o fereastră mică din colț și acoperă
  o parte din conținut.

**De preluat:** gruparea pe nevoi și secțiunea de sfaturi → la noi „Ghid de infuzare”.

### 5.2 Mariage Frères - https://www.mariagefreres.com/en/
Casă de ceai franceză din 1854, cu un design elegant, bazat pe fotografii mari.

- **Pro:** identitate vizuală foarte puternică (logo, culori, fotografii de calitate),
  care transmite tradiție și calitate.
- **Pro:** fiecare slide din prezentarea principală are un titlu și o descriere scurtă
  a ceaiului, nu doar o imagine.
- **Contra:** la intrare apare o fereastră de tip pop-up (informații despre livrare)
  care blochează pagina până e închisă.
- **Contra:** meniul e ascuns în spatele unui buton „Menu” chiar și pe ecranul mare,
  deci utilizatorul nu vede direct ce categorii există.

**De preluat:** fotografii mari cu descriere; meniul nostru este vizibil pe ecran mare
și se va transforma în hamburger doar pe ecran mic.

### 5.3 Adagio Teas - https://www.adagio.com
Magazin american de ceaiuri vrac, organizat clar pe tipuri de produse.

- **Pro:** meniul principal e vizibil și simplu (teas, iced teas, teaware, blends,
  gifts), iar o singură culoare dominantă (portocaliu) face site-ul ușor de recunoscut.
- **Pro:** oferă mostre la preț mic, ca utilizatorul să încerce mai multe ceaiuri
  înainte să cumpere o cantitate mare.
- **Contra:** bara de sus are linkuri către alte magazine ale firmei (cafea, condimente,
  miere), care distrag atenția de la ceai.
- **Contra:** elementele flotante (fereastra de chat, insigna Google) se suprapun peste
  conținut în colțurile ecranului.

**De preluat:** meniu clar pe categorii și o culoare principală care se repetă
(la noi: verdele din schema cromatică).

### 5.4 CafeaGourmet - https://www.cafeagourmet.ro/ro/blog/prepararea-ceaiului/prepararea-ceaiului-negru
Magazin românesc de cafea și ceai, cu un blog de ghiduri de preparare.

- **Pro:** articolele de ghid sunt în limba română și au la final produse recomandate,
  legând informația de magazin.
- **Pro:** ghidul e împărțit în pași clari, cu titluri, ușor de urmărit.
- **Contra:** titlurile secțiunilor nu au `id`, deci nu se poate trimite un link direct
  către o anumită secțiune a ghidului și nu există un cuprins.
- **Contra:** site-ul e axat în principal pe cafea; ceaiul este o categorie secundară,
  iar pagina se încarcă greu.

**De preluat:** ghidul de preparare legat de produse; la noi fiecare secțiune are `id`
și poate fi accesată din submeniu.

## 6. Schema cromatică

![Schema cromatică](schema-cromatica.png)

**Culoarea de bază:** `#4E7D32`, un verde de frunză de ceai (HSL 98°, 43%, 34%), pusă ca
culoare principală (din mijloc) în Adobe Color (https://color.adobe.com/create/color-wheel).

**Tipul schemei:** analogă (*Analogous*), adică culori vecine pe roata culorilor, de la
verde-gălbui la verde-albastru (nuanțe între 72° și 150°).

| Variabilă CSS | Culoare | Rol în site |
|---|---|---|
| `--culoare-fundal` | `#F1F5E5` | fundalul paginii (verde foarte deschis, aproape alb) |
| `--culoare-highlight` | `#BECF77` | evidențieri: hover, rânduri alternate, fundaluri de zone |
| `--culoare-principala` | `#4E7D32` | titluri, header, butoane, elemente importante |
| `--culoare-border` | `#317252` | borduri, linkuri, linii de separare |
| `--culoare-text` | `#192E20` | textul paginii (verde foarte închis în loc de negru) |

**De ce această schemă:**
- **Verdele** este asociat cu natura, plantele, prospețimea și sănătatea; în psihologia
  culorilor transmite calm și echilibru, adică exact starea pe care o oferă o ceașcă de ceai.
  Se leagă direct de numele site-ului („Frunza Verde”) și de favicon (o frunză verde).
- O schemă **analogă** este armonioasă și liniștitoare, fără contraste agresive, potrivită
  unui magazin care vinde relaxare. Nuanța verde-gălbuie amintește de ceaiul verde infuzat,
  iar verdele închis de frunzele de ceai uscate.
- **Lizibilitate:** textul (`#192E20`) pe fundal (`#F1F5E5`) are un contrast de 13:1, mult peste
  minimul recomandat de 4.5:1. Culoarea principală are contrast 4.4:1 cu fundalul, de aceea o
  folosim pentru titluri (text mare) și fundaluri, nu pentru textul obișnuit.
- Textul este verde foarte închis, nu negru: contrastul rămâne mare, dar pagina e mai „caldă”
  și unitară (cum recomandă cursul: fundal cu contrast ușor pentru ochi, fără să obosească privirea).

## 7. Principii de design și ierarhie vizuală

### 7.1 Layout-ul paginii principale

Conținutul din `main` este așezat cu un grid definit prin `grid-template-areas`, după harta din cerințe:

| Ecran | Lățime | Coloane | Forma gridului (pe rânduri) |
|---|---|---|---|
| mare | peste 1000px | 4 | 1 1 1 1 · 3 2 2 4 · 8 8 8 8 · 7 7 5 6 |
| mediu | 701-1000px | 2 | 1 1 · 2 2 · 3 4 · 8 8 · 5 6 · 7 7 |
| mic | până la 700px | 1 | 1 · 2 · 3 · 4 · 8 · 5 · 6 · 7 |

Rolul zonelor:
1. **Prezentare** - textul despre ceai, imaginea și tipurile de ceai (`#despre-ceai`)
2. **Tabel** - ghidul de infuzare (`#infuzare`)
3. **Calendar de evenimente** - degustările și atelierele (`#evenimente`)
4. **Anunțuri** - noutățile ceainăriei (`#anunturi`)
5. **Utilizatori online** - utilizatorii activi în ultimele 7 minute (`#online`)
6. **Statistici** - numărul de produse, de utilizatori și de pagini deschise (`#statistici`)
7. **Date despre site și server** - adresa IP a vizitatorului și ultima logare (`#info-site`)
8. **Conținut divers** - formula de calcul, ghidul PDF, videoclipurile și întrebările frecvente (`#zona-diverse`)

Scrisul scade odată cu ecranul (18px / 17px / 16px pe `html`, restul în `rem`), cu o tranziție de 0.5s.
Pe ecranul mic animațiile sunt dezactivate. Nu apare scrollbar orizontal: zonele au `min-width: 0`,
iar imaginile, iframe-urile și PDF-ul au `max-width: 100%`.

### 7.2 Principii aplicate

- **F-pattern (zona 1):** prezentarea conține mai ales text, deci ochiul o parcurge în formă de F:
  titlul pe toată lățimea, apoi începuturile de rând din stânga. Titlurile și cuvintele-cheie
  (marcate cu `b`) sunt la începutul rândurilor, aliniate la stânga.
- **Ierarhie vizuală:** cel mai important conținut (prezentarea) ocupă primul rând, pe toată lățimea;
  informațiile practice (tabel, evenimente) urmează; zonele secundare (utilizatori online, statistici) sunt la final.
- **Proximitate:** elementele legate între ele sunt grupate în aceeași zonă (de exemplu formula,
  PDF-ul și videoclipurile despre infuzare, în zona 8).
- **Delimitare și spațiere:** fiecare zonă are chenar cu colțuri rotunjite, padding și spațiu între
  zone (`gap`), ca ideile diferite să fie separate și pagina să nu pară aglomerată.
- **Aliniere:** gridul face ca marginile zonelor să cadă pe aceleași linii verticale, deci pagina pare ordonată.

### 7.3 Spațieri și izolarea zonelor

| | Ecran mare | Ecran mediu | Ecran mic |
|---|---|---|---|
| spațiere stânga/dreapta (`--spatiere-pagina`) | 3rem | 1.5rem | 0.5rem |
| spațiu între zone (`--spatiu-grid`) | 1.5rem | 1rem | 0.6rem |
| padding în zone (`--padding-zona`) | 1rem | 1rem | 1rem |

Header-ul, footer-ul și zonele gridului sunt izolate vizual prin 4 efecte: chenar (`--culoare-border`),
colțuri rotunjite, umbră semi-transparentă (`--culoare-umbra`) și background diferit (header și footer
pe `--culoare-highlight`, zonele din `main` pe fundalul paginii). Imaginile, PDF-ul și videoclipurile
au lățimea 100% din zonă, limitată de o lățime minimă (12rem) și una maximă (lățimea originală).

Excepție: imaginea cu harta de plicuri rămâne mereu la 800px. Coordonatele din `<area>` sunt în
pixeli pentru imaginea de 800×530 și nu se scalează odată cu imaginea, așa că o imagine micșorată
ar muta zonele de click pe lângă plicuri. Pe ecranele înguste apare scroll orizontal doar în
containerul imaginii (`overflow-x: auto`), nu pe toată pagina.

### 7.4 Tipografie și iconuri

- **Titluri:** fontul **Lora** (serif, Google Fonts) - elegant, potrivit cu atmosfera unei ceainării.
- **Text:** fontul **Nunito** (sans-serif, Google Fonts) - rotunjit, prietenos, ușor de citit pe ecran.
- Combinația serif (titluri) + sans-serif (text) creează contrast tipografic și întărește ierarhia vizuală.
- **Icon static:** frunza (`fa-leaf`, Font Awesome) lângă numele ceainăriei, ca un mic logo legat de numele „Frunza Verde”.
- **Icon animat:** cana aburindă care sare (`fa-mug-hot fa-bounce`) lângă titlul „Evenimente”, ca să atragă atenția
  asupra degustărilor. Pe ecranul mic animația este oprită.

### 7.5 Taburile pentru videoclipuri

Linkurile care schimbă videoclipul din iframe sunt stilizate ca niște file de dosar, după modelul din cerințe:
stau în dreapta iframe-ului, una sub alta, aliniate jos și lipite de chenarul lui (flexbox). Au colțul dreapta-sus
rotunjit, umbră interioară și, la hover, se închid la culoare treptat, cu text deschis la culoare și o linie în stânga.
Forma de filă arată clar că sunt opțiuni ale aceluiași player (principiul proximității).

### 7.6 Stilizarea tabelului

- Tabelul este pus într-un `div` (`#container-tabel`) cu colțuri rotunjite și `overflow-x: auto`: containerul taie
  colțurile tabelului și, pe ecranul mic, are propriul scrollbar orizontal (pagina rămâne fără scroll).
- Chenarele celulelor sunt comasate (`border-collapse: collapse`), iar caption-ul este mutat sub tabel (`caption-side: bottom`).
- Coloanele au fundal alternat (`:nth-child(odd/even)` pe celulele din `tbody`): deschis și verde-gălbui.
- La hover, tot rândul se închide treptat la culoare (`--culoare-border`), iar celula de sub cursor primește o culoare
  și mai închisă (`--culoare-text`), ambele cu tranziție de 0.5s.
- Capul tabelului are culoarea principală, ca să se distingă clar de date (ierarhie vizuală).

### 7.7 Butonul de întoarcere sus

- Link-ul către începutul paginii (`#link-top`) are poziție fixă în dreapta-jos, deci e mereu la îndemână,
  oricât de jos ar fi derulată pagina. Este realizat fără imagini, doar din HTML și CSS.
- E format din două elemente suprapuse: un cerc cu chenar punctat (`dashed`, `--culoare-highlight`) și fundal
  în gradient închis-deschis-închis (`--culoare-text`, `--culoare-principala`, `--culoare-text`), plus săgeata ↑ (`&#8593;`),
  centrată peste cerc.
- Butonul este semi-transparent (`opacity: 0.5`), ca să nu ascundă conținutul, și devine opac la hover.
- La hover se rotește doar cercul (`transform: rotate(180deg)`, tranziție de 0.5s), săgeata rămâne nemișcată; la
  ieșirea cursorului cercul revine prin rotire inversă. Tooltip-ul („Inapoi la inceputul paginii”) vine din `title`.

### 7.8 Stilizarea formulei MathML (bonus)

Formulele pentru cantitatea de ceai sunt mărite (1.3rem), iar fiecare tip de piesă are alt stil, ca formula
să se citească ușor:

| Piesa | Tag | Stil |
|---|---|---|
| variabilele (m, V, c) | `mi` | culoarea principală, bold |
| numerele | `mn` | culoarea textului |
| operatorii (=, ⋅) | `mo` | culoarea chenarelor, bold |
| indicii și unitățile (ceai, apa, g) | `mtext` | italic, 0.8em |
| rezultatul (6 g) | `mrow.rezultat` | fundal `--culoare-highlight`, colțuri rotunjite |

### 7.9 Reset CSS (bonus)

- Fișierul `resurse/css/reset.css` (după modelul lui Eric Meyer) anulează stilurile implicite ale browserului:
  margini, padding, chenare, mărimi de font, bold/italic, bulinele listelor, ghilimelele și spațiile din tabel.
  Este legat înaintea lui `general.css`, ca stilurile site-ului să îl poată suprascrie.
- În `general.css` stilurile de bază sunt redefinite: mărimile titlurilor, spațiul de sub paragrafe și blocuri,
  bold pentru `b`/`strong`/`dt`/`th`/`summary`, italic pentru `i`, buline pătrate în culoarea principală,
  citatul cu bară în stânga și ghilimele românești „ ” pentru `q`.
- Unități fixe (px) au doar `html` (mărimea fontului pe cele 3 ecrane); restul folosesc rem, em și procente.
- Valorile care se repetă sunt variabile care depind unele de altele: mărimile titlurilor se calculează din
  mărimea textului și un raport (`--raport-titluri: 1.25`), bordura groasă e dublul celei subțiri, colțurile
  tabelului și ale taburilor sunt multipli ai `--raza`, iar toate tranzițiile folosesc `--durata-tranzitie`.

### 7.10 Meniul (SASS)

- Meniul este un `nav` cu o listă `ul.meniu`. Fiecare opțiune principală are un icon Font Awesome (casă, sacoșă,
  imagini, persoane). Opțiunea „Acasa” are submeniul cu secțiunile primei pagini, iar „Galerie” grupează paginile
  „Galerie statica” și „Galerie animata”.
- Stilul este scris în `resurse/scss/meniu.scss` și compilat cu pachetul `sass` în `resurse/css/meniu.css`.
  Folosește imbricare, un placeholder (`%buton-meniu`) preluat cu `@extend`, variabile SASS pentru dimensiuni și
  durate, variabile CSS în `body` pentru culorile care depind de tema cromatică și `@for` pentru barele hamburgerului.
- **Ecran mare:** la hover, un dreptunghi semitransparent (`::before`) crește din centrul butonului; submeniul se
  deschide scalându-se din colțul stânga-sus; opțiunile din submeniu își schimbă fundalul și culoarea textului și
  primesc un contur subtil din umbre (`text-shadow`).
- **Ecran mediu:** textul e mai mic, iar la opțiunile principale rămân doar iconurile (cu tooltip din `title`).
- **Ecran mic:** meniul se ascunde într-un hamburger din 3 bare (`span`-uri poziționate absolut) și se deschide
  fără JavaScript, printr-un checkbox ascuns legat de `label`. Prima opțiune rămâne doar cu icon-căsuța, iar
  submeniul apare cu `clip-path` în formă de săgeată. Barele apar cu o animație în 3 cadre cheie (culoare,
  scalare, opacitate), fiecare cu 300ms mai târziu decât precedenta.

### 7.11 Stilul pentru printare

Fișierul `resurse/css/printare.css` (în `@media print`) pregătește pagina pentru hârtie:
- prima pagină conține doar titlul site-ului, centrat, subliniat și mărit, iar sus bannerul „Acesta este un
  proiect scolar!” într-un chenar punctat; după titlu și înainte de footer există page break;
- meniul, imaginile, videoclipurile, iframe-urile, PDF-ul, harta și textele care le descriu sunt ascunse, iar
  linkurile apar ca text normal; gridul devine block;
- pe fiecare pagină apare un watermark cu numele autorului (`position: fixed`, chenar dublu, opacitate 0.65);
- paginile din stânga au margine mare în stânga, iar cele din dreapta margine mare în dreapta (`@page :left / :right`).

### 7.12 Serverul (Node.js, Express, EJS)

- Site-ul rulează pe un server Node.js cu Express (`index.js`, portul 8080) și se pornește cu `node index.js`.
  Paginile sunt șabloane EJS în `views/pagini`. Părțile comune (head-ul comun, header-ul cu meniul, footer-ul)
  sunt în `views/fragmente` și sunt incluse cu `include()`.
- Folderul `resurse` este static, iar toate căile spre resurse încep cu `/resurse/`. Prima pagină răspunde pe
  `/`, `/index` și `/home`. Orice altă cale `/pagina` afișează `views/pagini/pagina.ejs`, dacă există.
- `__dirname` (folderul în care se află `index.js`) și `process.cwd()` (folderul din care a fost pornită comanda
  `node`) nu sunt mereu egale. Coincid doar când serverul e pornit din folderul proiectului, deci căile spre
  fișierele proiectului se construiesc cu `__dirname` și `path.join()`.
- Erorile sunt descrise în `resurse/json/erori.json` și afișate cu același șablon (`eroare.ejs`):
  404 pentru o pagină inexistentă, 403 pentru un folder din `/resurse`, 400 pentru un fișier `.ejs` cerut direct
  și o pagină generică pentru orice altă eroare. Imaginile erorilor sunt desene SVG făcute pentru proiect,
  în culorile schemei cromatice.
- Pagina „Despre noi” (`/despre`) prezintă istoricul firmei, valorile și echipa (persoane fictive, ca și firma).
  Nu are nevoie de o rută proprie: o afișează ruta generală.
- În zona 7 a primei pagini apare IP-ul vizitatorului (`req.ip`), pus în `res.locals` de un middleware.
  Local, IP-ul este `::1` (localhost în IPv6).

### 7.13 Stilizarea linkurilor

Fișierul `resurse/css/linkuri.css`, inclus în head-ul comun, stilizează linkurile:
- linkurile vizitate din conținut au culoarea textului (variabila `--culoare-link-vizitat`);
- linkurile externe au în față simbolul ⮳, cu 50% mai mare decât textul, care își schimbă culoarea la hover.
  Taburile video nu îl primesc, pentru că deschid videoclipul în iframe-ul din pagină, nu pe alt site;
- la hover pe un link din conținut, o pată verde-deschis (gradient radial) crește din centru, iar la click
  apare un chenar în jurul linkului.

### 7.14 Videoclipul cu subtitrări

În zona „Despre ceai” se află un videoclip de 30 de secunde (sursa: Pexels), cu imagine poster, controale
afișate, metainformații preîncărcate (`preload="metadata"`) și două surse: același clip în format webm și mp4.
Are subtitrări în română (implicit) și engleză, câte 4 mesaje, afișate sus, centrat, cu fundal alb și text
închis. Lățimea videoclipului e în procente, între 12rem și 31rem. Varianta webm și poster-ul au fost
create din clipul original.

### 7.15 Compilarea automată SCSS

Serverul compilează singur fișierele `.scss` din `resurse/scss` în `resurse/css`, cu pachetul `sass`:
toate la pornire, apoi fiecare fișier imediat ce e salvat (`fs.watch`). Înainte de suprascriere, CSS-ul vechi
e copiat în `backup/resurse/css`, cu data în nume (de exemplu `meniu_1681124489791.css`), deci se păstrează
toate versiunile. O greșeală într-un fișier SCSS e afișată în terminal și nu oprește serverul.

### 7.16 Bootstrap customizat

Bootstrap 5 este preluat din `node_modules` și customizat în `resurse/scss/custom.scss` (`@use ... with`),
compilat automat de server în `resurse/css/custom.css`. Am schimbat culorile temelor (primary, secondary,
light, dark, warning) cu cele din schema cromatică, culorile textului, ecranele medii (de la 700px) și mari
(de la 1000px), ca în restul site-ului, razele de border, mărimile headingurilor, fonturile (Nunito, Lora) și
câteva variabile în plus (umbre, grosimea fontului pe butoane, fundalul antetului de card). Bootstrap e încărcat
primul. Am corectat cele două elemente pe care le schimba (textul de sub tabel și indicele din formulă), iar
pagina arată la fel ca înainte. Temele se văd în zona „Anunțuri” (alerte, etichete, buton) și în cardurile
din pagina „Despre noi”, care se așază câte 1, 2 sau 4 pe rând, după mărimea ecranului.
Pachetul `sass` este la versiunea 1.x, pentru că Bootstrap 5 nu se compilează cu sass 2.

### 7.17 Efecte CSS

Fișierul `resurse/css/efecte.css` conține efectele alese (0.25 puncte) și două bonusuri:
- **linia orizontală (`hr`)** dintre cele două anunțuri: colțuri rotunjite, un spațiu liber în mijloc
  (gradient cu transparent între 40% și 60%) și o steluță ✦ adăugată cu `::after`;
- **reflexia titlului** „Despre noi”: o copie a textului (din atributul `data-text`), întoarsă sub titlu,
  ușor blurată și estompată spre capăt, care se alungește când mouse-ul e pe titlu. Metoda funcționează în
  orice browser modern, spre deosebire de `box-reflect`;
- **bonus:** textul selectat are fundalul și culoarea din schema cromatică (`::selection`), iar istoricul din
  „Despre noi” e scris pe două coloane, cu o linie despărțitoare, pe ecran mare (`column-count`).

### 7.17.1 Duotone (bonus)

- **Unde:** pe pagina „Despre noi” apare o poză cu plantația Boseong. Este un `div` cu poza ca fundal (`background-image`).
- **Cum arată:** inițial, poza apare normală. Când treci cu cursorul peste ea, devine **duotone**, adică desenată doar în două culori din schema cromatică:
  - zonele închise iau verdele închis (c1, `--culoare-text`);
  - zonele luminoase iau verdele-gălbui (c2, `--culoare-highlight`).
- **Cum funcționează:**
  - **Cele două culori** sunt pseudoelementele `::before` și `::after`. La început stau ascunse, unul în stânga (`translateX(-100%)`) și unul în dreapta (`translateX(100%)`). La hover, alunecă peste poză (`translateX(0)`).
  - **Culoarea închisă** e amestecată cu `mix-blend-mode: lighten`: nicio parte a pozei nu rămâne mai închisă decât ea.
  - **Culoarea deschisă** e amestecată cu `mix-blend-mode: darken`: nicio parte nu rămâne mai deschisă decât ea.
  - **Alb-negru înainte de colorare:** tot la hover, poza devine treptat alb-negru, cu `background-blend-mode: luminosity` peste un fundal gri. Astfel, culorile originale (de exemplu florile roșii) nu se mai văd prin efect.
- **Când iei cursorul de pe poză**, straturile se retrag și poza revine la normal.

### 7.18 Galeria statică

- **Datele** sunt în `resurse/json/galerie.json`: folderul pozelor (`cale_galerie`) și, pentru fiecare poză, numele, descrierea, momentul zilei (`dimineata`, `zi` sau `noapte`), textul alternativ și datele de atribuire (autor, licență, sursă).
- **Pozele** sunt de pe Wikimedia Commons (vezi bibliografia, punctul 19), în total 32: 11 pentru dimineață, 11 pentru zi și 10 pentru noapte. 15 sunt sub licență CC BY, așa că sub ele apar autorul, licența și link-ul spre sursă.
- **Filtrarea după oră** se face pe server, în `index.js` (funcția `imaginiGalerie`): dimineața (5-12), ziua (12-20) și noaptea (20-5) se văd alte ceaiuri. Din cele 11 (sau 10) poze ale momentului se afișează 9, pentru că programul trunchiază numărul la un multiplu de 3.
- **Mărimile** sunt generate cu pachetul `sharp`, doar atunci când pagina cere o variantă care nu există încă: mare (450x300), mediu (360x240) și mic (300x200), toate decupate la aceeași formă și salvate ca `.webp`. Tagul `picture` alege varianta potrivită ecranului.
- **Fragmentul** `views/fragmente/galerie-statica.ejs` este inclus și pe prima pagină, și pe pagina `/galerie-statica`, deci codul nu se repetă.
- **Aspectul:**
  - pe ecran mare, un grid cu 3 coloane;
  - pe ecran mediu, rânduri alternate de 2 poze și 1 poză centrată, ca în desenul din cerință;
  - pe ecran mic, pozele sunt una sub alta.
- **Indexul A, B, C** din fața descrierii este făcut cu un counter CSS (`upper-alpha`).
- **La hover**, poza se rotește 360°, crește cu 50% și primește colțuri rotunjite, cu o tranziție de 0.6 secunde.

### 7.19 Galeria animată (bonus)

- **Pagina** `/galerie-animata`, la care duce meniul Galerie → Galerie animata.
- **Numărul de poze** se alege aleator la fiecare încărcare a paginii: 2, 4, 8 sau 16, adică `2 ** putere`, cu `putere` între 1 și 4.
- **Pozele** sunt primele cu indice par din `galerie.json` (0, 2, 4, ...), deci sunt mereu distincte. Pentru 16 poze, JSON-ul trebuie să aibă minim 32 de poze.
- **CSS-ul este generat de node:** fișierul `resurse/scss/_galerie-animata.scss` primește în față linia `$nr-imagini: N;` și este compilat cu `sass.compileString`. Rezultatul se salvează în `resurse/css/galerie-animata/galerie-animata-N.css`, iar pagina îl leagă pe acesta. Underscore-ul din numele fișierului îl ferește de compilarea automată de la pornire, fiindcă fără N nu are sens singur.
- **Animația:**
  - pozele stau una peste alta;
  - fiecare este „a ei” timp de 3 secunde: 70% din timp stă întreagă, apoi este decupată cu `clip-path` din centru spre margini, în sus și în jos, iar dedesubt apare poza următoare;
  - după ultima poză, galeria o ia de la capăt;
  - în SASS, un `@for` dă fiecărei poze `z-index` și `animation-delay`, iar procentele din `@keyframes` sunt calculate din numărul de poze.
- **Cu cursorul pe galerie**, animația se oprește (`animation-play-state: paused`).
- **Rama** este făcută cu `border-image`, dintr-o imagine SVG desenată pentru proiect (`resurse/imagini/rama-galerie.svg`).
- **Pe ecran mediu și mic**, galeria nu se afișează. În locul ei apare un mesaj.

### 7.20 Produsele și baza de date (PostgreSQL)

- **Baza de date** `ceainarie` se creează din pgAdmin, cu fișierele din folderul `bd/`, rulate în ordine. Primul creează baza și utilizatorul `ceainarie_app`, al doilea creează tabelul `produse` și cele 19 produse.
- **Utilizator separat:** programul nu se conectează cu superutilizatorul `postgres`, ci cu `ceainarie_app`, care are drepturi doar pe baza proiectului.
- **Categoria mare** (ceai verde, negru, de plante, de fructe) și **forma** (vrac, plicuri, cutie cadou) sunt enumerații (`ENUM`), deci tabelul nu acceptă alte valori.
- **Conexiunea** se face cu pachetul `pg`, la pornirea serverului.
- **Meniul Produse** este generat din enumerație, cu `enum_range`. O categorie adăugată în baza de date apare în meniu după repornirea serverului.
- **Pagina de produse** este `/produse`, iar `/produse?tip=ceai_verde` arată doar o categorie. Aici filtrarea se face pe server, cu `WHERE categorie = $1`. Valoarea primită de la utilizator se trimite separat de comandă, ca să nu poată modifica interogarea (protecție la SQL injection).
- **Pagina unui produs** este `/produs/:id`, o singură pagină EJS pentru toate produsele. Un id inexistent sau greșit duce la pagina de eroare 404.
- **Imaginile** produselor sunt cele din galerie, aduse cu `sharp` la 240x160.

### 7.21 Filtrarea, sortarea și calculul (JavaScript în browser)

- **Filtrarea** ascunde articolele cu `display: none`, fără să le șteargă din pagină. Un produs rămâne vizibil doar dacă respectă toate cele 8 condiții. Se face la butonul „Filtreaza”, dar și imediat ce se schimbă un filtru.
- **Căutarea fără diacritice:** textul este descompus cu `normalize("NFD")`, apoi se șterg semnele. „musetel” găsește „Mușețel”.
- **Validarea:** ingredientul și țara acceptă doar litere, spații și cratime, iar descrierea nu acceptă cifre și are cel mult 100 de caractere. Câmpul greșit devine roșu (`is-invalid`), iar la apăsarea unui buton apare și un mesaj.
- **Sortarea** are două chei: întâi forma, apoi prețul. Mutarea în pagină se face cu `appendChild`.
- **Prețul mediu** al produselor afișate apare 2 secunde într-un div cu poziție fixă, creat cu `createElement`.
- **Resetarea** cere confirmare, apoi revine la toate produsele, în ordinea inițială.

### 7.22 Tema întunecată

- Tema întunecată schimbă doar **valorile variabilelor CSS** din `body`, deci restul fișierelor CSS rămân neschimbate. Componentele Bootstrap trec și ele pe întunecat prin atributul `data-bs-theme`.
- Tema aleasă se salvează în **localStorage**, deci se păstrează pe toate paginile și la următoarea vizită. Scriptul rulează în `head`, ca pagina să nu clipească în culorile deschise.
- La printare se folosesc mereu culorile temei deschise.

### 7.23 Bannerul și cookie-urile

- **Bannerul** „Acesta este un proiect scolar” este un pătrat cu latura de 25% din lățimea ecranului, fix în stânga jos. În 5 secunde crește din colț (`scale` de la 0 la 1), devine vizibil până la opacitatea 0.75 și își schimbă fundalul. `forwards` îl păstrează așa cum e la final.
- **Pe ecran mediu și mic** nu are animație și devine o bandă în josul paginii, fiindcă un sfert din lățime ar fi prea îngust pentru text.
- **La „Ok”** se creează cookie-ul `acceptat_banner`, valabil o săptămână. După expirare, bannerul reapare la următoarea încărcare a paginii.
- **Al doilea cookie**, `ultimul_produs`, reține produsul deschis ultima dată. Prima pagină îl afișează cu link.
- **Funcțiile** `setCookie`, `getCookie`, `deleteCookie` și `deleteAllCookies` sunt în `resurse/js/cookies.js`. Se pot apela și din consola browserului.

### 7.24 Acordeonul și filtrele salvate

- **Pagina unui produs** are un acordeon Bootstrap cu descrierea, ingredientele și modul de preparare. Inițial este închis. Ce lasă utilizatorul deschis rămâne deschis și la următoarea vizită, pentru că id-urile se salvează în `localStorage`.
- **Pe pagina de produse**, dacă e bifat „Salveaza filtrarea”, ultima filtrare se păstrează în `localStorage` și se aplică din nou la intrarea pe pagină. Resetarea șterge filtrarea salvată.

### 7.25 Clasele pentru utilizatori (folderul `module_proprii`)

- **AccesBD** este singura cale prin care programul ajunge la baza de date. Folosește modelul **Singleton**: există o singură instanță, deci o singură conexiune.
- **Condițiile** pot fi text scris de programator (`"pret>50"`) sau obiecte (`{ camp: "username", valoare: ... }`). Valorile venite de la utilizatori se dau mereu ca obiecte: ele sunt trimise separat de comandă, ca protecție la SQL injection. Un vector de vectori leagă grupurile cu OR.
- **Drepturile** sunt valori `Symbol`, deci fiecare este unică.
- **Rolurile** moștenesc clasa `Rol`. Adminul are toate drepturile, moderatorul doar pe cele legate de utilizatori, iar clientul vede și cumpără produse. `RolFactory` creează rolul potrivit după codul din tabel (modelul **Factory**).
- **Utilizator** are câte o proprietate pentru fiecare coloană din tabel, verifică datele și știe să se salveze, să se modifice și să se șteargă.
- **Parola** nu se păstrează niciodată în clar. Se criptează cu `scrypt` și cu un text aleator (`salt`), diferit la fiecare utilizator.
- **E-mailul** se trimite cu pachetul `nodemailer`. Contul de trimitere stă în `config-mail.json`, fișier care nu ajunge pe GitHub.

### 7.26 Sistemul de utilizatori

- **Paginile** sunt în `views/conturi`, iar rutele în folderul `rute`: `utilizatori.js` (cont) și `administrare.js` (admin). `index.js` le adaugă cu `app.use`.
- **Înregistrarea** se verifică de două ori: în browser, pentru un răspuns rapid, și pe server, fiindcă verificările din browser pot fi ocolite. Toate problemele găsite se afișează odată.
- **Verificările alese de noi:** numele și prenumele încep cu literă mare, iar parola are cel puțin 8 caractere, cu litere mari, litere mici și cifre.
- **Poza** este deschisă cu `sharp`, deci un fișier care doar pretinde că e imagine este respins. Se salvează ca `poze_uploadate/[id]/poza.png`, iar în tabel ajunge doar calea.
- **Confirmarea:** linkul din mail conține un token aleator, salvat și în tabel. Contul se poate folosi doar după deschiderea linkului. Dacă mailul nu poate fi trimis, contul nu se creează.
- **Sesiunea:** după login, browserul primește un cookie cu un id semnat, iar datele rămân pe server. La repornirea serverului, utilizatorii trebuie să se logheze din nou.
- **Profilul** cere parola actuală pentru orice modificare și trimite noile date pe mail.
- **Paginile de admin** verifică dreptul utilizatorului pe server, nu doar ascund opțiunea din meniu. Pagina Utilizatori cere dreptul `administrareUtilizatori`, pe care îl are doar adminul.
- **Resetarea parolei** creează o parolă temporară din 7 litere, trimisă pe mail. Dacă mailul nu pleacă, rămâne parola veche.
- **Utilizatorii online** se află din tabelul `accesari`, în care se notează fiecare pagină deschisă. Cineva este online dacă a deschis o pagină în ultimele 7 minute.
- **Statisticile** de pe prima pagină sunt calculate din baza de date la fiecare încărcare. Vizitele sunt din ultimele 24 de ore, fiindcă accesările mai vechi se șterg.
- **Modul de mentenanță** (bonus): cu `"mentenanta": true` în `optiuni-server.json`, orice pagină este înlocuită cu un anunț. Nu e nevoie de repornirea serverului.

### 7.27 Bonusurile sistemului de utilizatori

- **Sugestii de username:** dacă username-ul e ocupat, serverul propune trei variante libere, cu același început și alte 4 cifre. La click, varianta ajunge în formular.
- **Blocarea loginului:** după 5 parole greșite în 10 minute, loginul acelui cont se blochează o oră, iar utilizatorul primește un mail de avertizare. Greșelile se țin în memoria serverului, deci se uită la repornire.
- **Parola uitată:** utilizatorul scrie username-ul și e-mailul și primește un link valabil o oră, care merge o singură dată. Codul din link se păstrează criptat în tabel. Mesajul afișat este același și când contul nu există, ca nimeni să nu afle ce conturi sunt pe site.
- **Expirarea sesiunii:** după `minute_sesiune` (din `optiuni-server.json`) fără activitate, utilizatorul este delogat. Cine bifează în profil „Vreau sa raman logat” nu mai este delogat automat.
- **Ultima logare:** prima pagină arată cât timp a trecut de la logarea dinaintea celei curente.
- **Resetarea parolei cu fetch:** în pagina Utilizatori, parola se resetează fără reîncărcarea paginii. Dacă JavaScript este oprit, formularul merge în modul obișnuit.

## 8. Bibliografie

1. Imagine „Plicuri de ceai” (harta de imagini) - Pixabay: https://pixabay.com/photos/tea-teabags-herbs-herbal-1132529/
2. Wikipedia, „Ceai”: https://ro.wikipedia.org/wiki/Ceai
3. Wikipedia, „Tea” (secțiunea Tea bags): https://en.wikipedia.org/wiki/Tea#Tea_bags
4. Cursul de Tehnici Web, Irina Ciocan: „Introducere & HTML”
5. Videoclip „Stop Ruining Green Tea! Brew It Properly With These Tips” - Nio Teas TV: https://www.youtube.com/watch?v=ExtFskrOHUQ
6. Videoclip „How to Make Traditional Matcha”: https://www.youtube.com/watch?v=DJrFBgZuNBc
7. Videoclip „How to steep loose leaf Black Tea the right way” - Udyan Tea: https://www.youtube.com/watch?v=mf6dLRO8zs0
8. Wikipedia: „Earl Grey tea”, „Rooibos”, „Herbal tea”, „Tea bag” (linkurile din harta de imagini): https://en.wikipedia.org/wiki/Earl_Grey_tea, https://en.wikipedia.org/wiki/Rooibos, https://en.wikipedia.org/wiki/Herbal_tea, https://en.wikipedia.org/wiki/Tea_bag
9. Cursul de Tehnici Web, Irina Ciocan: „MathML si CSS” (formula pentru cantitatea de ceai)
10. Documentația parametrilor YouTube: https://developers.google.com/youtube/player_parameters
11. Ghidul de infuzare în PDF (resurse/pdf/ghid-infuzare.pdf): document realizat pentru proiect, cu datele din tabelul de infuzare al site-ului
12. Google Fonts - fonturile Lora și Nunito: https://fonts.google.com/specimen/Lora, https://fonts.google.com/specimen/Nunito
13. Font Awesome (iconurile fa-leaf și fa-mug-hot): https://fontawesome.com/icons
14. Imagine „Bowl of amber liquid in foliage” (fotografia din figure, cu variantele mic/mediu/mare) - Unsplash: https://unsplash.com/photos/bowl-of-amber-liquid-in-foliage-Qaor6nxikUM
15. Eric Meyer, „CSS Reset” (modelul pentru reset.css): https://meyerweb.com/eric/tools/css/reset/
16. Cursul de Tehnici Web, Irina Ciocan: „SASS” (imbricare, @extend, @for, compilare cu pachetul sass)
17. Videoclip „Two people drinking tea” - Yaroslav Shuraev, Pexels: https://www.pexels.com/video/two-people-on-swimwear-drinking-tea-5977443/
18. Bootstrap 5 - documentatia pentru customizare cu Sass: https://getbootstrap.com/docs/5.3/customize/sass/
19. Imaginile din galerie (resurse/imagini/galerie), toate de pe Wikimedia Commons:
    - dimineata-1.jpg: „Black tea.jpg” - patrick george from cochin, india, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Black_tea.jpg
    - dimineata-2.jpg: „BlackTeaWithLemon.jpg” - Pastorius, CC BY 3.0: https://commons.wikimedia.org/wiki/File:BlackTeaWithLemon.jpg
    - dimineata-3.jpg: „Classic Tea at the Disneyland Hotel - 28239299271.jpg” - HarshLight, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Classic_Tea_at_the_Disneyland_Hotel_-_28239299271.jpg
    - dimineata-4.jpg: „In touch with the outside - Flickr - aloshbennett.jpg” - Alosh Bennett from Hyderabad, India, CC BY 2.0: https://commons.wikimedia.org/wiki/File:In_touch_with_the_outside_-_Flickr_-_aloshbennett.jpg
    - dimineata-5.jpg: „2016-03-24 04-03 Nordsee 255 Juist.jpg” - Allie_Caulfield, CC BY 2.0: https://commons.wikimedia.org/wiki/File:2016-03-24_04-03_Nordsee_255_Juist.jpg
    - dimineata-6.jpg: „Masala Chai.JPG” - Miansari66, Public domain: https://commons.wikimedia.org/wiki/File:Masala_Chai.JPG
    - dimineata-7.jpg: „阿里巴巴印度餐廳 - panoramio (36).jpg” - Tianmu peter, CC BY 3.0: https://commons.wikimedia.org/wiki/File:%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%E5%8D%B0%E5%BA%A6%E9%A4%90%E5%BB%B3_-_panoramio_(36).jpg
    - zi-1.jpg: „Boseong - Boseong3032.jpg” - lumoplank, CC0: https://commons.wikimedia.org/wiki/File:Boseong_-_Boseong3032.jpg
    - zi-2.jpg: „Green plantation (Unsplash).jpg” - McDobbie Hu hjx518756, CC0: https://commons.wikimedia.org/wiki/File:Green_plantation_(Unsplash).jpg
    - zi-3.jpg: „O'Sulloc Tea Fields, Jeju - Osulloc2565.jpg” - lumoplank, CC0: https://commons.wikimedia.org/wiki/File:O%27Sulloc_Tea_Fields,_Jeju_-_Osulloc2565.jpg
    - zi-4.jpg: „Clean weeds from tea garden - Flickr - Son Hoa Nguyen.jpg” - Oliver Nguyen from Viet Nam, CC0: https://commons.wikimedia.org/wiki/File:Clean_weeds_from_tea_garden_-_Flickr_-_Son_Hoa_Nguyen.jpg
    - zi-5.jpg: „Iced Tea.jpg” - Markus Spiske, CC0: https://commons.wikimedia.org/wiki/File:Iced_Tea.jpg
    - zi-6.jpg: „GlassTeaPot(withYellowRoses).jpg” - Vee-O, CC0: https://commons.wikimedia.org/wiki/File:GlassTeaPot(withYellowRoses).jpg
    - zi-7.jpg: „Funmatsucha.jpg” - Kaminix, CC0: https://commons.wikimedia.org/wiki/File:Funmatsucha.jpg
    - noapte-1.jpg: „A glass of hibiscus tea 02.jpg” - claralieu, CC BY 2.0: https://commons.wikimedia.org/wiki/File:A_glass_of_hibiscus_tea_02.jpg
    - noapte-2.jpg: „El Dorado Kitchen - December 2025 - Sarah Stierch 01.jpg” - Missvain, CC0: https://commons.wikimedia.org/wiki/File:El_Dorado_Kitchen_-_December_2025_-_Sarah_Stierch_01.jpg
    - noapte-3.jpg: „Peppermint tea 2.jpg” - congerdesign, CC0: https://commons.wikimedia.org/wiki/File:Peppermint_tea_2.jpg
    - noapte-4.jpg: „Peppermint tea Cafe Drechsler.jpg” - https://www.flickr.com/photos/heidarewitsch/, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Peppermint_tea_Cafe_Drechsler.jpg
    - noapte-5.jpg: „Leh Old Town 25 (Friar's Balsam Flickr).jpg” - Christopher John  SSF from Stroud, NSW, Australia, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Leh_Old_Town_25_(Friar%27s_Balsam_Flickr).jpg
    - noapte-6.jpg: „Green tea, Pu'er tea, Tea from China, Rostov-on-Don, Russia.jpg” - Vyacheslav Argenberg, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Green_tea,_Pu%27er_tea,_Tea_from_China,_Rostov-on-Don,_Russia.jpg
    - noapte-7.jpg: „Blackened tea leaves (Unsplash).jpg” - Oleg Guijinsky og, CC0: https://commons.wikimedia.org/wiki/File:Blackened_tea_leaves_(Unsplash).jpg
    - dimineata-8.jpg: „Almond croissant + chai latte - Heene Road Coffee 2026-01-20.jpg” - Andy Li, CC0: https://commons.wikimedia.org/wiki/File:Almond_croissant_%2B_chai_latte_-_Heene_Road_Coffee_2026-01-20.jpg
    - dimineata-9.jpg: „Cream Tea - Leman Tea Room 2025-08-07.jpg” - Andy Li, CC0: https://commons.wikimedia.org/wiki/File:Cream_Tea_-_Leman_Tea_Room_2025-08-07.jpg
    - dimineata-10.jpg: „Cup of Earl Gray.jpg” - David Wilmot, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Cup_of_Earl_Gray.jpg
    - dimineata-11.jpg: „A cup of chai.JPG” - Pratheepps (Wikipedia), Public domain: https://commons.wikimedia.org/wiki/File:A_cup_of_chai.JPG
    - zi-8.jpg: „Maokong, Taipei - Maokong5086.jpg” - lumoplank, CC0: https://commons.wikimedia.org/wiki/File:Maokong,_Taipei_-_Maokong5086.jpg
    - zi-9.jpg: „O'Sulloc Tea Fields, Jeju - Osulloc2567.jpg” - lumoplank, CC0: https://commons.wikimedia.org/wiki/File:O%27Sulloc_Tea_Fields,_Jeju_-_Osulloc2567.jpg
    - zi-10.jpg: „Lush tea plantation.jpg” - Sandhiya Rangasami, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Lush_tea_plantation.jpg
    - zi-11.jpg: „Backlit tea leaf.jpg” - Florin Gorgan, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Backlit_tea_leaf.jpg
    - noapte-8.jpg: „A glass of hibiscus tea 03.jpg” - claralieu, CC BY 2.0: https://commons.wikimedia.org/wiki/File:A_glass_of_hibiscus_tea_03.jpg
    - noapte-9.jpg: „Peppermint Tea in a pot - Abyssinia.jpg” - Andy Li, CC0: https://commons.wikimedia.org/wiki/File:Peppermint_Tea_in_a_pot_-_Abyssinia.jpg
    - noapte-10.jpg: „Earl Grey Tea.jpg” - Sebastian Stabinger, CC BY 3.0: https://commons.wikimedia.org/wiki/File:Earl_Grey_Tea.jpg
20. Bootstrap Icons (iconurile butoanelor de pe pagina de produse): https://icons.getbootstrap.com
21. Documentația pachetului node-postgres (`pg`): https://node-postgres.com
22. Bootstrap - documentația acordeonului: https://getbootstrap.com/docs/5.3/components/accordion/
23. Nodemailer: https://nodemailer.com
24. MDN, „Document: cookie property”: https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie
25. express-session: https://github.com/expressjs/session
26. formidable: https://github.com/node-formidable/formidable
