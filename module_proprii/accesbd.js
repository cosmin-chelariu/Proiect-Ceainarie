// [E7-accesbd] clasa prin care tot programul ajunge la baza de date (design pattern: Singleton)
const { Client } = require("pg");

/**
 * O conditie pentru WHERE.
 * - text: scris de programator, se pune in comanda asa cum e ("pret>50")
 * - obiect: pentru valorile venite de la utilizator, trimise separat de comanda ($1, $2...), ca sa nu existe SQL injection
 * @typedef {string | {camp: string, operator?: string, valoare: any}} Conditie
 */

/**
 * Conditiile unei comenzi: un vector simplu (legate cu AND) sau un vector de vectori
 * (AND in interiorul fiecarui vector, OR intre vectori).
 * @typedef {Conditie[] | Conditie[][]} Conditii
 */

/**
 * Functia care primeste rezultatul unei comenzi SQL.
 * @callback CallbackQuery
 * @param {Error | null} err eroarea, daca exista
 * @param {import("pg").QueryResult} [rez] rezultatul comenzii (randurile sunt in rez.rows)
 */

/** Clasa de acces la baza de date; are o singura instanta in tot programul. */
class AccesBD {
    /** @type {AccesBD | null} unica instanta a clasei */
    static instanta = null;

    static #seInitializeaza = false;

    /** @type {import("pg").Client | null} conexiunea la baza de date */
    #client = null;

    /**
     * Nu se apeleaza direct; instanta se cere cu AccesBD.getInstanta().
     * @throws {Error} daca exista deja o instanta sau daca e apelat din afara clasei
     */
    constructor() {
        if (AccesBD.instanta) {
            throw new Error("Clasa AccesBD a fost deja instantiata. Folositi AccesBD.getInstanta().");
        }
        if (!AccesBD.#seInitializeaza) {
            throw new Error("Instanta clasei AccesBD se obtine cu AccesBD.getInstanta().");
        }
    }

    /**
     * Returneaza unica instanta; la primul apel o creeaza si porneste conexiunea.
     * @returns {AccesBD}
     */
    static getInstanta() {
        if (!AccesBD.instanta) {
            AccesBD.#seInitializeaza = true;
            let obiect = new AccesBD();
            AccesBD.#seInitializeaza = false;
            obiect.initLocal();
            AccesBD.instanta = obiect;
        }
        return AccesBD.instanta;
    }

