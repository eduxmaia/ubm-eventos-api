import { prisma } from "./prisma.js";

export async function criarInscricao(eventoId, dados) {
  if (!Number.isInteger(eventoId)) return { situacao: "evento-inexistente" };

  try {
    return await prisma.$transaction(async (tx) => {
      const linhas = await tx.$queryRaw`
        SELECT "vagas" FROM "Evento" WHERE "id" = ${eventoId} FOR UPDATE`;
      if (linhas.length === 0) return { situacao: "evento-inexistente" };

      const inscritos = await tx.inscricao.count({ where: { eventoId } });
      if (inscritos >= linhas[0].vagas) return { situacao: "esgotado" };

      const inscricao = await tx.inscricao.create({
        data: { ...dados, eventoId },
      });
      return { situacao: "criada", inscricao };
    });
  } catch (erro) {
    if (erro.code === "P2002") return { situacao: "duplicada" };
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
  return await prisma.inscricao.findMany({
    where: { eventoId },
    select: { id: true, nome: true, criadaEm: true },
    orderBy: [{ criadaEm: "asc" }, { id: "asc" }],
  });
}
