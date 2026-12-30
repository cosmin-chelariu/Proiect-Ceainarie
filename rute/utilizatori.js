// [E8-utilizatori] inregistrare, confirmarea mailului, login, logout, profil, stergerea contului
const express = require("express");
const Utilizator = require("../module_proprii/utilizator.js");
const formulare = require("../module_proprii/formulare.js");
const blocare = require("../module_proprii/blocare.js");
const crypto = require("crypto");

const numeSite = "Ceainaria Frunza Verde";
// adresa site-ului, folosita in linkurile din e-mailuri
const numeDomeniu = "http://localhost:8080";

/**
 * Ia din formular datele care apar si la inregistrare, si in profil.
 * @param {Object<string, string>} campuri
 * @returns {{date: object, probleme: string[]}} datele pentru clasa Utilizator si ce nu e bine la ele
 */
function dateDinFormular(campuri) {
    let probleme = [];
    let text = function (nume) {
        return (campuri[nume] || "").trim();
    };
    let date = {
        nume: text("nume"),
        prenume: text("prenume"),
        email: text("email"),
        data_nasterii: text("data_nasterii") || null,
        ocupatie: text("ocupatie") || null,
        culoare_chat: text("culoare_chat") || "black",
        tema_site: campuri.tema_site == "dark" ? "dark" : "light"
    };
    for (let camp of ["nume", "prenume", "email"]) {
        if (date[camp] == "") {
            probleme.push("Campul " + camp + " este obligatoriu.");
        }
    }
    if (date.data_nasterii && !formulare.verificaDataNasterii(date.data_nasterii)) {
        probleme.push("Data nasterii nu este corecta.");
    }
    if (date.ocupatie && date.ocupatie.length > 100) {
        probleme.push("Ocupatia poate avea cel mult 100 de caractere.");
    }
    if (!/^(#[0-9a-fA-F]{6}|black)$/.test(date.culoare_chat)) {
        probleme.push("Culoarea pentru chat nu este corecta.");
    }
    return { date: date, probleme: probleme };
}

/**
 * Motivele pentru care o operatie a fost respinsa, ca lista de afisat in pagina.
 * @param {Error} eroare
 * @returns {string[]}
 */
function listaProbleme(eroare) {
    if (eroare.probleme) {
        return eroare.probleme;
    }
    if (eroare.httpCode == 413 || eroare.code == 1009 || eroare.code == 1016) {
        return ["Poza poate avea cel mult 5 MB."];
    }
    if (eroare.severity) {
        // eroare de la baza de date: detaliile raman in consola serverului
        console.error("Eroare la baza de date:", eroare.message);
        return ["A aparut o problema la salvare. Incercati din nou."];
    }
    return [eroare.message];
}

/**
 * [E8-bonus-blocare] Mailul primit de utilizator cand loginul lui a fost blocat; nu intarzie raspunsul.
 * @param {Utilizator} utiliz
 */
function trimiteAvertizare(utiliz) {
    let mesaj = "Cineva a gresit de mai multe ori parola contului tau de pe " + numeSite + ", asa ca loginul a fost blocat o ora.";
    let link = numeDomeniu + "/parola-uitata";
    utiliz.trimiteMail(
        "Avertizare: login blocat",
        mesaj + " Daca nu mai stii parola, o poti reseta aici: " + link,
        "<p>" + mesaj + "</p><p>Daca nu mai stii parola, <a href='" + link + "'>o poti reseta</a>.</p>"
    ).catch(function (eroare) {
        console.error("Eroare la mailul de avertizare:", eroare.message);
    });
}

/**
 * Creeaza rutele pentru utilizatori.
 * @param {function} afisareEroare functia din index.js care afiseaza pagina de eroare
 * @returns {import("express").Router}
 */
function ruteUtilizatori(afisareEroare) {
    const router = express.Router();

    /** Middleware: lasa sa treaca doar utilizatorii logati. */
    function doarLogat(req, res, next) {
        if (!req.utilizator) {
            afisareEroare(res, 403, "Nu sunteti logat", "Pentru aceasta pagina trebuie sa va logati.");
            return;
        }
        next();
    }

    // ---------------- inregistrarea ----------------

    router.get("/inregistrare", function (req, res) {
        res.render("conturi/inregistrare", { valori: {}, probleme: [] });
    });

    router.post("/inregistrare", async function (req, res) {
        let campuri = {}, poza = null, utilizNou = null, sugestii = [];
        try {
            ({ campuri, poza } = await formulare.citesteFormular(req));
            let { date, probleme } = dateDinFormular(campuri);
            let username = (campuri.username || "").trim();
            utilizNou = new Utilizator({ ...date, username: username });

            // validarile: cele din clasa Utilizator, plus parola; se strang toate, ca utilizatorul sa le vada odata
            if (!campuri.parola) {
                probleme.push("Campul parola este obligatoriu.");
            }
            else {
                try {
                    utilizNou.seteazaParola(campuri.parola);
                }
                catch (eroare) {
                    probleme.push(eroare.message);
                }
            }
            probleme.push(...utilizNou.problemeDate().filter(function (p) { return !p.startsWith("Parola"); }));
            if (utilizNou.verificaUsername() && await Utilizator.getUtilizDupaUsernameAsync(username)) {
                probleme.push("Username-ul " + username + " exista deja.");
                sugestii = await Utilizator.sugestiiUsername(username);
            }
            let imagine = null;
            if (poza) {
                try {
                    imagine = await formulare.pregatestePoza(poza);
                }
                catch (eroare) {
                    probleme.push(eroare.message);
                }
            }
            if (probleme.length > 0) {
                res.status(400).render("conturi/inregistrare", { valori: campuri, probleme: probleme, sugestii: sugestii });
                return;
            }

            await utilizNou.salvareUtilizator();
            try {
                await utilizNou.modifica({
                    cod: formulare.genereazaToken(utilizNou.data_adaugare),
                    imagine: imagine ? formulare.salveazaPoza(utilizNou.id, imagine) : null
                });
                let link = numeDomeniu + "/confirmare_mail/" + utilizNou.cod + "/" + utilizNou.username;
                await utilizNou.trimiteMail(
                    "Salut, " + utilizNou.prenume + " " + utilizNou.nume,
                    "Te-ai inregistrat pe " + numeSite + " cu username-ul " + utilizNou.username + ". Confirma adresa de e-mail aici: " + link,
                    "<p>Te-ai inregistrat pe <a href='" + numeDomeniu + "'>" + numeSite + "</a> cu username-ul <i>" + utilizNou.username + "</i></p>"
                        + "<p><a href='" + link + "'>Confirma adresa de e-mail</a></p>"
                );
            }
            catch (eroare) {
                // fara mail contul nu s-ar putea confirma niciodata, deci inregistrarea se anuleaza
                console.error("Eroare la mailul de inregistrare:", eroare.message);
                await utilizNou.sterge();
                formulare.stergePoza(utilizNou.id);
                throw new Error("Nu am putut trimite mailul de confirmare, deci contul nu a fost creat. Incercati din nou mai tarziu.");
            }
            req.session.mesaj = "Contul a fost creat. Confirmati adresa de e-mail din mesajul primit, apoi va puteti loga.";
            res.redirect("/");
        }
        catch (eroare) {
            res.status(400).render("conturi/inregistrare", { valori: campuri, probleme: listaProbleme(eroare) });
        }
        finally {
            formulare.stergeFisierTemporar(poza);
        }
    });

    // ---------------- confirmarea adresei de e-mail ----------------

    router.get("/confirmare_mail/:token/:username", async function (req, res) {
        try {
            let utiliz = await Utilizator.getUtilizDupaUsernameAsync(req.params.username);
            // tokenul trebuie sa fie exact cel trimis pe mail
            if (!utiliz || !utiliz.cod || utiliz.cod != req.params.token) {
                afisareEroare(res, 403, "Link gresit", "Linkul de confirmare nu este corect.");
                return;
            }
            await utiliz.modifica({ confirmat_mail: true });
            req.session.mesaj = "Adresa de e-mail a fost confirmata. Acum va puteti loga.";
            res.redirect("/");
        }
        catch (eroare) {
            console.error("Eroare la confirmarea mailului:", eroare.message);
            afisareEroare(res);
        }
    });

    // ---------------- login si logout ----------------

    router.post("/login", function (req, res) {
        let { username, parola } = req.body || {};
        if (typeof username != "string" || typeof parola != "string") {
            afisareEroare(res, 400);
            return;
        }
        Utilizator.getUtilizDupaUsername(username.trim(), { parola: parola }, function (err, utiliz, obParam) {
            if (err) {
                console.error("Eroare la login:", err.message);
                afisareEroare(res);
                return;
            }
            // [E8-bonus-blocare] cat timp e blocat, nici parola corecta nu mai e acceptata
            let minute = utiliz ? blocare.minuteBlocare(utiliz.username) : 0;
            if (minute > 0) {
                req.session.mesajEroare = "Prea multe parole gresite. Loginul este blocat inca " + formulare.cuNumar(minute, "un minut", "minute") + ".";
                res.redirect("/");
                return;
            }
            if (utiliz && !utiliz.verificaParola(obParam.parola) && blocare.noteazaGreseala(utiliz.username)) {
                trimiteAvertizare(utiliz);
                req.session.mesajEroare = "Prea multe parole gresite. Loginul a fost blocat o ora si am trimis un mail de avertizare.";
                res.redirect("/");
                return;
            }
            if (!utiliz || !utiliz.verificaParola(obParam.parola)) {
                req.session.mesajEroare = "Username sau parola gresita.";
                res.redirect("/");
                return;
            }
            if (!utiliz.confirmat_mail) {
                req.session.mesajEroare = "Nu ati confirmat inca adresa de e-mail. Deschideti linkul din mesajul primit la inregistrare.";
                res.redirect("/");
                return;
            }
            // sesiune noua la fiecare login, ca un id de sesiune aflat dinainte sa nu poata fi folosit
            req.session.regenerate(async function (eroare) {
                if (eroare) {
                    afisareEroare(res);
                    return;
                }
                blocare.stergeGreseli(utiliz.username);
                req.session.username = utiliz.username;
                req.session.ultimaActivitate = Date.now();
                req.session.logareAnterioara = utiliz.ultima_logare;
                try {
                    await utiliz.modifica({ ultima_logare: new Date() });
                }
                catch (err) {
                    console.error("Eroare la salvarea ultimei logari:", err.message);
                }
                res.redirect("/");
            });
        });
    });

    router.post("/logout", function (req, res) {
        req.session.destroy(function () {
            res.redirect("/");
        });
    });

    // ---------------- parola uitata ----------------

    /** Codul din link se pastreaza in tabel criptat: cine ar vedea tabelul nu ar putea folosi linkul. */
    function cripteazaCod(cod) {
        return crypto.createHash("sha256").update(cod).digest("hex");
    }

    /** Utilizatorul caruia ii apartine linkul din mail, sau null daca linkul e gresit ori expirat. */
    async function utilizatorDinLink(req) {
        let utiliz = await Utilizator.getUtilizDupaUsernameAsync(req.params.username);
        let bun = utiliz && utiliz.cod_resetare == cripteazaCod(req.params.cod) && utiliz.expirare_resetare > new Date();
        return bun ? utiliz : null;
    }

    // [E8-bonus-parola-uitata] formularul in care se cere linkul
    router.get("/parola-uitata", function (req, res) {
        res.render("conturi/parola-uitata");
    });

    router.post("/parola-uitata", async function (req, res) {
        try {
            let { username, email } = req.body || {};
            let utiliz = typeof username == "string" ? await Utilizator.getUtilizDupaUsernameAsync(username.trim()) : null;
            let acelasiMail = utiliz && typeof email == "string" && utiliz.email.toLowerCase() == email.trim().toLowerCase();
            // un singur mail pe minut, ca nimeni sa nu poata umple casuta cuiva
            let trimisRecent = utiliz && utiliz.expirare_resetare > new Date(Date.now() + 59 * 60 * 1000);
            if (acelasiMail && !trimisRecent) {
                let cod = crypto.randomBytes(32).toString("hex");
                await utiliz.modifica({ cod_resetare: cripteazaCod(cod), expirare_resetare: new Date(Date.now() + 60 * 60 * 1000) });
                let link = numeDomeniu + "/resetare/" + cod + "/" + utiliz.username;
                // fara await: raspunsul vine la fel de repede si cand contul nu exista
                utiliz.trimiteMail(
                    "Resetarea parolei",
                    "Pentru a alege o parola noua, deschide linkul (valabil o ora): " + link + " Daca nu ai cerut tu resetarea, ignora acest mesaj.",
                    "<p><a href='" + link + "'>Alege o parola noua</a> (linkul este valabil o ora).</p><p>Daca nu ai cerut tu resetarea, ignora acest mesaj.</p>"
                ).catch(function (eroare) {
                    console.error("Eroare la mailul de resetare:", eroare.message);
                });
            }
            // acelasi mesaj in toate cazurile, ca nimeni sa nu afle ce conturi exista
            req.session.mesaj = "Daca datele sunt corecte, veti primi un mail cu linkul pentru alegerea unei parole noi.";
            res.redirect("/");
        }
        catch (eroare) {
            console.error("Eroare la parola uitata:", eroare.message);
            afisareEroare(res);
        }
    });

    // linkul din mail: formularul pentru parola noua
    router.get("/resetare/:cod/:username", async function (req, res) {
        try {
            if (!await utilizatorDinLink(req)) {
                afisareEroare(res, 403, "Link gresit", "Linkul de resetare nu este corect sau a expirat.");
                return;
            }
            res.render("conturi/resetare-parola", { probleme: [] });
        }
        catch (eroare) {
            console.error("Eroare la resetarea parolei:", eroare.message);
            afisareEroare(res);
        }
    });

    router.post("/resetare/:cod/:username", async function (req, res) {
        try {
            let utiliz = await utilizatorDinLink(req);
            if (!utiliz) {
                afisareEroare(res, 403, "Link gresit", "Linkul de resetare nu este corect sau a expirat.");
                return;
            }
            let { parola, parola2 } = req.body || {};
            let probleme = [];
            if (typeof parola != "string" || !Utilizator.verificaFormatParola(parola)) {
                probleme.push("Parola trebuie sa aiba cel putin 8 caractere, cu litere mari, litere mici si cifre.");
            }
            if (parola != parola2) {
                probleme.push("Cele doua parole nu sunt egale.");
            }
            if (probleme.length > 0) {
                res.status(400).render("conturi/resetare-parola", { probleme: probleme });
                return;
            }
            utiliz.seteazaParola(parola);
            // codul se sterge, deci linkul merge o singura data
            await utiliz.modifica({ parola: utiliz.parola, salt: utiliz.salt, cod_resetare: null, expirare_resetare: null });
            blocare.stergeGreseli(utiliz.username);
            req.session.mesaj = "Parola a fost schimbata. Acum va puteti loga.";
            res.redirect("/");
        }
        catch (eroare) {
            console.error("Eroare la resetarea parolei:", eroare.message);
            afisareEroare(res);
        }
    });

    // ---------------- profilul ----------------

    router.get("/profil", doarLogat, function (req, res) {
        res.render("conturi/profil", { valori: req.utilizator, probleme: [], mesajProfil: null });
    });

    router.post("/profil", doarLogat, async function (req, res) {
        let utiliz = req.utilizator;
        let campuri = {}, poza = null;
        try {
            ({ campuri, poza } = await formulare.citesteFormular(req));
            let { date, probleme } = dateDinFormular(campuri);
            date.ramane_logat = campuri.ramane_logat == "da";
            // orice modificare cere parola actuala
            if (!utiliz.verificaParola(campuri.parola || "")) {
                probleme.push("Parola actuala nu este corecta.");
            }
            if (campuri.parola_noua) {
                if (campuri.parola_noua != campuri.parola_noua2) {
                    probleme.push("Parola noua si reintroducerea ei nu sunt egale.");
                }
                try {
                    let copie = new Utilizator();
                    copie.seteazaParola(campuri.parola_noua);
                    date.parola = copie.parola;
                    date.salt = copie.salt;
                }
                catch (eroare) {
                    probleme.push(eroare.message);
                }
            }
            let imagine = null;
            if (poza) {
                try {
                    imagine = await formulare.pregatestePoza(poza);
                }
                catch (eroare) {
                    probleme.push(eroare.message);
                }
            }
            probleme.push(...new Utilizator({ ...utiliz, ...date }).problemeDate());
            if (probleme.length > 0) {
                res.status(400).render("conturi/profil", { valori: { ...campuri, username: utiliz.username, ramane_logat: date.ramane_logat }, probleme: probleme, mesajProfil: null });
                return;
            }
            if (imagine) {
                date.imagine = formulare.salveazaPoza(utiliz.id, imagine);
            }
            await utiliz.modifica(date);

            let mesaj = "Datele au fost modificate.";
            try {
                let randuri = [
                    ["Username", utiliz.username], ["Nume", utiliz.nume], ["Prenume", utiliz.prenume], ["E-mail", utiliz.email],
                    ["Data nasterii", date.data_nasterii || "-"], ["Ocupatie", utiliz.ocupatie || "-"],
                    ["Culoare chat", utiliz.culoare_chat], ["Tema", utiliz.tema_site],
                    ["Raman logat", utiliz.ramane_logat ? "da" : "nu"],
                    ["Parola", date.parola ? "schimbata" : "neschimbata"], ["Poza", imagine ? "schimbata" : "neschimbata"]
                ];
                await utiliz.trimiteMail(
                    "Date modificate pe " + numeSite,
                    "Noile date:\n" + randuri.map(function (r) { return r[0] + ": " + r[1]; }).join("\n"),
                    "<p>Noile date:</p><ul>" + randuri.map(function (r) { return "<li>" + r[0] + ": <b>" + formulare.escapeHtml(r[1]) + "</b></li>"; }).join("") + "</ul>"
                );
            }
            catch (eroare) {
                console.error("Eroare la mailul despre profil:", eroare.message);
                mesaj += " Mailul cu noile date nu a putut fi trimis.";
            }
            res.render("conturi/profil", { valori: utiliz, probleme: [], mesajProfil: mesaj });
        }
        catch (eroare) {
            res.status(400).render("conturi/profil", { valori: utiliz, probleme: listaProbleme(eroare), mesajProfil: null });
        }
        finally {
            formulare.stergeFisierTemporar(poza);
        }
    });

    // [E8-bonus-tema] tema aleasa cat timp e logat se memoreaza in tabel (cererea vine din tema.js, cu fetch)
    router.post("/tema", doarLogat, async function (req, res) {
        try {
            await req.utilizator.modifica({ tema_site: req.body && req.body.tema == "dark" ? "dark" : "light" });
            res.sendStatus(204);
        }
        catch (eroare) {
            console.error("Eroare la salvarea temei:", eroare.message);
            res.sendStatus(500);
        }
    });

    // ---------------- stergerea contului ----------------

    router.get("/stergere-cont", doarLogat, function (req, res) {
        res.render("conturi/stergere-cont", { probleme: [] });
    });

    router.post("/stergere-cont", doarLogat, async function (req, res) {
        let utiliz = req.utilizator;
        try {
            let parola = req.body && req.body.parola;
            if (typeof parola != "string" || !utiliz.verificaParola(parola)) {
                res.status(400).render("conturi/stergere-cont", { probleme: ["Parola nu este corecta. Contul nu a fost sters."] });
                return;
            }
            await utiliz.sterge();
            formulare.stergePoza(utiliz.id);
            try {
                await utiliz.trimiteMail(
                    "La revedere, " + utiliz.prenume,
                    "Contul tau de pe " + numeSite + " a fost sters. Iti multumim ca ai fost alaturi de noi. La revedere!",
                    "<p>Contul tau de pe <b>" + numeSite + "</b> a fost sters.</p><p>Iti multumim ca ai fost alaturi de noi. La revedere!</p>"
                );
            }
            catch (eroare) {
                console.error("Eroare la mailul de la revedere:", eroare.message);
            }
            req.session.regenerate(function () {
                req.session.mesaj = "Contul a fost sters. La revedere!";
                res.redirect("/");
            });
        }
        catch (eroare) {
            console.error("Eroare la stergerea contului:", eroare.message);
            afisareEroare(res);
        }
    });

    return router;
}

module.exports = ruteUtilizatori;
