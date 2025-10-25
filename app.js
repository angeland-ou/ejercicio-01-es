const express = require("express");
const app = express();
const path = require("path");
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

app.get("/bienvenida", (req, res) => {
    res.render("bienvenida", { nombre: "Pepito"});
});

app.get("/", (req, res) => {
    res.send("Prueba de funcionamiento animales la turra");
});

app.get("/edad-perruna/:edadHumana", (req, res) => {
    const edadHumana = Number(req.params.edadHumana);
    res.send(`Tu perro tendría ${edadHumana * 7} años humanos`);
});

app.get("/numeros-impares", (req, res) => {
    const impares = [];
    for (let i = 1; i <= 15; i++) {
        if (i % 2 !== 0) impares.push(i);
    }
    res.json(impares);
});

// Comprobar que está escuchando por el puerto especificado
app.listen(PORT, () => {
    console.log(`🚀 Servidor arrancado y escuchando en el puerto ${PORT}`);
});