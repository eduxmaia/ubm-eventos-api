import bcrypt from "bcrypt";
import { prisma } from "./prisma.js";

const CUSTO = 10;

const CAMPOS_PUBLICOS = {
  id: true,
  nome: true,
  email: true,
  perfil: true,
  criadoEm: true,
};

export async function registrarUsuario({ nome, email, senha }) {
  const senhaHash = await bcrypt.hash(senha, CUSTO);
  try {
    const usuario = await prisma.usuario.create({
      data: { nome, email, senhaHash },
      select: CAMPOS_PUBLICOS,
    });
    return { situacao: "criado", usuario };
  } catch (erro) {
    if (erro.code === "P2002") return { situacao: "email-em-uso" };
    throw erro;
  }
}
