import { Router } from "express";
import { eventos } from "../data/eventos.js";

const router = Router();

router.get("/", (req, res) => {
  res.json(eventos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const evento = eventos.find((e) => e.id === id);

  if (!evento) {
    return res.status(404).json({ erro: "Evento não encontrado" });
  }

  res.json(evento);
});

export default router;
