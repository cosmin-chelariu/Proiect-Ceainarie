// [E7-utilizator] clasa Utilizator: datele unui utilizator, validarea lor si lucrul cu tabelul utilizatori
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");
const AccesBD = require("./accesbd.js");
const { RolFactory } = require("./roluri.js");

/** Un utilizator al site-ului; are cate o proprietate pentru fiecare coloana din tabelul utilizatori. */
class Utilizator {
    static tabel = "utilizatori";

    /** coloanele pe care le poate scrie programul (id si data_adaugare le completeaza baza de date) */
    static campuri = ["username", "nume", "prenume", "email", "parola", "salt", "data_nasterii", "ocupatie",
        "culoare_chat", "rol", "tema_site", "imagine", "cod", "confirmat_mail",
        "ultima_logare", "ramane_logat", "cod_resetare", "expirare_resetare"];

    /**
     * @param {object} [date] un obiect cu aceleasi proprietati ca tabelul (de exemplu un rand din baza de date);
     *                        ce lipseste primeste valoarea implicita
     */
    constructor({ id = null, username = "", nume = "", prenume = "", email = "", parola = "", salt = "",
        data_nasterii = null, ocupatie = null, data_adaugare = null, culoare_chat = "black", rol = "comun",
        tema_site = "light", imagine = null, cod = null, confirmat_mail = false,
        ultima_logare = null, ramane_logat = false, cod_resetare = null, expirare_resetare = null } = {}) {
        this.id = id;
        this.username = username;
        this.nume = nume;
        this.prenume = prenume;
        this.email = email;
        /** parola criptata, nu cea scrisa de utilizator */
        this.parola = parola;
        this.salt = salt;
        this.data_nasterii = data_nasterii;
        this.ocupatie = ocupatie;
        this.data_adaugare = data_adaugare;
        this.culoare_chat = culoare_chat;
        /** @type {import("./roluri.js").Rol} */
        this.rol = typeof rol == "string" ? RolFactory.creeazaRol(rol) : rol;
        this.tema_site = tema_site;
        this.imagine = imagine;
        this.cod = cod;
        this.confirmat_mail = confirmat_mail;
        // [E8-bonus] coloanele adaugate de bd/5-bonusuri-utilizatori.sql
        this.ultima_logare = ultima_logare;
        this.ramane_logat = ramane_logat;
        this.cod_resetare = cod_resetare;
        this.expirare_resetare = expirare_resetare;
    }

    // ---------------- verificarea datelor ----------------

    /**
     * Numele sau prenumele: incepe cu litera mare, apoi doar litere (si cu diacritice), spatii sau cratime.
     * @param {string} [nume] implicit numele utilizatorului curent
     * @returns {boolean}
     */
    verificaNume(nume = this.nume) {
        return nume.length <= 100 && /^\p{Lu}\p{L}*([ -]\p{L}+)*$/u.test(nume);
    }

    /**
     * Username-ul: cel mult 10 caractere, incepe cu o litera, ultimele 4 caractere sunt cifre.
     * @param {string} [username] implicit username-ul utilizatorului curent
     * @returns {boolean}
     */
    verificaUsername(username = this.username) {
        return /^[a-zA-Z][a-zA-Z0-9_]{0,5}[0-9]{4}$/.test(username);
    }

    /**
     * Adresa de e-mail: ceva@domeniu.extensie.
     * @param {string} [email] implicit adresa utilizatorului curent
     * @returns {boolean}
     */
    verificaEmail(email = this.email) {
        return email.length <= 100 && /^[^\s@,;<>]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/.test(email);
    }

    /**
     * Parola necriptata: cel putin 8 caractere, cu macar o litera mare, o litera mica si o cifra.
     * @param {string} parola
     * @returns {boolean}
     */
    static verificaFormatParola(parola) {
        return parola.length >= 8 && /[a-z]/.test(parola) && /[A-Z]/.test(parola) && /[0-9]/.test(parola);
    }

