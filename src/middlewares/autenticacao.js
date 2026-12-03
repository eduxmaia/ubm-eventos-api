import { verificarToken } from "../auth/token.js";

export function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization ?? "";
  const [tipo, token] = cabecalho.split(" ");
  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ erro: "Faça login para continuar" });
  }
  let carga;
  try {
    carga = verificarToken(token);
  } catch {
    return res
      .status(401)
      .json({ erro: "Sessão inválida ou expirada: faça login novamente" });
  }
  req.usuario = {
    id: Number(carga.sub),
    nome: carga.nome,
    perfil: carga.perfil,
  };
  next();
}

export function autorizar(...perfis) {
  return (req, res, next) => {
    if (!perfis.includes(req.usuario?.perfil)) {
      return res.status(403).json({
        erro: "Acesso negado: seu perfil não tem permissão para esta ação",
      });
    }
    next();
  };
}
