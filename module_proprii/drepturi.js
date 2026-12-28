// [E7-drepturi] drepturile posibile pe site

/**
 * Fiecare drept este un Symbol: o valoare unica, deci doua drepturi nu se pot confunda, nici daca au acelasi text.
 * @readonly
 * @type {Object<string, symbol>}
 */
const Drepturi = Object.freeze({
    /** dreptul de a vedea pagina cu lista de utilizatori */
    vizualizareUtilizatori: Symbol("vizualizareUtilizatori"),
    /** dreptul de a adauga utilizatori */
    adaugareUtilizatori: Symbol("adaugareUtilizatori"),
    /** dreptul de a modifica datele altor utilizatori (de exemplu resetarea parolei) */
    modificareUtilizatori: Symbol("modificareUtilizatori"),
    /** dreptul de a sterge alti utilizatori */
    stergereUtilizatori: Symbol("stergereUtilizatori"),

    /** dreptul de a vedea produsele */
    vizualizareProduse: Symbol("vizualizareProduse"),
    /** dreptul de a adauga produse */
    adaugareProduse: Symbol("adaugareProduse"),
    /** dreptul de a modifica produse */
    modificareProduse: Symbol("modificareProduse"),
    /** dreptul de a sterge produse */
    stergereProduse: Symbol("stergereProduse"),
    /** dreptul de a cumpara produse */
    cumparareProduse: Symbol("cumparareProduse"),
    // [E8-administrare] pagina Utilizatori cu resetarea parolelor: doar pentru administrator (moderatorul nu il primeste)
    administrareUtilizatori: Symbol("administrareUtilizatori")
});

module.exports = Drepturi;
