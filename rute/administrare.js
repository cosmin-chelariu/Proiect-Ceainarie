// [E8-administrare] paginile pentru administratori: lista de utilizatori si produsele
const express = require("express");
const fs = require("fs");
const path = require("path");
const AccesBD = require("../module_proprii/accesbd.js");
const Utilizator = require("../module_proprii/utilizator.js");
const Drepturi = require("../module_proprii/drepturi.js");
const formulare = require("../module_proprii/formulare.js");

const folderGalerie = path.join(__dirname, "../resurse/imagini/galerie");

/**
 * Valorile permise pentru campurile care se aleg dintr-o lista.
 * @returns {Promise<{categorii: string[], forme: string[], imagini: string[]}>}
 */
async function optiuniProdus() {
    let client = AccesBD.getInstanta().client;
    let categorii = await client.query("SELECT unnest(enum_range(NULL::categorii_ceai)) AS valoare");
    let forme = await client.query("SELECT unnest(enum_range(NULL::forme_ceai)) AS valoare");
    return {
        categorii: categorii.rows.map(function (rand) { return rand.valoare; }),
        forme: forme.rows.map(function (rand) { return rand.valoare; }),
        imagini: fs.readdirSync(folderGalerie).filter(function (fis) { return /\.(jpe?g|png|webp)$/i.test(fis); })
    };
}

/**
 * Transforma si verifica datele din formularul unui produs.
 * @param {Object<string, string>} corp campurile formularului
 * @param {{categorii: string[], forme: string[], imagini: string[]}} optiuni
 * @returns {{produs: object, probleme: string[]}}
 */
function produsDinFormular(corp, optiuni) {
    let probleme = [];
    let text = function (nume) {
        return typeof corp[nume] == "string" ? corp[nume].trim() : "";
    };
    /** numar intreg intre limite; gol = null */
    let intreg = function (nume, eticheta, minim, maxim) {
        if (text(nume) == "") {
            return null;
        }
        let valoare = Number(text(nume));
        if (!Number.isInteger(valoare) || valoare < minim || valoare > maxim) {
            probleme.push(eticheta + " trebuie sa fie un numar intreg intre " + minim + " si " + maxim + ".");
        }
        return valoare;
    };
    let produs = {
        nume: text("nume"),
        descriere: text("descriere"),
        imagine: text("imagine"),
        categorie: text("categorie"),
        forma: text("forma"),
        pret: Number(text("pret")),
        gramaj: intreg("gramaj", "Gramajul", 1, 100000),
        tara_origine: text("tara_origine"),
        ingrediente: text("ingrediente").split(",").map(function (ing) { return ing.trim(); }).filter(function (ing) { return ing != ""; }),
        bio: corp.bio == "da",
        temperatura_apa: intreg("temperatura_apa", "Temperatura apei", 0, 100),
        timp_infuzare: intreg("timp_infuzare", "Timpul de infuzare", 1, 600)
    };
    if (produs.nume == "" || produs.nume.length > 50) {
        probleme.push("Numele este obligatoriu si are cel mult 50 de caractere.");
    }
    if (produs.tara_origine == "" || produs.tara_origine.length > 30) {
        probleme.push("Tara de origine este obligatorie si are cel mult 30 de caractere.");
    }
    if (text("pret") == "" || !(produs.pret >= 0 && produs.pret < 1000000)) {
        probleme.push("Pretul trebuie sa fie un numar pozitiv.");
    }
    if (produs.gramaj === null) {
        probleme.push("Gramajul este obligatoriu.");
    }
    if (!optiuni.categorii.includes(produs.categorie) || !optiuni.forme.includes(produs.forma) || !optiuni.imagini.includes(produs.imagine)) {
        probleme.push("Alegeti categoria, forma si imaginea din liste.");
    }
    return { produs: produs, probleme: probleme };
}

/**
 * Creeaza rutele de administrare.
 * @param {function} afisareEroare functia din index.js care afiseaza pagina de eroare
 * @returns {import("express").Router}
 */
