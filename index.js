// [E4-node] serverul site-ului, cu Express si EJS
const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");
const sharp = require("sharp");
const crypto = require("crypto");
const session = require("express-session");
const AccesBD = require("./module_proprii/accesbd.js");
const Utilizator = require("./module_proprii/utilizator.js");
const Drepturi = require("./module_proprii/drepturi.js");
const { timpTrecut } = require("./module_proprii/formulare.js");
const ruteUtilizatori = require("./rute/utilizatori.js");
const ruteAdministrare = require("./rute/administrare.js");

const app = express();

// paginile se genereaza din fisiere .ejs aflate in folderul views
app.set("view engine", "ejs");

// obiectul global, cu datele incarcate in memorie si caile folderelor folosite des
obGlobal = {
    obErori: null,
    obImagini: null,
    folderScss: path.join(__dirname, "resurse/scss"),
    folderCss: path.join(__dirname, "resurse/css"),
    folderBackup: path.join(__dirname, "backup")
};

console.log("Folderul fisierului index.js (__dirname):", __dirname);
console.log("Calea fisierului index.js (__filename):", __filename);
console.log("Folderul de lucru (process.cwd()):", process.cwd());

// folderele pe care le genereaza aplicatia; daca nu exista, sunt create
const vect_foldere = ["temp", "backup", "poze_uploadate"];
for (let folder of vect_foldere) {
    let caleFolder = path.join(__dirname, folder);
    if (!fs.existsSync(caleFolder)) {
        fs.mkdirSync(caleFolder);
    }
}

// [E5-compilare-scss] compileaza un fisier scss in css; caile relative se iau fata de folderScss / folderCss
function compileazaScss(caleScss, caleCss) {
    if (!caleCss) {
        // fara nume pentru css: acelasi nume ca scss-ul ("meniu.scss" -> "meniu.css")
        caleCss = path.basename(caleScss, ".scss") + ".css";
    }
    if (!path.isAbsolute(caleScss)) {
        caleScss = path.join(obGlobal.folderScss, caleScss);
    }
    if (!path.isAbsolute(caleCss)) {
        caleCss = path.join(obGlobal.folderCss, caleCss);
    }

    // backup: css-ul vechi se copiaza in backup/resurse/css, cu data in nume (meniu_1681124489791.css)
    let caleBackup = path.join(obGlobal.folderBackup, "resurse/css");
    if (!fs.existsSync(caleBackup)) {
        fs.mkdirSync(caleBackup, { recursive: true });
    }
    if (fs.existsSync(caleCss)) {
        let numeBackup = path.basename(caleCss, ".css") + "_" + Date.now() + ".css";
        try {
            fs.copyFileSync(caleCss, path.join(caleBackup, numeBackup));
        }
        catch (eroare) {
            console.error("Eroare la copierea in backup a fisierului", caleCss, eroare.message);
        }
    }

    // compilarea; o greseala in scss nu opreste serverul
    try {
        let rezultat = sass.compile(caleScss, {
            quietDeps: true,
            silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"]
        });
        fs.writeFileSync(caleCss, rezultat.css);
    }
    catch (eroare) {
        console.error("Eroare la compilarea fisierului", caleScss, eroare.message);
    }
}

// la pornirea serverului: toate fisierele scss se compileaza
let vFisiereScss = fs.readdirSync(obGlobal.folderScss);
for (let numeFis of vFisiereScss) {
    if (path.extname(numeFis) == ".scss" && !numeFis.startsWith("_")) {
        compileazaScss(numeFis);
    }
}

// pe parcurs: la modificarea sau crearea unui scss, acesta se recompileaza
fs.watch(obGlobal.folderScss, function (eveniment, numeFis) {
    if (numeFis && path.extname(numeFis) == ".scss" && !numeFis.startsWith("_")) {
        let caleCompleta = path.join(obGlobal.folderScss, numeFis);
        if (fs.existsSync(caleCompleta)) {
            compileazaScss(caleCompleta);
        }
    }
});

