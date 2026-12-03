import express from "express";
import cors from "cors";
import eventosRoutes from "./routes/eventos.routes.js";
import authRoutes from "./routes/auth.routes.js";
import meRoutes from "./routes/me.routes.js";

const app = express();
const PORTA = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensagem: "UBM Eventos API no ar" });
});

app.use("/eventos", eventosRoutes);
app.use("/auth", authRoutes);
app.use("/me", meRoutes);

app.listen(PORTA, () => {
  console.log(`API rodando em http://localhost:${PORTA}`);
});