    /**
     * Toate verificarile, cu motivele pentru care datele nu sunt bune.
     * @returns {string[]} vectorul e gol daca totul e corect
     */
    problemeDate() {
        let probleme = [];
        if (!this.verificaUsername()) {
            probleme.push("Username-ul trebuie sa aiba cel mult 10 caractere, sa inceapa cu o litera si sa se termine cu 4 cifre.");
        }
        if (!this.verificaNume()) {
            probleme.push("Numele trebuie sa inceapa cu litera mare si sa contina doar litere, spatii sau cratime.");
        }
        if (!this.verificaNume(this.prenume)) {
            probleme.push("Prenumele trebuie sa inceapa cu litera mare si sa contina doar litere, spatii sau cratime.");
        }
        if (!this.verificaEmail()) {
            probleme.push("Adresa de e-mail nu este corecta.");
        }
        if (!this.parola) {
            probleme.push("Parola lipseste.");
        }
        return probleme;
    }

    /**
     * Verificarea dinainte de salvare.
     * @throws {Error} daca datele nu sunt bune; motivele sunt si in proprietatea probleme a erorii
     */
    #verificaDate() {
        let probleme = this.problemeDate();
        if (probleme.length > 0) {
            let eroare = new Error(probleme.join(" "));
            eroare.probleme = probleme;
            throw eroare;
        }
    }

    // ---------------- parola ----------------

    /**
     * Cripteaza o parola. Din rezultat nu se poate afla parola initiala.
     * @param {string} parola parola scrisa de utilizator
     * @param {string} salt text aleator, diferit la fiecare utilizator: doua parole egale dau rezultate diferite
     * @returns {string}
     */
    static cripteazaParola(parola, salt) {
        return crypto.scryptSync(parola, salt, 64).toString("hex");
    }

    /**
     * Pune utilizatorului o parola noua, criptata cu un salt nou (fara sa salveze in tabel).
     * @param {string} parola parola necriptata
     * @param {boolean} [verificaFormat] false doar pentru parolele temporare generate de program
     * @throws {Error} daca parola nu respecta formatul
     */
    seteazaParola(parola, verificaFormat = true) {
        if (verificaFormat && !Utilizator.verificaFormatParola(parola)) {
            throw new Error("Parola trebuie sa aiba cel putin 8 caractere, cu litere mari, litere mici si cifre.");
        }
        this.salt = crypto.randomBytes(16).toString("hex");
        this.parola = Utilizator.cripteazaParola(parola, this.salt);
    }

    /**
     * Verifica parola scrisa la login.
     * @param {string} parola parola necriptata
     * @returns {boolean}
     */
    verificaParola(parola) {
        if (!this.salt || !this.parola) {
            return false;
        }
        let introdusa = Buffer.from(Utilizator.cripteazaParola(parola, this.salt));
        let salvata = Buffer.from(this.parola);
        return introdusa.length == salvata.length && crypto.timingSafeEqual(introdusa, salvata);
    }

    // ---------------- lucrul cu tabelul utilizatori ----------------

    /**
     * Campurile si valorile unui obiect, pregatite pentru AccesBD (rolul se scrie prin codul lui).
     * @param {object} date
     * @returns {{campuri: string[], valori: any[]}}
     */
    static #pregatesteDate(date) {
        let campuri = Utilizator.campuri.filter(function (camp) {
            return date[camp] !== undefined;
        });
        let valori = campuri.map(function (camp) {
            return camp == "rol" && typeof date.rol != "string" ? date.rol.cod : date[camp];
        });
        return { campuri: campuri, valori: valori };
    }

    /**
     * Inregistreaza utilizatorul in tabel; dupa salvare, id-ul si data adaugarii sunt completate.
     * @returns {Promise<void>}
     * @throws {Error} daca datele sunt gresite sau username-ul exista deja
     */
    async salvareUtilizator() {
        this.#verificaDate();
        let { campuri, valori } = Utilizator.#pregatesteDate(this);
        await new Promise((rezolva, respinge) => {
            AccesBD.getInstanta().insert({ tabel: Utilizator.tabel, campuri: campuri, valori: valori }, (err, rez) => {
                if (err) {
                    // 23505 = codul PostgreSQL pentru "valoarea exista deja intr-o coloana UNIQUE"
                    respinge(err.code == "23505" ? new Error("Username-ul " + this.username + " exista deja.") : err);
                    return;
                }
                this.id = rez.rows[0].id;
                this.data_adaugare = rez.rows[0].data_adaugare;
                rezolva();
            });
        });
    }

    /**
     * Modifica datele utilizatorului, in obiect si in tabel. Username-ul nu se poate schimba.
     * Parola nu se da aici: se schimba intai cu seteazaParola, apoi se trimit campurile parola si salt.
     * @param {object} dateNoi doar campurile care se schimba, de exemplu { nume: "Popescu" }
     * @returns {Promise<void>}
     * @throws {Error} daca datele sunt gresite sau utilizatorul nu exista
     */
    async modifica(dateNoi) {
        if (dateNoi.username !== undefined && dateNoi.username != this.username) {
            throw new Error("Username-ul nu poate fi schimbat.");
        }
        let { username, ...date } = dateNoi;
        // datele se verifica pe o copie, ca obiectul sa ramana neschimbat daca ceva e gresit
        let copie = new Utilizator({ ...this, ...date });
        copie.#verificaDate();
        let { campuri, valori } = Utilizator.#pregatesteDate(date);
        await new Promise((rezolva, respinge) => {
            AccesBD.getInstanta().update({
                tabel: Utilizator.tabel,
                campuri: campuri,
                valori: valori,
                conditii: [{ camp: "username", valoare: this.username }]
            }, (err, rez) => {
                if (err) {
                    respinge(err);
                }
                else if (rez.rowCount == 0) {
                    respinge(new Error("Utilizatorul " + this.username + " nu exista."));
                }
                else {
                    for (let camp of campuri) {
                        this[camp] = copie[camp];
                    }
                    rezolva();
                }
            });
        });
    }

    /**
     * Sterge utilizatorul din tabel.
     * @returns {Promise<void>}
     * @throws {Error} daca utilizatorul nu exista
     */
    async sterge() {
        await new Promise((rezolva, respinge) => {
            AccesBD.getInstanta().delete({
                tabel: Utilizator.tabel,
                conditii: [{ camp: "username", valoare: this.username }]
            }, (err, rez) => {
                if (err) {
                    respinge(err);
                }
                else if (rez.rowCount == 0) {
                    respinge(new Error("Utilizatorul " + this.username + " nu exista."));
                }
                else {
                    rezolva();
                }
            });
        });
    }

    /**
     * Cauta un utilizator dupa username (varianta cu callback).
     * @param {string} username
     * @param {object} obParam date de care are nevoie callbackul, de exemplu { parola: "parola scrisa la login" }
     * @param {function(Error | null, Utilizator | null, object): void} callback primeste eroarea, utilizatorul (null daca nu exista) si obParam
     * @returns {void}
     */
    static getUtilizDupaUsername(username, obParam, callback) {
        Utilizator.cauta({ username: username }, function (err, listaUtiliz) {
            if (err) {
                callback(err, null, obParam);
                return;
            }
            callback(null, listaUtiliz[0] || null, obParam);
        });
    }

    /**
     * Cauta un utilizator dupa username (varianta cu await).
     * @param {string} username
     * @returns {Promise<Utilizator | null>} null daca nu exista
     */
    static async getUtilizDupaUsernameAsync(username) {
        let listaUtiliz = await Utilizator.cautaAsync({ username: username });
        return listaUtiliz[0] || null;
    }

    /**
     * [E8-bonus-sugestii] Propune username-uri libere, cand cel ales exista deja: acelasi inceput, alte 4 cifre.
     * @param {string} username username-ul ocupat, de exemplu "ionel1234"
     * @returns {Promise<string[]>} cel mult 3 username-uri care nu exista in tabel
     */
    static async sugestiiUsername(username) {
        let inceput = username.slice(0, -4);
        let variante = new Set();
        while (variante.size < 20) {
            variante.add(inceput + String(crypto.randomInt(10000)).padStart(4, "0"));
        }
        let rez = await AccesBD.getInstanta().client.query("SELECT username FROM utilizatori WHERE username = ANY($1)", [[...variante]]);
        for (let rand of rez.rows) {
            variante.delete(rand.username);
        }
        return [...variante].slice(0, 3);
    }

    /**
     * Transforma { nume: "Pop", rol: "admin" } in conditii pentru AccesBD; proprietatile nedefinite se ignora.
     * @param {object} obParam
     * @returns {import("./accesbd.js").Conditie[]}
     */
    static #conditiiCautare(obParam) {
        let conditii = [];
        for (let camp of ["id", "data_adaugare", ...Utilizator.campuri]) {
            let valoare = obParam[camp];
            if (valoare === undefined) {
                continue;
            }
            if (valoare === null) {
                conditii.push(camp + " is null");
            }
            else {
                conditii.push({ camp: camp, valoare: camp == "rol" && typeof valoare != "string" ? valoare.cod : valoare });
            }
        }
        return conditii;
    }

    /**
     * Cauta utilizatorii care au toate valorile date (varianta cu callback).
     * @param {object} obParam de exemplu { username: "ionel1234" }; obiectul gol inseamna toti utilizatorii
     * @param {function(string | Error | null, Utilizator[]): void} callback lista e vida daca nu s-a gasit nimeni
     * @returns {void}
     */
    static cauta(obParam, callback) {
        AccesBD.getInstanta().select({ tabel: Utilizator.tabel, conditii: Utilizator.#conditiiCautare(obParam) }, function (err, rez) {
            if (err) {
                callback(err, []);
                return;
            }
            callback(null, rez.rows.map(function (rand) { return new Utilizator(rand); }));
        });
    }

    /**
     * Cauta utilizatorii care au toate valorile date (varianta cu await).
     * @param {object} obParam la fel ca la cauta
     * @returns {Promise<Utilizator[]>} lista e vida daca nu s-a gasit nimeni
     */
    static async cautaAsync(obParam) {
        let rez = await AccesBD.getInstanta().selectAsync({ tabel: Utilizator.tabel, conditii: Utilizator.#conditiiCautare(obParam) });
        return rez.rows.map(function (rand) { return new Utilizator(rand); });
    }

    // ---------------- drepturi si e-mail ----------------

    /**
     * Verifica daca utilizatorul are un drept, in functie de rolul lui.
     * @param {symbol} drept o valoare din drepturi.js
     * @returns {boolean}
     */
    areDreptul(drept) {
        return this.rol.areDreptul(drept);
    }

    /**
     * Trimite un e-mail utilizatorului. Contul de pe care se trimite se citeste din config-mail.json,
     * care nu ajunge pe GitHub: { "service": "gmail", "user": "...", "pass": "..." }
     * @param {string} subiect
     * @param {string} mesajText mesajul ca text simplu
     * @param {string} mesajHtml acelasi mesaj, ca HTML
     * @param {object[]} [atasamente] atasamentele, in formatul nodemailer: [{ filename: "a.pdf", path: "..." }]
     * @returns {Promise<void>}
     * @throws {Error} daca lipseste configurarea sau mesajul nu se poate trimite
     */
    async trimiteMail(subiect, mesajText, mesajHtml, atasamente = []) {
        let caleConfig = path.join(__dirname, "..", "config-mail.json");
        if (!fs.existsSync(caleConfig)) {
            throw new Error("Lipseste fisierul config-mail.json, cu datele contului de e-mail al site-ului.");
        }
        let config = JSON.parse(fs.readFileSync(caleConfig).toString("utf-8"));
        let transport = nodemailer.createTransport({
            service: config.service,
            auth: { user: config.user, pass: config.pass }
        });
        await transport.sendMail({
            from: { name: "Ceainaria Frunza Verde", address: config.user },
            to: this.email,
            subject: subiect,
            text: mesajText,
            html: mesajHtml,
            attachments: atasamente
        });
    }
}

module.exports = Utilizator;
