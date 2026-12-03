import express from "express";

const app = express();
const PORTA = 3001;

app.get("/", (req, res) => {
  res.json({ mensagem: "UBM Eventos API no ar" });
});

app.listen(PORTA, () => {
  console.log(`API rodando em http://localhost:${PORTA}`);
});
