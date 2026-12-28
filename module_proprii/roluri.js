// [E7-roluri] rolurile utilizatorilor si drepturile fiecaruia (design pattern: Factory)
const Drepturi = require("./drepturi.js");

/** Clasa de baza: un rol fara niciun drept. */
class Rol {
    /** @type {string} codul rolului, asa cum apare in tabelul utilizatori */
    cod;

    /** @param {string} cod codul rolului, din enumeratia roluri */
    constructor(cod) {
        this.cod = cod;
    }

    /**
     * Lista de drepturi a rolului; fiecare subclasa o are pe a ei.
     * @returns {symbol[]}
     */
    get drepturi() {
        return [];
    }

    /**
     * Verifica daca rolul are un drept.
     * @param {symbol} drept o valoare din drepturi.js
     * @returns {boolean}
     */
    areDreptul(drept) {
        return this.drepturi.includes(drept);
    }
}

/** Administratorul: are toate drepturile, inclusiv pe cele adaugate mai tarziu in drepturi.js. */
class RolAdmin extends Rol {
    static cod = "admin";

    constructor() {
        super(RolAdmin.cod);
    }

    /** @returns {symbol[]} */
    get drepturi() {
        return Object.values(Drepturi);
    }
}

/** Moderatorul: toate drepturile legate de utilizatori, niciunul legat de produse. */
class RolModerator extends Rol {
    static cod = "moderator";

    constructor() {
        super(RolModerator.cod);
    }

    /** @returns {symbol[]} */
    get drepturi() {
        return [
            Drepturi.vizualizareUtilizatori,
            Drepturi.adaugareUtilizatori,
            Drepturi.modificareUtilizatori,
            Drepturi.stergereUtilizatori
        ];
    }
}

/** Clientul logat: vede si cumpara produse. */
class RolClient extends Rol {
    static cod = "comun";

    constructor() {
        super(RolClient.cod);
    }

    /** @returns {symbol[]} */
    get drepturi() {
        return [
            Drepturi.vizualizareProduse,
            Drepturi.cumparareProduse
        ];
    }
}

/** Creeaza obiectul Rol potrivit, fara ca restul programului sa stie ce subclase exista. */
class RolFactory {
    /**
     * @param {string} tip codul rolului ("admin", "moderator" sau "comun")
     * @returns {Rol}
     * @throws {Error} daca nu exista un rol cu acest cod
     */
    static creeazaRol(tip) {
        switch (tip) {
            case RolAdmin.cod: return new RolAdmin();
            case RolModerator.cod: return new RolModerator();
            case RolClient.cod: return new RolClient();
            default: throw new Error("Rol necunoscut: " + tip);
        }
    }
}

module.exports = { Rol, RolAdmin, RolModerator, RolClient, RolFactory };
