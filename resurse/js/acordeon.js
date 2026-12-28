// [E7-bootstrap-js] acordeoanele isi amintesc, in localStorage, daca au fost lasate deschise sau inchise

window.addEventListener("DOMContentLoaded", function () {
    const cheie = "acordeoane_deschise";   // un vector cu id-urile acordeoanelor deschise

    /** @returns {string[]} id-urile salvate */
    function citesteDeschise() {
        try {
            let salvate = JSON.parse(localStorage.getItem(cheie));
            return Array.isArray(salvate) ? salvate : [];
        }
        catch (eroare) {
            return [];
        }
    }

    for (let zona of document.querySelectorAll(".accordion-collapse")) {
        // la incarcare: cele salvate se deschid direct, fara animatie
        if (citesteDeschise().includes(zona.id)) {
            let buton = document.querySelector("[data-bs-target='#" + zona.id + "']");
            zona.classList.add("show");
            buton.classList.remove("collapsed");
            buton.setAttribute("aria-expanded", "true");
        }

        // evenimentele Bootstrap: show = incepe sa se deschida, hide = incepe sa se inchida
        zona.addEventListener("show.bs.collapse", function () {
            let deschise = citesteDeschise().filter(function (id) { return id != zona.id; });
            deschise.push(zona.id);
            localStorage.setItem(cheie, JSON.stringify(deschise));
        });
        zona.addEventListener("hide.bs.collapse", function () {
            let deschise = citesteDeschise().filter(function (id) { return id != zona.id; });
            localStorage.setItem(cheie, JSON.stringify(deschise));
        });
    }
});
