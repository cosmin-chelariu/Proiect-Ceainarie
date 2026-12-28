// [E6-tema] tema light / dark, memorata in localStorage (se pastreaza pe toate paginile si la urmatoarea vizita)

// [E8-utilizatori] daca e cineva logat, tema lui (trimisa de server intr-un meta) are prioritate
let metaTema = document.querySelector("meta[name='tema-utilizator']");
if (metaTema) {
    localStorage.setItem("tema", metaTema.content);
}

// se ruleaza imediat, in head: daca tema salvata e "dark", o aplicam inainte ca pagina sa fie desenata
if (localStorage.getItem("tema") == "dark") {
    document.documentElement.classList.add("dark");
    document.documentElement.setAttribute("data-bs-theme", "dark");   // si componentele Bootstrap trec pe tema intunecata
}

window.addEventListener("DOMContentLoaded", function () {
    let comutator = document.getElementById("schimba-tema");
    if (!comutator) {
        return;
    }
    // switch-ul arata tema curenta
    comutator.checked = document.documentElement.classList.contains("dark");

    comutator.onchange = function () {
        if (this.checked) {
            document.documentElement.classList.add("dark");
            document.documentElement.setAttribute("data-bs-theme", "dark");
            localStorage.setItem("tema", "dark");
        }
        else {
            document.documentElement.classList.remove("dark");
            document.documentElement.removeAttribute("data-bs-theme");
            localStorage.removeItem("tema");
        }

        // [E8-bonus-tema] pentru utilizatorul logat, tema se salveaza si pe server
        if (metaTema) {
            fetch("/tema", {
                method: "POST",
                body: new URLSearchParams({ tema: this.checked ? "dark" : "light" }),
                keepalive: true   // cererea se termina chiar daca se schimba pagina
            }).catch(function (eroare) {
                console.error("Tema nu s-a putut salva:", eroare);
            });
        }
    };
});
