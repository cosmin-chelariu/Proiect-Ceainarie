// [E6-tema] tema light / dark, memorata in localStorage (se pastreaza pe toate paginile si la urmatoarea vizita)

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
    };
});
