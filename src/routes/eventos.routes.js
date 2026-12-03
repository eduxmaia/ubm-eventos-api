import { Router } from "express";
import {
  listarEventos,
  buscarEventoPorId,
  criarEvento,
  atualizarEvento,
  excluirEvento,
} from "../data/eventos.js";
import { validarEvento } from "../validacao/evento.js";
import { criarInscricao, listarInscricoes } from "../data/inscricoes.js";
import { validarInscricao } from "../validacao/inscricao.js";
import { autenticar, autorizar } from "../middlewares/autenticacao.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const eventos = await listarEventos(req.query.q);
    res.json(eventos);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const evento = await buscarEventoPorId(Number(req.params.id));
    if (!evento) {
      return res.status(404).json({ erro: "Evento não encontrado" });
    }
    res.json(evento);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.post("/", autenticar, autorizar("ADMIN"), async (req, res) => {
  const { erros, dados } = validarEvento(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    const evento = await criarEvento(dados);
    res.status(201).json(evento);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.put("/:id", autenticar, autorizar("ADMIN"), async (req, res) => {
  const { erros, dados } = validarEvento(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    const id = Number(req.params.id);
    const evento = await atualizarEvento(id, dados);
    if (!evento) {
      return res.status(404).json({ erro: "Evento não encontrado" });
    }
    res.json(evento);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.delete("/:id", autenticar, autorizar("ADMIN"), async (req, res) => {
  try {
    const evento = await excluirEvento(Number(req.params.id));
    if (!evento) {
      return res.status(404).json({ erro: "Evento não encontrado" });
    }
    res.status(204).end();
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.post("/:id/inscricoes", async (req, res) => {
  const { erros, dados } = validarInscricao(req.body);
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados inválidos", detalhes: erros });
  }
  try {
    const resultado = await criarInscricao(Number(req.params.id), dados);

    if (resultado.situacao === "evento-inexistente") {
      return res.status(404).json({ erro: "Evento não encontrado" });
    }
    if (resultado.situacao === "esgotado") {
      return res.status(409).json({ erro: "Vagas esgotadas para este evento" });
    }
    if (resultado.situacao === "duplicada") {
      return res
        .status(409)
        .json({ erro: "Este e-mail já está inscrito neste evento" });
    }
    res.status(201).json(resultado.inscricao);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

router.get("/:id/inscricoes", async (req, res) => {
  try {
    const inscritos = await listarInscricoes(Number(req.params.id));
    if (!inscritos) {
      return res.status(404).json({ erro: "Evento não encontrado" });
    }
    res.json(inscritos);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao acessar o banco de dados" });
  }
});

export default router;