// citeste erori.json si pune datele in obGlobal.obErori, cu calea completa a fiecarei imagini
// (path.posix.join lipeste caile cu "/", ca la URL-uri, si pe Windows)
function initErori() {
    let continut = fs.readFileSync(path.join(__dirname, "resurse/json/erori.json")).toString("utf-8");
    obGlobal.obErori = JSON.parse(continut);

    let eroareDefault = obGlobal.obErori.eroare_default;
    eroareDefault.imagine = path.posix.join(obGlobal.obErori.cale_baza, eroareDefault.imagine);
    for (let eroare of obGlobal.obErori.info_erori) {
        eroare.imagine = path.posix.join(obGlobal.obErori.cale_baza, eroare.imagine);
    }
}
initErori();

// [E5-galerie-statica] citeste galerie.json si pune datele in obGlobal.obImagini
function initImagini() {
    let continut = fs.readFileSync(path.join(__dirname, "resurse/json/galerie.json")).toString("utf-8");
    obGlobal.obImagini = JSON.parse(continut);
}
initImagini();

// dimensiunile imaginilor din galerie (latime, inaltime): toate au aceeasi forma, 3:2
const dimensiuniGalerie = {
    mare: [450, 300],
    mediu: [360, 240],
    mic: [300, 200],
    animata: [600, 400],   // [E5-galerie-animata]
    produs: [240, 160]     // [E6-format-entitati] imaginile mici din pagina de produse
};

// calea (URL-ul) unei imagini din galerie la o anumita dimensiune; daca fisierul nu exista inca, il genereaza cu sharp
async function caleImagineGalerie(imag, dimensiune) {
    let caleGalerie = obGlobal.obImagini.cale_galerie;
    let numeFis = path.parse(imag.cale_relativa).name;   // "zi-1.jpg" -> "zi-1"
    let caleRelativa = path.posix.join(caleGalerie, dimensiune, numeFis + ".webp");
    let caleAbsoluta = path.join(__dirname, caleRelativa);
    if (!fs.existsSync(caleAbsoluta)) {
        fs.mkdirSync(path.dirname(caleAbsoluta), { recursive: true });
        let [latime, inaltime] = dimensiuniGalerie[dimensiune];
        // decupare si redimensionare: toate imaginile ajung la aceeasi marime
        await sharp(path.join(__dirname, caleGalerie, imag.cale_relativa))
            .resize(latime, inaltime, { fit: "cover" })
            .toFile(caleAbsoluta);
    }
    return "/" + caleRelativa;
}

// imaginile pentru momentul curent al zilei, cu variantele mare / mediu / mic (generate cu sharp daca lipsesc)
async function imaginiGalerie() {
    let dataCurenta = new Date();   // pentru test: new Date("2026-12-20T22:00:00")
    let ora = dataCurenta.getHours();
    let timp;
    if (ora >= 5 && ora < 12) {
        timp = "dimineata";
    }
    else if (ora >= 12 && ora < 20) {
        timp = "zi";
    }
    else {
        timp = "noapte";
    }

    // doar imaginile momentului curent, trunchiate la un numar divizibil cu 3
    let vImagini = obGlobal.obImagini.imagini.filter(function (imag) {
        return imag.timp == timp;
    });
    vImagini = vImagini.slice(0, vImagini.length - vImagini.length % 3);

    let rezultat = [];
    for (let imag of vImagini) {
        let imagGalerie = { ...imag };
        for (let dimensiune of ["mare", "mediu", "mic"]) {
            imagGalerie["fisier_" + dimensiune] = await caleImagineGalerie(imag, dimensiune);
        }
        rezultat.push(imagGalerie);
    }
    return { imagini: rezultat, momentZi: timp };
}

