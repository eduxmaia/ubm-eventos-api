-- Preserva os dados existentes, migrando as inscrições por e-mail para o usuário.
DROP INDEX "Inscricao_eventoId_email_key";

ALTER TABLE "Inscricao" ADD COLUMN "usuarioId" INTEGER;

UPDATE "Inscricao" AS i
SET "usuarioId" = u."id"
FROM "Usuario" AS u
WHERE lower(i."email") = lower(u."email");

ALTER TABLE "Inscricao" ALTER COLUMN "usuarioId" SET NOT NULL;

ALTER TABLE "Inscricao" DROP COLUMN "nome";
ALTER TABLE "Inscricao" DROP COLUMN "email";

CREATE UNIQUE INDEX "Inscricao_eventoId_usuarioId_key" ON "Inscricao"("eventoId", "usuarioId");

ALTER TABLE "Inscricao" ADD CONSTRAINT "Inscricao_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