function ruteAdministrare(afisareEroare) {
    const router = express.Router();

    /**
     * Middleware: lasa sa treaca doar utilizatorii logati care au dreptul cerut.
     * @param {symbol} drept o valoare din drepturi.js
     */
    function cereDreptul(drept) {
        return function (req, res, next) {
            if (!req.utilizator || !req.utilizator.areDreptul(drept)) {
                afisareEroare(res, 403, "Acces interzis", "Nu aveti dreptul sa accesati aceasta pagina.");
                return;
            }
            next();
        };
    }

    /** Raspunsul comun cand o ruta de administrare da eroare. */
    function eroareServer(res, eroare) {
        console.error("Eroare la administrare:", eroare.message);
        afisareEroare(res);
    }

    // ---------------- utilizatorii ----------------

    router.get("/utilizatori", cereDreptul(Drepturi.administrareUtilizatori), async function (req, res) {
        try {
            let lista = await Utilizator.cautaAsync({});
            // toti, in afara de cel logat
            lista = lista.filter(function (u) { return u.id != req.utilizator.id; });
            lista.sort(function (a, b) { return a.username.localeCompare(b.username); });
            res.render("conturi/utilizatori", { lista: lista });
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    });

    router.post("/resetare-parola", cereDreptul(Drepturi.administrareUtilizatori), async function (req, res) {
        try {
            let id = Number(req.body && req.body.id);
            let utiliz = Number.isInteger(id) ? (await Utilizator.cautaAsync({ id: id }))[0] : null;
            if (!utiliz) {
                afisareEroare(res, 404);
                return;
            }
            // [E8-bonus-fetch] cererile facute cu fetch primesc JSON, formularul obisnuit primeste pagina
            let raspunde = function (ok, mesaj) {
                if (req.accepts(["html", "json"]) == "json") {
                    res.json({ ok: ok, mesaj: mesaj });
                    return;
                }
                req.session[ok ? "mesaj" : "mesajEroare"] = mesaj;
                res.redirect("/utilizatori");
            };
            let vechi = { parola: utiliz.parola, salt: utiliz.salt };
            // 7 litere mari si mici, cum cere enuntul; e o parola temporara, deci nu trece prin verificarea formatului
            let parolaNoua = formulare.sirAleator("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", 7);
            utiliz.seteazaParola(parolaNoua, false);
            await utiliz.modifica({ parola: utiliz.parola, salt: utiliz.salt });
            try {
                let mesaj = "Ne-am gândit că numa bine ai reușit să-ți reții în sfârșit parola așa că am schimbat-o într-una nouă: ";
                await utiliz.trimiteMail("Parola noua", mesaj + parolaNoua, "<p>" + mesaj + "<b>" + parolaNoua + "</b></p>");
                raspunde(true, "Parola utilizatorului " + utiliz.username + " a fost resetata si trimisa pe mail.");
            }
            catch (eroare) {
                // fara mail, utilizatorul nu ar afla parola noua: ramane cea veche
                console.error("Eroare la mailul cu parola noua:", eroare.message);
                await utiliz.modifica(vechi);
                raspunde(false, "Mailul nu a putut fi trimis, deci parola a ramas neschimbata.");
            }
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    });

    // ---------------- produsele ----------------

    router.get("/administrare", cereDreptul(Drepturi.modificareProduse), async function (req, res) {
        try {
            let client = AccesBD.getInstanta().client;
            let rezultat = await client.query("SELECT id, nume, categorie, forma, pret FROM produse ORDER BY nume");
            res.render("conturi/administrare", { produse: rezultat.rows });
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    });

    // acelasi formular pentru adaugare (/administrare/produs) si modificare (/administrare/produs/5)
    router.get("/administrare/produs{/:id}", cereDreptul(Drepturi.modificareProduse), async function (req, res) {
        try {
            let produs = {};
            if (req.params.id) {
                produs = await cautaProdus(req.params.id);
                if (!produs) {
                    afisareEroare(res, 404);
                    return;
                }
            }
            res.render("conturi/formular-produs", { idProdus: produs.id || null, valori: { ...produs, bio: produs.bio ? "da" : "" }, optiuni: await optiuniProdus(), probleme: [] });
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    });

    /**
     * @param {string} id id-ul din adresa paginii
     * @returns {Promise<object | null>} produsul, sau null daca nu exista
     */
    async function cautaProdus(id) {
        if (!/^[0-9]{1,9}$/.test(id)) {
            return null;
        }
        let rezultat = await AccesBD.getInstanta().selectAsync({ tabel: "produse", conditii: [{ camp: "id", valoare: id }] });
        return rezultat.rows[0] || null;
    }

    /** Salveaza un produs nou (id null) sau modificat, apoi revine la lista. */
    async function salveazaProdus(req, res, id) {
        try {
            let optiuni = await optiuniProdus();
            let { produs, probleme } = produsDinFormular(req.body || {}, optiuni);
            let reafiseaza = function (motive) {
                res.status(400).render("conturi/formular-produs", { idProdus: id, valori: req.body || {}, optiuni: optiuni, probleme: motive });
            };
            if (probleme.length > 0) {
                reafiseaza(probleme);
                return;
            }
            let comanda = { tabel: "produse", campuri: Object.keys(produs), valori: Object.values(produs) };
            let dupaSalvare = function (err) {
                if (err && err.code == "23505") {
                    reafiseaza(["Exista deja un produs cu acest nume."]);
                }
                else if (err) {
                    eroareServer(res, err);
                }
                else {
                    req.session.mesaj = "Produsul " + produs.nume + " a fost salvat.";
                    res.redirect("/administrare");
                }
            };
            if (id) {
                AccesBD.getInstanta().update({ ...comanda, conditii: [{ camp: "id", valoare: id }] }, dupaSalvare);
            }
            else {
                AccesBD.getInstanta().insert(comanda, dupaSalvare);
            }
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    }

    router.post("/administrare/produs", cereDreptul(Drepturi.adaugareProduse), function (req, res) {
        salveazaProdus(req, res, null);
    });

    router.post("/administrare/produs/:id", cereDreptul(Drepturi.modificareProduse), async function (req, res) {
        try {
            let produs = await cautaProdus(req.params.id);
            if (!produs) {
                afisareEroare(res, 404);
                return;
            }
            await salveazaProdus(req, res, produs.id);
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    });

    router.post("/administrare/stergere/:id", cereDreptul(Drepturi.stergereProduse), async function (req, res) {
        try {
            let produs = await cautaProdus(req.params.id);
            if (!produs) {
                afisareEroare(res, 404);
                return;
            }
            AccesBD.getInstanta().delete({ tabel: "produse", conditii: [{ camp: "id", valoare: produs.id }] }, function (err) {
                if (err) {
                    eroareServer(res, err);
                    return;
                }
                req.session.mesaj = "Produsul " + produs.nume + " a fost sters.";
                res.redirect("/administrare");
            });
        }
        catch (eroare) {
            eroareServer(res, eroare);
        }
    });

    return router;
}

module.exports = ruteAdministrare;