// [E5-galerie-animata] un numar aleator de imagini (2, 4, 8 sau 16) si CSS-ul generat din SASS pentru acel numar
async function galerieAnimata() {
    let putere = Math.floor(Math.random() * 4) + 1;   // 1, 2, 3 sau 4
    let nrImagini = 2 ** putere;                      // 2, 4, 8 sau 16

    // primele nrImagini imagini cu indice par din JSON (0, 2, 4, ...), deci toate distincte
    let vImagini = obGlobal.obImagini.imagini.filter(function (imag, indice) {
        return indice % 2 == 0;
    }).slice(0, nrImagini);

    let imagini = [];
    for (let imag of vImagini) {
        let imagGalerie = { ...imag };
        imagGalerie.fisier = await caleImagineGalerie(imag, "animata");
        imagini.push(imagGalerie);
    }

    // SASS-ul galeriei primeste numarul de imagini ca variabila, iar node il compileaza in CSS
    let continutScss = fs.readFileSync(path.join(obGlobal.folderScss, "_galerie-animata.scss")).toString("utf-8");
    let rezultat = sass.compileString("$nr-imagini: " + nrImagini + ";\n" + continutScss);
    let numeCss = "galerie-animata-" + nrImagini + ".css";
    let folderCssGalerie = path.join(obGlobal.folderCss, "galerie-animata");
    if (!fs.existsSync(folderCssGalerie)) {
        fs.mkdirSync(folderCssGalerie, { recursive: true });
    }
    fs.writeFileSync(path.join(folderCssGalerie, numeCss), rezultat.css);

    return {
        imaginiAnimate: imagini,
        nrImagini: nrImagini,
        cssGalerieAnimata: "/resurse/css/galerie-animata/" + numeCss
    };
}

// afiseaza pagina de eroare; titlul, textul si imaginea date ca argumente au prioritate fata de JSON
function afisareEroare(res, identificator, titlu, text, imagine) {
    let eroare = obGlobal.obErori.info_erori.find(function (elem) {
        return elem.identificator == identificator;
    });
    if (!eroare) {
        eroare = obGlobal.obErori.eroare_default;
    }
    else if (eroare.status) {
        res.status(eroare.identificator);
    }
    res.render("pagini/eroare", {
        titlu: titlu || eroare.titlu,
        text: text || eroare.text,
        imagine: imagine || eroare.imagine
    });
}

// folderul static: fisierele din resurse sunt trimise asa cum sunt
app.use("/resurse", express.static(path.join(__dirname, "resurse")));
// [E7-bootstrap-js] scriptul Bootstrap (pentru acordeon), luat direct din pachetul instalat
app.use("/bootstrap", express.static(path.join(__dirname, "node_modules/bootstrap/dist/js")));

// [E8-utilizatori] pozele utilizatorilor
app.use("/poze_uploadate", express.static(path.join(__dirname, "poze_uploadate")));

// [E8-bonus-mentenanta] daca in optiuni-server.json "mentenanta" e true, orice pagina e inlocuita cu un anunt
app.use(function (req, res, next) {
    let optiuni = { mentenanta: false };
    try {
        optiuni = JSON.parse(fs.readFileSync(path.join(__dirname, "optiuni-server.json")).toString("utf-8"));
    }
    catch (eroare) {
        console.error("Eroare la citirea optiuni-server.json:", eroare.message);
    }
    req.optiuni = optiuni;
    if (optiuni.mentenanta === true) {
        res.status(503).render("conturi/mentenanta");
        return;
    }
    next();
});

// IP-ul utilizatorului, disponibil in toate paginile (res.locals)
app.use(function (req, res, next) {
    res.locals.ip = req.ip;
    next();
});

// [E7-accesbd] conexiunea la baza de date PostgreSQL, prin unica instanta a clasei AccesBD
const client = AccesBD.getInstanta().client;

// [E8-utilizatori] sesiunea: browserul tine doar un id intr-un cookie, datele raman pe server
app.use(session({
    secret: crypto.randomBytes(32).toString("hex"),   // semneaza cookie-ul; altul la fiecare pornire a serverului
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax" }   // JavaScript nu-l poate citi; nu se trimite din formularele altor site-uri
}));

// datele din formularele simple (fara fisiere) ajung in req.body
app.use(express.urlencoded({ extended: false }));

