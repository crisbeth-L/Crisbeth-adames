const express = require("express");
const router = express.Router();
const pool = require("../config/db");

router.post("/login", async (req, res) => {

    const { email, senha } = req.body;

    try {

        const resultado = await pool.query(
            "SELECT id, nome, perfil FROM usuarios WHERE email = $1 ",
            [email]
        );

        if (resultado.rows.length === 0) {
            return res.status(401).json({
                mensagem: "E-mail invalido!"
            });
        }

        const usuario = resultado.rows[0];

        res.json({
            mensagem: "Login realizado com sucesso!",
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                perfil: usuario.perfil
            }
        });

    } catch (erro) {

        res.status(500).json({
            mensagem: "Erro no servidor."
        });

    }

});

module.exports = router;