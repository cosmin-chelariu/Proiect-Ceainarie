// [E4-node] serverul site-ului, cu Express si EJS
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// paginile se genereaza din fisiere .ejs aflate in folderul views
app.set("view engine", "ejs");

// obiectul global, cu datele incarcate in memorie
obGlobal = {
    obErori: null
};

console.log("Folderul fisierului index.js (__dirname):", __dirname);
console.log("Calea fisierului index.js (__filename):", __filename);
console.log("Folderul de lucru (process.cwd()):", process.cwd());

// folderele pe care le genereaza aplicatia; daca nu exista, sunt create
const vect_foldere = ["temp"];
for (let folder of vect_foldere) {
    let caleFolder = path.join(__dirname, folder);
    if (!fs.existsSync(caleFolder)) {
        fs.mkdirSync(caleFolder);
    }
}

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
app.get(["/", "/index", "/home"], function (req, res) {
    res.render("pagini/index");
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
