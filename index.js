// [E4-node] serverul site-ului, cu Express si EJS
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// paginile se genereaza din fisiere .ejs aflate in folderul views
app.set("view engine", "ejs");

console.log("Folderul fisierului index.js (__dirname):", __dirname);
console.log("Calea fisierului index.js (__filename):", __filename);
console.log("Folderul de lucru (process.cwd()):", process.cwd());

// folderele pe care le genereaza aplicatia; daca nu exista, sunt create
const vect_foldere = ["temp"];
for (let folder of vect_foldere) {
    let caleFolder = path.join(__dirname, folder);
    if (!fs.existsSync(caleFolder)) {
        fs.mkdirSync(caleFolder);
    }
}

// folderul static: fisierele din resurse sunt trimise asa cum sunt
app.use("/resurse", express.static(path.join(__dirname, "resurse")));

// faviconul, cerut uneori de browser direct de la server
app.get("/favicon.ico", function (req, res) {
    res.sendFile(path.join(__dirname, "resurse/ico/favicon.ico"));
});

// prima pagina, accesibila pe 3 cai
app.get(["/", "/index", "/home"], function (req, res) {
    res.render("pagini/index");
});

app.listen(8080, function () {
    console.log("Serverul a pornit: http://localhost:8080");
});
