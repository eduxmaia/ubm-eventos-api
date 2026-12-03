import { Router } from "express";
import { registrarUsuario, conferirCredenciais } from "../data/usuarios.js";
import { validarRegistro, validarLogin } from "../validacao/usuario.js";
import { gerarToken } from "../auth/token.js";

const router = Router();

router.post("/registro", async (req, res) => {
  const { erros, dados } = validarRegistro(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    const resultado = await registrarUsuario(dados);
    if (resultado.situacao === "email-em-uso") {
      return res.status(409).json({ erro: "Este e-mail já está cadastrado" });
    }
    res.status(201).json(resultado.usuario);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.post("/login", async (req, res) => {
  const { erros, dados } = validarLogin(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    const usuario = await conferirCredenciais(dados.email, dados.senha);
    if (!usuario) {
      return res.status(401).json({ erro: "E-mail ou senha incorretos" });
    }
    res.json({ token: gerarToken(usuario), usuario });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
