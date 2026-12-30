// [E8-bonus-fetch] resetarea parolei din pagina Utilizatori, fara reincarcarea paginii

window.addEventListener("DOMContentLoaded", function () {
    let mesaj = document.getElementById("mesaj-resetare");
    for (let formular of document.querySelectorAll(".formular-resetare")) {
        formular.onsubmit = async function (eveniment) {
            eveniment.preventDefault();   // formularul nu se mai trimite in modul obisnuit
            let buton = formular.querySelector("button");
            buton.disabled = true;
            let rezultat = { ok: false, mesaj: "Parola nu a putut fi resetata." };
            try {
                let raspuns = await fetch(formular.action, {
                    method: "POST",
                    headers: { Accept: "application/json" },   // serverul raspunde cu JSON in loc de pagina
                    body: new URLSearchParams(new FormData(formular))
                });
                rezultat = await raspuns.json();
            }
            catch (eroare) {
                console.error("Eroare la resetarea parolei:", eroare);
            }
            mesaj.textContent = rezultat.mesaj;
            mesaj.className = "alert " + (rezultat.ok ? "alert-success" : "alert-danger");
            mesaj.hidden = false;
            buton.disabled = false;
        };
    }
});
