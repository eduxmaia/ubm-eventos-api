import { Router } from "express";
import { autenticar } from "../middlewares/autenticacao.js";
import { buscarUsuarioPorId } from "../data/usuarios.js";
import { listarMinhasInscricoes } from "../data/inscricoes.js";

const router = Router();

router.get("/", autenticar, async (req, res) => {
  try {
    const usuario = await buscarUsuarioPorId(req.usuario.id);
    if (!usuario) {
      return res
        .status(401)
        .json({ erro: "Sessão inválida ou expirada: faça login novamente" });
    }
    res.json(usuario);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.get("/inscricoes", autenticar, async (req, res) => {
  try {
    const inscricoes = await listarMinhasInscricoes(req.usuario.id);
    res.json(inscricoes);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
