const express = require("express");
const router = express.Router();
const pool = require("../config/db");

router.post("/entrada", async (req, res) => {

    const { produto_id, usuario_id, quantidade } = req.body;

    try {

       
        await pool.query(
            "UPDATE produtos SET quantidade = quantidade + $1 WHERE id = $2",
            [quantidade, produto_id]
        );

       
        await pool.query(
            `INSERT INTO movimentacoes
            (produto_id, usuario_id, tipo, quantidade)
            VALUES ($1, $2, 'entrada', $3)`,
            [produto_id, usuario_id, quantidade]
        );

        res.json({
            mensagem: "Entrada registrada com sucesso!"
        });

    } catch (erro) {

        console.log(erro);

        res.status(500).json({
            mensagem: "Erro ao registrar entrada."
        });

    }

});

router.post("/saida", async (req, res) => {

    const { produto_id, usuario_id, quantidade } = req.body;

    try {
        await pool.query(
            "UPDATE produtos SET quantidade = quantidade - $1 WHERE id = $2",
            [quantidade, produto_id]
        );

      
        await pool.query(
            `INSERT INTO movimentacoes
            (produto_id, usuario_id, tipo, quantidade)
            VALUES ($1, $2, 'saida', $3)`,
            [produto_id, usuario_id, quantidade]
        );

        res.json({
            mensagem: "Saída registrada com sucesso!"
        });

    } catch (erro) {

        console.log(erro);

        res.status(500).json({
            mensagem: "Erro ao registrar saída."
        });

    }

});

router.get("/historico", async (req, res) => {

    try {

        const resultado = await pool.query(

            `SELECT
                m.id,
                p.nome AS produto,
                u.nome AS usuario,
                m.tipo,
                m.quantidade,
                m.data_movimento
            FROM movimentacoes m
            INNER JOIN produtos p
                ON p.id = m.produto_id
            INNER JOIN usuarios u
                ON u.id = m.usuario_id
            ORDER BY m.data_movimento DESC`

        );

        res.json(resultado.rows);

    } catch (erro) {

        console.log(erro);

        res.status(500).json({
            mensagem: "Erro ao consultar movimentações."
        });

    }

});

module.exports = router;