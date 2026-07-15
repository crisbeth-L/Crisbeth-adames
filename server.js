const express = require("express");

const app = express();

app.use(express.json());

let produtos = [];

app.get("/", (req, res) => {
    res.send("Sistema de Almoxarifado");
});

// Cadastrar produto
app.post("/produtos", (req, res) => {
    const produto = req.body;
    produtos.push(produto);
    res.json({ mensagem: "Produto cadastrado!" });
});

// Listar produtos
app.get("/produtos", (req, res) => {
    res.json(produtos);
});

// Entrada de estoque
app.put("/entrada/:id", (req, res) => {
    const id = req.params.id;
    const quantidade = req.body.quantidade;

    produtos[id].quantidade += quantidade;

    res.json({ mensagem: "Entrada realizada!" });
});

// Saída de estoque
app.put("/saida/:id", (req, res) => {
    const id = req.params.id;
    const quantidade = req.body.quantidade;

    produtos[id].quantidade -= quantidade;

    res.json({ mensagem: "Saída realizada!" });
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
