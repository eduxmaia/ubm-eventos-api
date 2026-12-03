import { z } from "zod";
import { validar } from "./validar.js";

const email = z
  .string({ error: "obrigatório, no formato nome@dominio.com" })
  .trim()
  .toLowerCase()
  .pipe(z.email("obrigatório, no formato nome@dominio.com"));

const esquemaRegistro = z.object({
  nome: z
    .string({ error: "obrigatório, com pelo menos 3 caracteres" })
    .trim()
    .min(3, "obrigatório, com pelo menos 3 caracteres"),
  email,
  senha: z
    .string({ error: "obrigatória, com pelo menos 8 caracteres" })
    .min(8, "obrigatória, com pelo menos 8 caracteres")
    .max(72, "no máximo 72 caracteres"),
});

export function validarRegistro(corpo) {
  return validar(esquemaRegistro, corpo);
}

const esquemaLogin = z.object({
  email,
  senha: z.string({ error: "obrigatória" }).min(1, "obrigatória"),
});

export function validarLogin(corpo) {
  return validar(esquemaLogin, corpo);
}
