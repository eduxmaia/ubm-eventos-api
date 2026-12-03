export function validar(esquema, corpo) {
  const resultado = esquema.safeParse(corpo ?? {});
  if (resultado.success) {
    return { erros: [], dados: resultado.data };
  }
  const erros = resultado.error.issues.map(
    (problema) => `${problema.path.join(".")}: ${problema.message}`,
  );
  return { erros, dados: null };
}
