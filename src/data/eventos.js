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
  const evento = await prisma.evento.findUnique({
    where: { id },
    include: { _count: { select: { inscricoes: true } } },
  });
  if (!evento) return null;
  const { _count, ...dados } = evento;
  return {
    ...dados,
    inscritos: _count.inscricoes,
    vagasRestantes: dados.vagas - _count.inscricoes,
  };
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
