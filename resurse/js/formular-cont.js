// [E8-utilizatori] verificarile din browser pentru inregistrare si profil; serverul le verifica din nou

window.addEventListener("DOMContentLoaded", function () {
    let formular = document.getElementById("formular-cont");
    if (formular) {
        formular.onsubmit = function (eveniment) {
            let valoare = function (nume) {
                let input = formular.elements[nume];
                return input ? input.value : "";
            };
            let probleme = [];

            for (let input of formular.querySelectorAll("[required]")) {
                if (input.value.trim() == "") {
                    probleme.push("Completati campul: " + input.labels[0].textContent.replace("*", "").trim() + ".");
                }
            }
            // litera la inceput, 4 cifre la final, cel mult 10 caractere
            if (!/^[a-zA-Z][a-zA-Z0-9_]{0,5}[0-9]{4}$/.test(valoare("username"))) {
                probleme.push("Username-ul trebuie sa aiba cel mult 10 caractere, sa inceapa cu o litera si sa se termine cu 4 cifre.");
            }
            for (let nume of ["nume", "prenume"]) {
                if (!/^\p{Lu}\p{L}*([ -]\p{L}+)*$/u.test(valoare(nume).trim())) {
                    probleme.push("Campul " + nume + " trebuie sa inceapa cu litera mare si sa contina doar litere, spatii sau cratime.");
                }
            }
            // la inregistrare parola noua e "parola", in profil e "parola_noua" (care poate lipsi)
            let laInregistrare = formular.elements["parola2"] !== undefined;
            let parola = valoare(laInregistrare ? "parola" : "parola_noua");
            let reintrodusa = valoare(laInregistrare ? "parola2" : "parola_noua2");
            if (parola != reintrodusa) {
                probleme.push("Cele doua parole nu sunt egale.");
            }
            if (parola != "" && !(parola.length >= 8 && /[a-z]/.test(parola) && /[A-Z]/.test(parola) && /[0-9]/.test(parola))) {
                probleme.push("Parola trebuie sa aiba cel putin 8 caractere, cu litere mari, litere mici si cifre.");
            }

            let zona = document.getElementById("probleme-client");
            zona.replaceChildren();
            zona.hidden = probleme.length == 0;
            if (probleme.length > 0) {
                eveniment.preventDefault();   // formularul nu se mai trimite
                let lista = document.createElement("ul");
                for (let problema of probleme) {
                    let element = document.createElement("li");
                    element.textContent = problema;
                    lista.appendChild(element);
                }
                zona.appendChild(lista);
            }
        };
    }

    // [E8-bonus-sugestii] click pe un username propus: ajunge in formular
    for (let buton of document.querySelectorAll(".sugestie-username")) {
        buton.onclick = function () {
            document.getElementById("inp-username").value = buton.textContent;
        };
    }

    // [E8-administrare] confirmare inainte de stergerea unui produs
    for (let form of document.querySelectorAll(".formular-stergere")) {
        form.onsubmit = function () {
            return confirm("Sigur vreti sa stergeti produsul " + form.dataset.nume + "?");
        };
    }
});
