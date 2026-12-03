const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function texto(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

export function validarInscricao(corpo) {
  const erros = [];

  const dados = {
    nome: texto(corpo?.nome),
    email: texto(corpo?.email).toLowerCase(),
  };

  if (dados.nome.length < 3) {
    erros.push("nome: obrigatório, com pelo menos 3 caracteres");
  }
  if (!FORMATO_EMAIL.test(dados.email)) {
    erros.push("email: obrigatório, no formato nome@dominio.com");
  }

  return { erros, dados };
}
