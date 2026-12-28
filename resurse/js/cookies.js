// [E7-animatie-banner] functii pentru cookie-uri si bannerul de acceptare

// cat timp ramane acceptat bannerul: o saptamana, in milisecunde (la prezentare: 6000, adica 6 secunde)
const DURATA_ACCEPTARE = 7 * 24 * 60 * 60 * 1000;

/**
 * Creeaza sau modifica un cookie, valabil pe tot site-ul.
 * @param {string} nume
 * @param {string} valoare
 * @param {number} durata peste cate milisecunde expira
 */
function setCookie(nume, valoare, durata) {
    let dataExpirare = new Date(Date.now() + durata);
    // encodeURIComponent: valoarea poate avea spatii, diacritice sau ";", care altfel ar strica textul cookie-ului
    document.cookie = nume + "=" + encodeURIComponent(valoare) + "; expires=" + dataExpirare.toUTCString() + "; path=/; SameSite=Lax";
}

/**
 * Citeste un cookie.
 * @param {string} nume
 * @returns {string | null} valoarea, sau null daca nu exista (ori a expirat)
 */
function getCookie(nume) {
    // document.cookie arata asa: "nume1=valoare1; nume2=valoare2"
    for (let bucata of document.cookie.split("; ")) {
        if (bucata.startsWith(nume + "=")) {
            return decodeURIComponent(bucata.substring(nume.length + 1));
        }
    }
    return null;
}

/**
 * Sterge un cookie: ii pune o data de expirare din trecut.
 * @param {string} nume
 */
function deleteCookie(nume) {
    document.cookie = nume + "=; expires=" + new Date(0).toUTCString() + "; path=/; SameSite=Lax";
}

/** Sterge toate cookie-urile site-ului. */
function deleteAllCookies() {
    for (let bucata of document.cookie.split("; ")) {
        if (bucata != "") {
            deleteCookie(bucata.split("=")[0]);
        }
    }
}

// se ruleaza imediat, in head: daca bannerul a fost deja acceptat, nu mai apare deloc
if (getCookie("acceptat_banner")) {
    document.documentElement.classList.add("cookies-acceptate");
}

window.addEventListener("DOMContentLoaded", function () {
    document.getElementById("ok_cookies").onclick = function () {
        setCookie("acceptat_banner", "true", DURATA_ACCEPTARE);
        document.documentElement.classList.add("cookies-acceptate");
    };

    // [E7-cookie-ultimul-produs] pagina unui produs il memoreaza pentru 30 de zile
    let paginaProdus = document.querySelector("#pagina-produs article");
    if (paginaProdus) {
        let produs = { id: paginaProdus.id.replace("ar_ent_", ""), nume: paginaProdus.querySelector("h2").textContent };
        setCookie("ultimul_produs", JSON.stringify(produs), 30 * 24 * 60 * 60 * 1000);
    }

    // [E7-cookie-ultimul-produs] prima pagina il afiseaza, cu link
    let zonaUltimul = document.getElementById("ultimul-produs");
    let cookieProdus = getCookie("ultimul_produs");
    if (zonaUltimul && cookieProdus) {
        try {
            let produs = JSON.parse(cookieProdus);
            let link = zonaUltimul.querySelector("a");
            link.href = "/produs/" + encodeURIComponent(produs.id);
            link.textContent = produs.nume;
            zonaUltimul.hidden = false;
        }
        catch (eroare) {
            deleteCookie("ultimul_produs");   // valoare stricata
        }
    }
});
