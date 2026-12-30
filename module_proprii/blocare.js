// [E8-bonus-blocare] blocarea loginului dupa prea multe parole gresite

const greseliPermise = 5;                    // k
const intervalGreseli = 10 * 60 * 1000;      // t: 10 minute, in milisecunde
const durataBlocare = 60 * 60 * 1000;        // T: o ora

/**
 * Pentru fiecare username: momentele greselilor recente si pana cand e blocat loginul.
 * Se pastreaza in memoria serverului, deci se goleste la repornirea lui.
 * @type {Map<string, {greseli: number[], blocatPana: number}>}
 */
const incercari = new Map();

/**
 * Cate minute mai este blocat loginul unui utilizator.
 * @param {string} username
 * @returns {number} 0 daca nu e blocat
 */
function minuteBlocare(username) {
    let date = incercari.get(username);
    return date && date.blocatPana > Date.now() ? Math.ceil((date.blocatPana - Date.now()) / 60000) : 0;
}

/**
 * Noteaza o parola gresita; la a k-a greseala din intervalul t, loginul se blocheaza.
 * @param {string} username
 * @returns {boolean} true daca tocmai s-a blocat
 */
function noteazaGreseala(username) {
    let acum = Date.now();
    let date = incercari.get(username) || { greseli: [], blocatPana: 0 };
    // conteaza doar greselile din ultimele t minute
    date.greseli = date.greseli.filter(function (moment) { return acum - moment < intervalGreseli; });
    date.greseli.push(acum);
    let seBlocheaza = date.greseli.length >= greseliPermise;
    if (seBlocheaza) {
        date.blocatPana = acum + durataBlocare;
        date.greseli = [];
    }
    incercari.set(username, date);
    return seBlocheaza;
}

/**
 * Uita greselile unui utilizator (dupa un login reusit sau dupa resetarea parolei).
 * @param {string} username
 */
function stergeGreseli(username) {
    incercari.delete(username);
}

module.exports = { minuteBlocare, noteazaGreseala, stergeGreseli };
