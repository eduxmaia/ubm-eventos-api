import { z } from "zod";
import { validar } from "./validar.js";

const TIPOS = [
  "Congresso",
  "Workshop",
  "Palestra",
  "Competição",
  "Minicurso",
  "Feira",
];

const FORMATO_DATA = /^\d{2}\/\d{2}\/\d{4}$/;

export const esquemaEvento = z.object({
  titulo: z
    .string({ error: "obrigatório, com pelo menos 3 caracteres" })
    .trim()
    .min(3, "obrigatório, com pelo menos 3 caracteres"),
  tipo: z.enum(TIPOS, { error: `deve ser um destes: ${TIPOS.join(", ")}` }),
  data: z
    .string({ error: "obrigatória, no formato dd/mm/aaaa" })
    .trim()
    .regex(FORMATO_DATA, "obrigatória, no formato dd/mm/aaaa"),
  local: z.string({ error: "obrigatório" }).trim().min(1, "obrigatório"),
  vagas: z
    .number({ error: "número inteiro maior que zero" })
    .int("número inteiro maior que zero")
    .min(1, "número inteiro maior que zero"),
  descricao: z
    .string({ error: "opcional; se enviada, deve ser um texto" })
    .trim()
    .nullish()
    .transform((texto) => texto || null),
});

export function validarEvento(corpo) {
  return validar(esquemaEvento, corpo);
}
