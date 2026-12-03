const TIPOS = [
  "Congresso",
  "Workshop",
  "Palestra",
  "Competição",
  "Minicurso",
  "Feira",
];

const FORMATO_DATA = /^\d{2}\/\d{2}\/\d{4}$/;

function texto(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

export function validarEvento(corpo) {
  const erros = [];

  const dados = {
    titulo: texto(corpo?.titulo),
    tipo: texto(corpo?.tipo),
    data: texto(corpo?.data),
    local: texto(corpo?.local),
    vagas: corpo?.vagas,
    descricao: texto(corpo?.descricao) || null,
  };

  if (dados.titulo.length < 3) {
    erros.push("titulo: obrigatório, com pelo menos 3 caracteres");
  }
  if (!TIPOS.includes(dados.tipo)) {
    erros.push(`tipo: deve ser um destes: ${TIPOS.join(", ")}`);
  }
  if (!FORMATO_DATA.test(dados.data)) {
    erros.push("data: obrigatória, no formato dd/mm/aaaa");
  }
  if (dados.local === "") {
    erros.push("local: obrigatório");
  }
  if (!Number.isInteger(dados.vagas) || dados.vagas < 1) {
    erros.push("vagas: número inteiro maior que zero");
  }

  return { erros, dados };
}
