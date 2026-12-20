// [E4-node] serverul site-ului, cu Express si EJS
const express = require("express");
const path = require("path");
const fs = require("fs");
const sass = require("sass");
const sharp = require("sharp");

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
const vect_foldere = ["temp", "backup"];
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
    mic: [300, 200]
};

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

    let caleGalerie = obGlobal.obImagini.cale_galerie;
    let rezultat = [];
    for (let imag of vImagini) {
        let numeFis = path.parse(imag.cale_relativa).name;   // "zi-1.jpg" -> "zi-1"
        let imagGalerie = { ...imag };
        for (let dimensiune in dimensiuniGalerie) {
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
            imagGalerie["fisier_" + dimensiune] = "/" + caleRelativa;
        }
        rezultat.push(imagGalerie);
    }
    return { imagini: rezultat, momentZi: timp };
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

// IP-ul utilizatorului, disponibil in toate paginile (res.locals)
app.use(function (req, res, next) {
    res.locals.ip = req.ip;
    next();
});

// faviconul, cerut uneori de browser direct de la server
app.get("/favicon.ico", function (req, res) {
    res.sendFile(path.join(__dirname, "resurse/ico/favicon.ico"));
});

// prima pagina, accesibila pe 3 cai
app.get(["/", "/index", "/home"], async function (req, res) {
    let galerie = await imaginiGalerie();
    res.render("pagini/index", galerie);
});

// [E5-galerie-statica] pagina dedicata galeriei
app.get("/galerie-statica", async function (req, res) {
    let galerie = await imaginiGalerie();
    res.render("pagini/galerie-statica", galerie);
});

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