// [E8-utilizatori] utilizatorul logat se citeste din tabel la fiecare cerere, deci cu datele si rolul la zi
app.locals.Drepturi = Drepturi;
app.use(async function (req, res, next) {
    req.utilizator = null;
    if (req.session.username) {
        try {
            req.utilizator = await Utilizator.getUtilizDupaUsernameAsync(req.session.username);
        }
        catch (eroare) {
            console.error("Eroare la citirea utilizatorului logat:", eroare.message);
        }
    }

    // [E8-bonus-expirare] sesiunea expira dupa minute_sesiune (din optiuni-server.json) fara activitate
    if (req.utilizator) {
        let inactiv = Date.now() - req.session.ultimaActivitate;
        if (!req.utilizator.ramane_logat && inactiv > (req.optiuni.minute_sesiune || 10) * 60 * 1000) {
            req.utilizator = null;
            delete req.session.username;
            req.session.mesajEroare = "Sesiunea a expirat. Va rugam sa va logati din nou.";
        }
        else {
            req.session.ultimaActivitate = Date.now();
            // cine a bifat in profil "ramai logat" ramane logat 30 de zile, chiar daca inchide browserul
            req.session.cookie.maxAge = req.utilizator.ramane_logat ? 30 * 24 * 60 * 60 * 1000 : null;
        }
    }
    res.locals.utilizator = req.utilizator;

    // mesajele lasate de cererea anterioara (de exemplu "Parola gresita") se afiseaza o singura data
    res.locals.mesaj = req.session.mesaj;
    res.locals.mesajEroare = req.session.mesajEroare;
    if (req.method == "GET") {
        delete req.session.mesaj;
        delete req.session.mesajEroare;
    }
    next();
});

// [E8-online] fiecare pagina ceruta se noteaza in tabelul accesari
app.use(async function (req, res, next) {
    if (req.method == "GET" && req.path != "/favicon.ico") {
        // linkurile din mailuri contin un cod secret, deci din ele se noteaza doar inceputul
        let pagina = req.path.replace(/^\/(confirmare_mail|resetare)\/.*/, "/$1");
        try {
            await client.query("INSERT INTO accesari (ip, user_id, pagina) VALUES ($1, $2, $3)",
                [req.ip, req.utilizator ? req.utilizator.id : null, pagina.slice(0, 500)]);
        }
        catch (eroare) {
            console.error("Eroare la salvarea accesarii:", eroare.message);
        }
    }
    next();
});

// [E8-online] accesarile mai vechi de o zi se sterg la pornire si apoi la fiecare ora
function stergeAccesariVechi() {
    AccesBD.getInstanta().delete({ tabel: "accesari", conditii: ["data_accesare < now() - interval '1 day'"] }, function (err) {
        if (err) {
            console.error("Eroare la stergerea accesarilor vechi:", err.message);
        }
    });
}
stergeAccesariVechi();
setInterval(stergeAccesariVechi, 60 * 60 * 1000);

// [E8-online] utilizatorii cu activitate in ultimele 7 minute, alfabetic, cu vechimea in zile
async function utilizatoriOnline() {
    try {
        let rezultat = await client.query(
            `SELECT username, prenume, EXTRACT(DAY FROM now() - data_adaugare)::int AS zile
             FROM utilizatori
             WHERE id IN (SELECT user_id FROM accesari WHERE data_accesare > now() - interval '7 minutes')
             ORDER BY username`);
        return rezultat.rows;
    }
    catch (eroare) {
        console.error("Eroare la utilizatorii online:", eroare.message);
        return [];
    }
}

// [E8-statistici] cifrele de pe prima pagina; accesarile se pastreaza doar o zi, deci vizitele sunt din ultimele 24 de ore
async function statisticiSite() {
    try {
        let cifre = await client.query(
            `SELECT (SELECT count(*) FROM produse) AS produse,
                    (SELECT count(*) FROM utilizatori WHERE confirmat_mail) AS utilizatori,
                    (SELECT count(*) FROM accesari WHERE data_accesare > now() - interval '1 day') AS vizite`);
        // paginile de produs au adresa /produs/[id], deci accesarile se pot lega de tabelul produse
        let celMaiVazut = await client.query(
            `SELECT produse.id, produse.nume, count(*) AS vizite
             FROM produse JOIN accesari ON accesari.pagina = '/produs/' || produse.id
             WHERE accesari.data_accesare > now() - interval '1 day'
             GROUP BY produse.id, produse.nume
             ORDER BY vizite DESC, produse.nume
             LIMIT 1`);
        return { ...cifre.rows[0], celMaiVazut: celMaiVazut.rows[0] || null };
    }
    catch (eroare) {
        console.error("Eroare la statistici:", eroare.message);
        return null;
    }
}

