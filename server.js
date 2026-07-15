const express = require("express");

const app = express();

app.use(express.json());

const usuariosRoutes = require("./routes/usuarios");
const produtosRoutes = require("./routes/produtos");

const movimentacoesRoutes = require("./routes/movimentacoes");

app.use("/movimentacoes", movimentacoesRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/produtos", produtosRoutes);

app.get("/", (req, res) => {
    res.send("Sistema de Almoxarifado");
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});