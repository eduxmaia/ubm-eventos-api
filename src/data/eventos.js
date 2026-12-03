import { prisma } from "./prisma.js";

export async function listarEventos(busca) {
  return prisma.evento.findMany({
    where: busca
      ? { titulo: { contains: busca, mode: "insensitive" } }
      : undefined,
    orderBy: { id: "asc" },
  });
}

export async function buscarEventoPorId(id) {
  if (!Number.isInteger(id)) return null;
  return prisma.evento.findUnique({ where: { id } });
}

export async function criarEvento(dados) {
  return prisma.evento.create({ data: dados });
}

export async function atualizarEvento(id, dados) {
  if (!Number.isInteger(id)) return null;
  try {
    return await prisma.evento.update({ where: { id }, data: dados });
  } catch (erro) {
    if (erro.code === "P2025") return null;
    throw erro;
  }
}

export async function excluirEvento(id) {
  if (!Number.isInteger(id)) return null;
  try {
    return await prisma.evento.delete({ where: { id } });
  } catch (erro) {
    if (erro.code === "P2025") return null;
    throw erro;
  }
}
