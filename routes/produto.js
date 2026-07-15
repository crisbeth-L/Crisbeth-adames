const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {

    if (req.usuario.perfil == 0 || req.usuario.perfil == 1) {
        return res.json({ mensagem: "Lista de produtos" });
    }

    return res.status(403).json({ mensagem: "Acesso negado." });
});

// Cadastrar produto
router.post("/", (req, res) => {

    if (req.usuario.perfil == 0 || req.usuario.perfil == 1) {
        return res.json({ mensagem: "Produto cadastrado!" });
    }

    return res.status(403).json({ mensagem: "Acesso negado." });
});


router.put("/:id", (req, res) => {

    if (req.usuario.perfil == 0 || req.usuario.perfil == 1) {
        return res.json({ mensagem: "Produto atualizado!" });
    }

    return res.status(403).json({ mensagem: "Acesso negado." });
});


router.delete("/:id", (req, res) => {

    if (req.usuario.perfil != 1) {
        return res.status(403).json({
            mensagem: "Apenas administradores podem excluir produtos."
        });
    }

    return res.json({
        mensagem: "Produto excluído!"
    });
});

module.exports = router;