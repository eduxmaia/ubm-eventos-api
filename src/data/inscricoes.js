import { prisma } from "./prisma.js";

export async function criarInscricao(eventoId, usuarioId) {
  if (!Number.isInteger(eventoId)) return { situacao: "evento-inexistente" };

  try {
    return await prisma.$transaction(async (tx) => {
      const linhas = await tx.$queryRaw`
        SELECT "vagas" FROM "Evento" WHERE "id" = ${eventoId} FOR UPDATE`;
      if (linhas.length === 0) return { situacao: "evento-inexistente" };

      const inscritos = await tx.inscricao.count({ where: { eventoId } });
      if (inscritos >= linhas[0].vagas) return { situacao: "esgotado" };

      const inscricao = await tx.inscricao.create({
        data: { eventoId, usuarioId },
      });
      return { situacao: "criada", inscricao };
    });
  } catch (erro) {
    if (erro.code === "P2002") return { situacao: "duplicada" };
    if (erro.code === "P2003") return { situacao: "usuario-inexistente" };
    throw erro;
  }
}

export async function listarInscricoes(eventoId) {
  if (!Number.isInteger(eventoId)) return null;
  const evento = await prisma.evento.findUnique({
    where: { id: eventoId },
    select: { id: true },
  });
  if (!evento) return null;
  const inscricoes = await prisma.inscricao.findMany({
    where: { eventoId },
    select: { id: true, criadaEm: true, usuario: { select: { nome: true } } },
    orderBy: [{ criadaEm: "asc" }, { id: "asc" }],
  });
  return inscricoes.map((inscricao) => ({
    id: inscricao.id,
    nome: inscricao.usuario.nome,
    criadaEm: inscricao.criadaEm,
  }));
}

export async function listarMinhasInscricoes(usuarioId) {
  return prisma.inscricao.findMany({
    where: { usuarioId },
    select: {
      id: true,
      criadaEm: true,
      evento: { select: { id: true, titulo: true, data: true, local: true } },
    },
    orderBy: [{ criadaEm: "asc" }, { id: "asc" }],
  });
}