// [E6-format-entitati] valorile enumeratiei categoriilor, citite o singura data din baza de date (pentru meniu)
obGlobal.categoriiProduse = [];
async function initProduse() {
    let rezultat = await client.query("SELECT unnest(enum_range(NULL::categorii_ceai)) AS categorie");
    obGlobal.categoriiProduse = rezultat.rows.map(function (rand) {
        return rand.categorie;
    });
}
initProduse().catch(function (eroare) {
    console.error("Nu am putut citi categoriile de produse:", eroare.message);
});

// [E6-format-entitati] numele unei categorii pentru afisare: "ceai_de_plante" -> "ceai de plante"
function numeCategorie(categorie) {
    return categorie.replaceAll("_", " ");
}

// [E6-format-entitati] data in formatul cerut: 15-Septembrie-2018 [Sambata]
const luni = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const zileSaptamana = ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata"];
function formatareData(data) {
    return data.getDate() + "-" + luni[data.getMonth()] + "-" + data.getFullYear() + " [" + zileSaptamana[data.getDay()] + "]";
}

// data pentru atributul datetime al tagului time: 2018-09-15
function dataIso(data) {
    let luna = String(data.getMonth() + 1).padStart(2, "0");
    let zi = String(data.getDate()).padStart(2, "0");
    return data.getFullYear() + "-" + luna + "-" + zi;
}

// functiile sunt disponibile in toate fisierele ejs
app.locals.numeCategorie = numeCategorie;
app.locals.formatareData = formatareData;
app.locals.dataIso = dataIso;

// [E6-format-entitati] categoriile din meniu, disponibile in toate paginile (res.locals)
app.use(function (req, res, next) {
    res.locals.categoriiProduse = obGlobal.categoriiProduse;
    next();
});

// faviconul, cerut uneori de browser direct de la server
app.get("/favicon.ico", function (req, res) {
    res.sendFile(path.join(__dirname, "resurse/ico/favicon.ico"));
});

// prima pagina, accesibila pe 3 cai
app.get(["/", "/index", "/home"], async function (req, res) {
    let galerie = await imaginiGalerie();
    // [E8-bonus-ultima-logare] cat timp a trecut de la logarea dinaintea celei curente
    let anterioara = req.utilizator && req.session.logareAnterioara;
    res.locals.deLaUltimaLogare = anterioara ? timpTrecut(new Date(anterioara)) : null;
    res.render("pagini/index", { ...galerie, online: await utilizatoriOnline(), statistici: await statisticiSite() });
});

// [E5-galerie-statica] pagina dedicata galeriei
app.get("/galerie-statica", async function (req, res) {
    let galerie = await imaginiGalerie();
    res.render("pagini/galerie-statica", galerie);
});

// [E5-galerie-animata] pagina galeriei animate; la fiecare incarcare, alt numar de imagini
app.get("/galerie-animata", async function (req, res) {
    let galerie = await galerieAnimata();
    res.render("pagini/galerie-animata", galerie);
});

