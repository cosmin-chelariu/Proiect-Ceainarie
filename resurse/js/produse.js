// [E6-format-entitati] filtrarea, sortarea, calculul si resetarea produselor (JavaScript in browser)

window.addEventListener("load", function () {

    // toate articolele cu produse; la filtrare doar se ascund, nu se sterg din DOM
    let produse = Array.from(document.getElementsByClassName("produs"));

    // ordinea initiala, ca resetarea sa poata anula sortarea
    produse.forEach(function (produs, indice) {
        produs.dataset.ordine = indice;
    });

    let inpIngredient = document.getElementById("inp-ingredient");
    let inpPret = document.getElementById("inp-pret");
    let inpTara = document.getElementById("inp-tara");
    let inpAn = document.getElementById("inp-an");
    let inpDescriere = document.getElementById("inp-descriere");
    let inpFaraIngrediente = document.getElementById("inp-fara-ingrediente");
    let chSalveaza = document.getElementById("salveaza-filtrare");

    // [E6-bonus-7] textul fara diacritice si cu litere mici: "Mușețel" -> "musetel"
    // NFD desparte litera de semnul diacritic (ș -> s + virgula), apoi semnele (U+0300 - U+036F) se sterg
    function normalizeaza(text) {
        return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    // valoarea aleasa din range se afiseaza in paranteza
    inpPret.oninput = function () {
        document.getElementById("info-pret").innerHTML = "(" + this.value + ")";
    };

    // ---------------- validarea inputurilor ----------------

    // marcheaza inputul ca invalid (Bootstrap: is-invalid coloreaza chenarul, eticheta flotanta si mesajul)
    function marcheaza(input, valid) {
        if (valid) {
            input.classList.remove("is-invalid");
        }
        else {
            input.classList.add("is-invalid");
        }
        return valid;
    }

    // ingredientul si tara: doar litere (si cu diacritice), spatii si cratime
    const literaSauSpatiu = /^[a-zA-ZăâîșşțţĂÂÎȘŞȚŢ\s-]*$/;

    function valideazaIngredient() {
        return marcheaza(inpIngredient, literaSauSpatiu.test(inpIngredient.value));
    }

    function valideazaTara() {
        return marcheaza(inpTara, literaSauSpatiu.test(inpTara.value));
    }

    // textarea: fara cifre si cel mult 100 de caractere
    function valideazaDescriere() {
        let text = inpDescriere.value;
        return marcheaza(inpDescriere, !/[0-9]/.test(text) && text.length <= 100);
    }

    // toate inputurile verificate inainte de filtrare / sortare / calcul
    function inputuriValide() {
        // fiecare validare se ruleaza, ca sa fie marcate toate inputurile gresite, nu doar primul
        let rezultate = [valideazaIngredient(), valideazaTara(), valideazaDescriere()];
        let valide = rezultate.every(function (r) { return r; });
        if (!valide) {
            alert("Unele filtre au valori nevalide. Corectati campurile marcate cu rosu.");
        }
        return valide;
    }

    // eticheta flotanta a textarea-ului se corecteaza singura, cand valoarea devine valida
    inpDescriere.addEventListener("input", valideazaDescriere);
    inpIngredient.addEventListener("input", valideazaIngredient);
    inpTara.addEventListener("input", valideazaTara);

    // ---------------- filtrarea ----------------

    function textDin(produs, clasa) {
        return produs.getElementsByClassName(clasa)[0].textContent;
    }

    function filtreaza() {
        let ingredientCautat = normalizeaza(inpIngredient.value);
        let pretMaxim = parseFloat(inpPret.value);
        let taraCautata = normalizeaza(inpTara.value);
        let bio = document.querySelector("input[name='gr-bio']:checked").value;
        let formeBifate = Array.from(document.querySelectorAll("input[name='gr-forma']:checked")).map(function (ch) {
            return ch.value.replaceAll("_", " ");
        });
        let an = inpAn.value;
        let cuvinteDescriere = normalizeaza(inpDescriere.value).split(/[\s,]+/).filter(function (c) { return c != ""; });
        let ingredienteNedorite = Array.from(inpFaraIngrediente.selectedOptions).map(function (opt) {
            return opt.value;
        });

        for (let produs of produse) {
            let ingrediente = textDin(produs, "val-ingrediente").split(", ");
            let pret = parseFloat(textDin(produs, "val-pret"));
            let tara = normalizeaza(textDin(produs, "val-tara"));
            let valBio = textDin(produs, "val-bio");
            let forma = textDin(produs, "val-forma");
            let anProdus = produs.getElementsByClassName("val-data")[0].getAttribute("datetime").slice(0, 4);
            let descriere = normalizeaza(textDin(produs, "val-descriere"));

            // a. macar un ingredient contine textul cautat
            let cond1 = ingrediente.some(function (ing) {
                return normalizeaza(ing).includes(ingredientCautat);
            });
            // b. pretul cel mult cat valoarea din range
            let cond2 = pret <= pretMaxim;
            // c. tara incepe cu textul scris (gol = orice tara)
            let cond3 = tara.startsWith(taraCautata);
            // d. bio: oricare / da / nu
            let cond4 = bio == "oricare" || bio == valBio;
            // e. forma e una dintre cele bifate
            let cond5 = formeBifate.includes(forma);
            // g. anul in care a aparut produsul
            let cond6 = an == "oricare" || an == anProdus;
            // f. toate cuvintele scrise apar in descriere
            let cond7 = cuvinteDescriere.every(function (cuvant) {
                return descriere.includes(cuvant);
            });
            // h. niciun ingredient nu e printre cele nedorite
            let cond8 = !ingrediente.some(function (ing) {
                return ingredienteNedorite.includes(ing);
            });

            if (cond1 && cond2 && cond3 && cond4 && cond5 && cond6 && cond7 && cond8) {
                produs.style.display = "";
            }
            else {
                produs.style.display = "none";
            }
        }
        actualizeazaNumar();

        // [E7-filtre-persistente] se salveaza ultima filtrare facuta cu checkboxul bifat
        if (chSalveaza.checked) {
            salveazaFiltre();
        }
    }

    // ---------------- [E7-filtre-persistente] salvarea filtrelor in localStorage ----------------

    // valorile tuturor filtrelor, ca text JSON
    function salveazaFiltre() {
        let filtre = {
            ingredient: inpIngredient.value,
            pret: inpPret.value,
            tara: inpTara.value,
            bio: document.querySelector("input[name='gr-bio']:checked").value,
            forme: Array.from(document.querySelectorAll("input[name='gr-forma']:checked")).map(function (ch) { return ch.value; }),
            an: inpAn.value,
            descriere: inpDescriere.value,
            faraIngrediente: Array.from(inpFaraIngrediente.selectedOptions).map(function (opt) { return opt.value; })
        };
        localStorage.setItem("filtre_produse", JSON.stringify(filtre));
    }

    // la intrarea pe pagina: valorile salvate se pun inapoi in inputuri si se filtreaza
    function restaureazaFiltre() {
        let text = localStorage.getItem("filtre_produse");
        if (!text) {
            return;
        }
        try {
            let filtre = JSON.parse(text);
            inpIngredient.value = filtre.ingredient;
            inpPret.value = filtre.pret;
            document.getElementById("info-pret").innerHTML = "(" + inpPret.value + ")";
            inpTara.value = filtre.tara;
            for (let radio of document.querySelectorAll("input[name='gr-bio']")) {
                radio.checked = radio.value == filtre.bio;
            }
            for (let ch of document.querySelectorAll("input[name='gr-forma']")) {
                ch.checked = filtre.forme.includes(ch.value);
            }
            inpAn.value = filtre.an;
            inpDescriere.value = filtre.descriere;
            for (let opt of inpFaraIngrediente.options) {
                opt.selected = filtre.faraIngrediente.includes(opt.value);
            }
            chSalveaza.checked = true;
            filtreaza();
        }
        catch (eroare) {
            localStorage.removeItem("filtre_produse");   // date stricate: pagina porneste cu filtrele implicite
        }
    }

    // [E6-bonus-15] numarul de produse afisate si [E6-bonus-3] mesajul cand nu e niciunul
    function actualizeazaNumar() {
        let afisate = produse.filter(function (produs) {
            return produs.style.display != "none";
        }).length;
        document.getElementById("nr-afisate").innerHTML = afisate;
        document.getElementById("fara-produse").hidden = afisate > 0;
    }

    document.getElementById("filtrare").onclick = function () {
        if (inputuriValide()) {
            filtreaza();
        }
    };

    // [E6-bonus-4] filtrarea se face imediat ce se schimba un input (daca valorile sunt valide)
    let inputuriFiltre = document.querySelectorAll("#filtre input, #filtre select, #filtre textarea");
    function filtrareImediata() {
        if (valideazaIngredient() && valideazaTara() && valideazaDescriere()) {
            filtreaza();
        }
    }
    for (let input of inputuriFiltre) {
        // "change" pentru checkbox, radio, select; "input" ca textul si range-ul sa filtreze inca din timpul scrierii / glisarii
        input.addEventListener("change", filtrareImediata);
        input.addEventListener("input", filtrareImediata);
    }

    // ---------------- sortarea: dupa forma (subcategorie), apoi dupa pret ----------------

    function sorteaza(semn) {
        if (!inputuriValide()) {
            return;
        }
        let container = document.getElementById("produse");
        let vector = Array.from(container.getElementsByClassName("produs"));
        vector.sort(function (a, b) {
            let formaA = textDin(a, "val-forma");
            let formaB = textDin(b, "val-forma");
            if (formaA != formaB) {
                return semn * formaA.localeCompare(formaB);
            }
            return semn * (parseFloat(textDin(a, "val-pret")) - parseFloat(textDin(b, "val-pret")));
        });
        // appendChild muta un element care exista deja la sfarsitul containerului: le pune in ordinea noua
        for (let produs of vector) {
            container.appendChild(produs);
        }
    }

    document.getElementById("sortare-cresc").onclick = function () {
        sorteaza(1);
    };
    document.getElementById("sortare-descresc").onclick = function () {
        sorteaza(-1);
    };

    // ---------------- calculul: pretul mediu al produselor afisate ----------------

    document.getElementById("calculare").onclick = function () {
        if (!inputuriValide() || document.getElementById("rezultat-calcul")) {
            return;
        }
        let preturi = produse.filter(function (produs) {
            return produs.style.display != "none";
        }).map(function (produs) {
            return parseFloat(textDin(produs, "val-pret"));
        });

        let mesaj;
        if (preturi.length == 0) {
            mesaj = "Nu e niciun produs afisat.";
        }
        else {
            let suma = preturi.reduce(function (s, p) { return s + p; }, 0);
            mesaj = "Pretul mediu al celor " + preturi.length + " produse afisate: " + (suma / preturi.length).toFixed(2) + " lei";
        }

        // div creat dinamic, cu pozitie fixa (stilizat in produse.css), sters dupa 2 secunde
        let div = document.createElement("div");
        div.id = "rezultat-calcul";
        div.innerHTML = mesaj;
        document.body.appendChild(div);
        setTimeout(function () {
            div.remove();
        }, 2000);
    };

    // ---------------- resetarea ----------------

    document.getElementById("resetare").onclick = function () {
        if (!confirm("Sigur vreti sa resetati filtrele?")) {
            return;
        }
        inpIngredient.value = "";
        inpPret.value = inpPret.max;
        document.getElementById("info-pret").innerHTML = "(" + inpPret.max + ")";
        inpTara.value = "";
        document.getElementById("bio-oricare").checked = true;
        for (let ch of document.querySelectorAll("input[name='gr-forma']")) {
            ch.checked = true;
        }
        inpAn.value = "oricare";
        inpDescriere.value = "";
        for (let opt of inpFaraIngrediente.options) {
            opt.selected = false;
        }
        for (let input of [inpIngredient, inpTara, inpDescriere]) {
            input.classList.remove("is-invalid");
        }

        // [E7-filtre-persistente] resetarea sterge si filtrarea salvata
        chSalveaza.checked = false;
        localStorage.removeItem("filtre_produse");

        // toate produsele, in ordinea initiala
        let container = document.getElementById("produse");
        produse.sort(function (a, b) {
            return a.dataset.ordine - b.dataset.ordine;
        });
        for (let produs of produse) {
            produs.style.display = "";
            container.appendChild(produs);
        }
        actualizeazaNumar();
    };

    restaureazaFiltre();
});