    /** Porneste conexiunea la baza de date de pe calculatorul local. */
    initLocal() {
        this.#client = new Client({
            database: "ceainarie",
            user: "ceainarie_app",
            password: "s9jl6UmCu7UkpMSplPUb",
            host: "localhost",
            port: 5432
        });
        // fara aceasta functie, oprirea bazei de date ar opri si serverul
        this.#client.on("error", function (eroare) {
            console.error("S-a pierdut conexiunea la baza de date:", eroare.message);
        });
        this.#client.connect().catch(function (eroare) {
            console.error("Nu m-am putut conecta la baza de date:", eroare.message);
        });
    }

    /**
     * Conexiunea, pentru comenzile care nu se pot scrie cu metodele de mai jos.
     * @returns {import("pg").Client}
     * @throws {Error} daca nu a fost initializata conexiunea
     */
    get client() {
        if (!this.#client) {
            throw new Error("Conexiunea la baza de date nu a fost initializata.");
        }
        return this.#client;
    }

    /**
     * Verifica numele unui tabel sau al unei coloane (doar litere, cifre si _).
     * @param {string} nume
     * @returns {string} acelasi nume
     * @throws {Error} daca numele are alte caractere
     */
    #verificaIdentificator(nume) {
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(nume)) {
            throw new Error("Nume de tabel sau coloana nepermis: " + nume);
        }
        return nume;
    }

    /**
     * Transforma o conditie in text SQL.
     * @param {Conditie} conditie
     * @param {any[]} parametri vectorul in care se adauga valorile trimise separat
     * @returns {string}
     */
    #scrieConditie(conditie, parametri) {
        if (typeof conditie == "string") {
            return conditie;
        }
        let operator = (conditie.operator || "=").toLowerCase();
        if (!["=", "<>", "<", ">", "<=", ">=", "like", "ilike"].includes(operator)) {
            throw new Error("Operator nepermis: " + operator);
        }
        parametri.push(conditie.valoare);
        return this.#verificaIdentificator(conditie.camp) + " " + operator + " $" + parametri.length;
    }

    /**
     * [E7-bonus-or] Construieste partea WHERE.
     * ["a=1", "b=2"] -> where a=1 and b=2;  [["a=1", "b=2"], ["c=3"]] -> where (a=1 and b=2) or (c=3)
     * @param {Conditii} conditii
     * @param {any[]} parametri vectorul in care se adauga valorile trimise separat
     * @returns {string} textul, sau "" daca nu sunt conditii
     */
    #scrieWhere(conditii, parametri) {
        if (!conditii || conditii.length == 0) {
            return "";
        }
        let grupuri = Array.isArray(conditii[0]) ? conditii : [conditii];
        let texte = grupuri.map((grup) => {
            if (!Array.isArray(grup) || grup.length == 0) {
                throw new Error("Fiecare grup de conditii trebuie sa fie un vector cu cel putin o conditie.");
            }
            return "(" + grup.map((conditie) => this.#scrieConditie(conditie, parametri)).join(" and ") + ")";
        });
        return " where " + texte.join(" or ");
    }

    /**
     * Construieste comanda SELECT.
     * @returns {{text: string, values: any[]}}
     */
    #comandaSelect({ tabel, campuri = ["*"], conditii = [] }) {
        let parametri = [];
        let text = "select " + campuri.join(", ") + " from " + this.#verificaIdentificator(tabel) + this.#scrieWhere(conditii, parametri);
        return { text: text, values: parametri };
    }

    /**
     * Construieste comanda si o trimite; greselile din parametri ajung tot in callback.
     * @param {function(): {text: string, values: any[]}} construieste
     * @param {CallbackQuery} callback
     */
    #ruleaza(construieste, callback) {
        let comanda;
        try {
            comanda = construieste();
        }
        catch (eroare) {
            callback(eroare);
            return;
        }
        this.client.query(comanda, callback);
    }

    /**
     * Selecteaza date dintr-un tabel.
     * @param {{tabel: string, campuri?: string[], conditii?: Conditii}} obiect campurile lipsa inseamna toate ("*")
     * @param {CallbackQuery} callback
     * @returns {void}
     * @example select({ tabel: "produse", campuri: ["nume", "pret"], conditii: ["pret>50", "nume like 'M%'"] }, function (err, rez) {})
     */
    select(obiect, callback) {
        this.#ruleaza(() => this.#comandaSelect(obiect), callback);
    }

    /**
     * La fel ca select, dar se foloseste cu await, fara callback.
     * @param {{tabel: string, campuri?: string[], conditii?: Conditii}} obiect
     * @returns {Promise<import("pg").QueryResult>} rezultatul comenzii
     * @throws {Error} daca parametrii sau comanda sunt gresite
     */
    async selectAsync(obiect) {
        return await this.client.query(this.#comandaSelect(obiect));
    }

    /**
     * Modifica randurile care respecta conditiile.
     * @param {{tabel: string, campuri: string[], valori: any[], conditii: Conditii}} obiect campuri si valori au aceeasi lungime
     * @param {CallbackQuery} callback rez.rowCount = cate randuri s-au modificat
     * @returns {void}
     */
    update(obiect, callback) {
        this.#ruleaza(() => {
            let { tabel, campuri, valori, conditii } = obiect;
            if (campuri.length == 0 || campuri.length != valori.length) {
                throw new Error("Numarul de campuri difera de numarul de valori.");
            }
            let parametri = [...valori];
            let atribuiri = campuri.map((camp, i) => this.#verificaIdentificator(camp) + " = $" + (i + 1));
            let where = this.#scrieWhere(conditii, parametri);
            if (!where) {
                throw new Error("Modificarea fara conditii ar schimba tot tabelul.");
            }
            return { text: "update " + this.#verificaIdentificator(tabel) + " set " + atribuiri.join(", ") + where, values: parametri };
        }, callback);
    }

    /**
     * Insereaza un rand.
     * @param {{tabel: string, campuri: string[], valori: any[]}} obiect campuri si valori au aceeasi lungime
     * @param {CallbackQuery} callback randul inserat este in rez.rows[0]
     * @returns {void}
     */
    insert(obiect, callback) {
        this.#ruleaza(() => {
            let { tabel, campuri, valori } = obiect;
            if (campuri.length == 0 || campuri.length != valori.length) {
                throw new Error("Numarul de campuri difera de numarul de valori.");
            }
            let nume = campuri.map((camp) => this.#verificaIdentificator(camp));
            let locuri = valori.map((valoare, i) => "$" + (i + 1));
            return {
                text: "insert into " + this.#verificaIdentificator(tabel) + " (" + nume.join(", ") + ") values (" + locuri.join(", ") + ") returning *",
                values: valori
            };
        }, callback);
    }

    /**
     * Sterge randurile care respecta conditiile.
     * @param {{tabel: string, conditii: Conditii}} obiect
     * @param {CallbackQuery} callback rez.rowCount = cate randuri s-au sters
     * @returns {void}
     */
    delete(obiect, callback) {
        this.#ruleaza(() => {
            let parametri = [];
            let where = this.#scrieWhere(obiect.conditii, parametri);
            if (!where) {
                throw new Error("Stergerea fara conditii ar goli tot tabelul.");
            }
            return { text: "delete from " + this.#verificaIdentificator(obiect.tabel) + where, values: parametri };
        }, callback);
    }
}

module.exports = AccesBD;
