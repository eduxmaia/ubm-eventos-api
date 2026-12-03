import "dotenv/config";
import jwt from "jsonwebtoken";

const SEGREDO = process.env.JWT_SECRET;

if (!SEGREDO) {
  throw new Error("JWT_SECRET ausente no .env: a API não pode emitir tokens");
}

export function gerarToken(usuario) {
  return jwt.sign(
    { nome: usuario.nome, perfil: usuario.perfil },
    SEGREDO,
    { subject: String(usuario.id), expiresIn: "2h" },
  );
}

export function verificarToken(token) {
  return jwt.verify(token, SEGREDO, { algorithms: ["HS256"] });
}