// [E6-format-entitati] pagina de produse: toate, sau doar o categorie (/produse?tip=ceai_verde); filtrarea pe categorie se face pe server
app.get("/produse", async function (req, res) {
    try {
        let tip = req.query.tip;
        let rezultat;
        if (tip && !obGlobal.categoriiProduse.includes(tip)) {
            afisareEroare(res, 404);   // categorie care nu exista in enumeratie
            return;
        }
        if (tip) {
            // valoarea vine de la utilizator, deci se trimite ca parametru ($1), nu lipita in textul comenzii
            rezultat = await client.query("SELECT * FROM produse WHERE categorie = $1 ORDER BY id", [tip]);
        }
        else {
            tip = null;
            rezultat = await client.query("SELECT * FROM produse ORDER BY id");
        }

        // imaginile produselor, toate la aceeasi dimensiune (generate cu sharp, ca la galerie)
        for (let produs of rezultat.rows) {
            produs.fisierImagine = await caleImagineGalerie({ cale_relativa: produs.imagine }, "produs");
        }

        // [E6-bonus-1] valorile pentru inputurile de filtrare, luate din tot tabelul
        let preturi = await client.query("SELECT MIN(pret) AS minim, MAX(pret) AS maxim FROM produse");
        let tari = await client.query("SELECT DISTINCT tara_origine FROM produse ORDER BY tara_origine");
        let forme = await client.query("SELECT unnest(enum_range(NULL::forme_ceai)) AS forma");
        let ani = await client.query("SELECT DISTINCT EXTRACT(YEAR FROM data_adaugare)::int AS an FROM produse ORDER BY an");
        let ingrediente = await client.query("SELECT DISTINCT unnest(ingrediente) AS ingredient FROM produse ORDER BY ingredient");

        // [E6-bonus-14] cel mai mic pret din fiecare categorie
        let minimeCategorii = await client.query("SELECT categorie, MIN(pret) AS pret_minim FROM produse GROUP BY categorie");
        let pretMinim = {};
        for (let rand of minimeCategorii.rows) {
            pretMinim[rand.categorie] = parseFloat(rand.pret_minim);
        }

        res.render("pagini/produse", {
            produse: rezultat.rows,
            tipCurent: tip,
            pretMinimCategorie: pretMinim,
            optiuni: {
                pretMinim: Math.floor(parseFloat(preturi.rows[0].minim)),
                pretMaxim: Math.ceil(parseFloat(preturi.rows[0].maxim)),
                tari: tari.rows.map(function (rand) { return rand.tara_origine; }),
                forme: forme.rows.map(function (rand) { return rand.forma; }),
                ani: ani.rows.map(function (rand) { return rand.an; }),
                ingrediente: ingrediente.rows.map(function (rand) { return rand.ingredient; })
            }
        });
    }
    catch (eroare) {
        console.error("Eroare la pagina de produse:", eroare.message);
        afisareEroare(res);
    }
});

// [E6-format-entitati] pagina unui singur produs, generata din datele lui (trimise prin locals)
app.get("/produs/:id", async function (req, res) {
    try {
        let id = req.params.id;
        if (!/^[0-9]{1,9}$/.test(id)) {   // id-ul trebuie sa fie un numar
            afisareEroare(res, 404);
            return;
        }
        let rezultat = await client.query("SELECT * FROM produse WHERE id = $1", [id]);
        if (rezultat.rows.length == 0) {
            afisareEroare(res, 404);
            return;
        }
        res.render("pagini/produs", { produs: rezultat.rows[0] });
    }
    catch (eroare) {
        console.error("Eroare la pagina produsului:", eroare.message);
        afisareEroare(res);
    }
});

// [E8-utilizatori] [E8-administrare] rutele din folderul rute
app.use(ruteUtilizatori(afisareEroare));
app.use(ruteAdministrare(afisareEroare));

// orice alta cerere: /pagina -> views/pagini/pagina.ejs (trebuie sa fie ultimul app.get)
app.get("/*pagina", function (req, res) {
    if (path.extname(req.path) == ".ejs") {
        afisareEroare(res, 400);   // fisierele .ejs nu se trimit direct
    }
    else if (req.path.startsWith("/resurse") && path.extname(req.path) == "") {
        afisareEroare(res, 403);   // folder din resurse, fara fisier
    }
    else {
        res.render("pagini" + req.path, function (eroare, rezultatRandare) {
            if (eroare) {
                if (eroare.message.startsWith("Failed to lookup view")) {
                    afisareEroare(res, 404);   // nu exista pagina.ejs
                }
                else {
                    afisareEroare(res);   // alta eroare: pagina generica
                }
            }
            else {
                res.send(rezultatRandare);
            }
        });
    }
});

app.listen(8080, function () {
    console.log("Serverul a pornit: http://localhost:8080");
});
