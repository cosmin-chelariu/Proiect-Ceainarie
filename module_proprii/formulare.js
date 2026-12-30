// [E8-formulare] functii folosite de mai multe rute: citirea formularelor, pozele si textele pentru e-mail
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { formidable } = require("formidable");
const sharp = require("sharp");

const folderPoze = path.join(__dirname, "..", "poze_uploadate");

/**
 * Citeste un formular cu fisiere (enctype="multipart/form-data").
 * @param {import("express").Request} req
 * @returns {Promise<{campuri: Object<string, string>, poza: object | null}>} campurile ca texte si fisierul din inputul "poza", daca s-a ales unul
 * @throws {Error} daca fisierul depaseste 5 MB
 */
async function citesteFormular(req) {
    let formular = formidable({ maxFileSize: 5 * 1024 * 1024, maxFiles: 1, allowEmptyFiles: true, minFileSize: 0 });
    let [campuriVectori, fisiere] = await formular.parse(req);
    // formidable da fiecare camp ca vector, fiindca in formular pot exista mai multe inputuri cu acelasi nume
    let campuri = {};
    for (let nume in campuriVectori) {
        campuri[nume] = campuriVectori[nume][0];
    }
    let poza = fisiere.poza ? fisiere.poza[0] : null;
    if (poza && poza.size == 0) {
        stergeFisierTemporar(poza);
        poza = null;
    }
    return { campuri: campuri, poza: poza };
}

/**
 * Sterge fisierul in care formidable a salvat poza primita.
 * @param {object | null} poza
 */
function stergeFisierTemporar(poza) {
    if (poza) {
        fs.rmSync(poza.filepath, { force: true });
    }
}

/**
 * Verifica daca fisierul primit e chiar o imagine (nu doar dupa extensie) si o pregateste ca PNG de 200x200.
 * @param {object} poza fisierul dat de citesteFormular
 * @returns {Promise<Buffer>} imaginea
 * @throws {Error} daca fisierul nu e o imagine
 */
async function pregatestePoza(poza) {
    try {
        return await sharp(poza.filepath).rotate().resize(200, 200, { fit: "cover" }).png().toBuffer();
    }
    catch (eroare) {
        throw new Error("Fisierul ales nu este o imagine.");
    }
}

/**
 * Salveaza poza unui utilizator in poze_uploadate/[id]/poza.png; poza veche este suprascrisa.
 * @param {number} id id-ul utilizatorului
 * @param {Buffer} imagine
 * @returns {string} calea care se scrie in tabel
 */
function salveazaPoza(id, imagine) {
    let folder = path.join(folderPoze, String(id));
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "poza.png"), imagine);
    return "/poze_uploadate/" + id + "/poza.png";
}

/**
 * Sterge folderul cu poza unui utilizator.
 * @param {number} id
 */
function stergePoza(id) {
    if (Number.isInteger(id)) {
        fs.rmSync(path.join(folderPoze, String(id)), { recursive: true, force: true });
    }
}

/**
 * Verifica o data scrisa ca "2000-05-31": trebuie sa existe in calendar si sa fie din trecut.
 * @param {string} text
 * @returns {boolean}
 */
function verificaDataNasterii(text) {
    let data = new Date(text + "T00:00:00Z");
    return /^\d{4}-\d{2}-\d{2}$/.test(text) && !isNaN(data) && data.toISOString().startsWith(text)
        && data.getUTCFullYear() >= 1900 && data < new Date();
}

/**
 * Un sir aleator.
 * @param {string} caractere caracterele din care se alege
 * @param {number} lungime
 * @returns {string}
 */
function sirAleator(caractere, lungime) {
    let rezultat = "";
    for (let i = 0; i < lungime; i++) {
        rezultat += caractere[crypto.randomInt(caractere.length)];
    }
    return rezultat;
}

/**
 * Tokenul din linkul de confirmare: momentul inregistrarii, in secunde, urmat de 40-50 de cifre si litere (a-f, r-z).
 * @param {Date} dataAdaugare
 * @returns {string}
 */
function genereazaToken(dataAdaugare) {
    return Math.floor(dataAdaugare.getTime() / 1000) + sirAleator("0123456789abcdefrstuvwxyz", crypto.randomInt(40, 51));
}

/**
 * Un numar urmat de substantiv, cu "de" unde cere gramatica: "un minut", "5 minute", "60 de minute".
 * @param {number} numar
 * @param {string} singular forma pentru 1, cu articol
 * @param {string} plural
 * @returns {string}
 */
function cuNumar(numar, singular, plural) {
    if (numar == 1) {
        return singular;
    }
    return numar + (numar % 100 == 0 || numar % 100 >= 20 ? " de " : " ") + plural;
}

/**
 * [E8-bonus-ultima-logare] Timpul trecut de la un moment, in cuvinte.
 * @param {Date} moment
 * @returns {string} de exemplu "2 zile si 3 ore"
 */
function timpTrecut(moment) {
    let minute = Math.max(0, Math.floor((Date.now() - moment.getTime()) / 60000));
    let zile = Math.floor(minute / 1440), ore = Math.floor(minute % 1440 / 60);
    minute = minute % 60;
    let parti = [];
    if (zile > 0) {
        parti.push(cuNumar(zile, "o zi", "zile"));
    }
    if (ore > 0) {
        parti.push(cuNumar(ore, "o ora", "ore"));
    }
    // minutele conteaza doar daca nu au trecut zile intregi
    if (zile == 0 && minute > 0) {
        parti.push(cuNumar(minute, "un minut", "minute"));
    }
    return parti.join(" si ") || "mai putin de un minut";
}

/**
 * Pregateste un text scris de utilizator pentru a fi pus in HTML-ul unui e-mail.
 * @param {string} text
 * @returns {string}
 */
function escapeHtml(text) {
    return String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}

module.exports = {
    citesteFormular, stergeFisierTemporar, pregatestePoza, salveazaPoza, stergePoza,
    verificaDataNasterii, sirAleator, genereazaToken, cuNumar, timpTrecut, escapeHtml
};
