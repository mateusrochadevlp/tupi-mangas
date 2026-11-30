type Resultado<T> = { erro: string } | { dados: T };

export const STATUS_LEITURA = ["QUERO_LER", "LENDO", "CONCLUIDO", "ABANDONADO"] as const;
export type StatusLeitura = (typeof STATUS_LEITURA)[number];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function texto(valor: unknown) {
  return typeof valor === "string" ? valor.trim() : "";
}

// ---------- autenticação ----------

export function validarCadastro(body: any): Resultado<{ name: string; email: string; password: string }> {
  const name = texto(body?.name);
  const email = texto(body?.email).toLowerCase();
  const password = typeof body?.password === "string" ? body.password : "";

  if (name.length < 2 || name.length > 100) {
    return { erro: "O nome precisa ter de 2 a 100 caracteres" };
  }
  if (email.length > 254 || !EMAIL.test(email)) {
    return { erro: "Email inválido" };
  }
  // o bcrypt só considera os 72 primeiros caracteres da senha
  if (password.length < 6 || password.length > 72) {
    return { erro: "A senha precisa ter de 6 a 72 caracteres" };
  }

  return { dados: { name, email, password } };
}

export function validarLogin(body: any): Resultado<{ email: string; password: string }> {
  const email = texto(body?.email).toLowerCase();
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || !password) {
    return { erro: "Informe email e senha" };
  }

  return { dados: { email, password } };
}

// ---------- favoritos ----------

export function validarNovoFavorito(
  body: any
): Resultado<{ mangaId: string; titulo: string; capa: string | null }> {
  const mangaId = texto(body?.mangaId);
  const titulo = texto(body?.titulo);
  const capa = typeof body?.capa === "string" && body.capa.trim() ? body.capa.trim() : null;

  if (!mangaId || mangaId.length > 100) {
    return { erro: "Envie um mangaId válido" };
  }
  if (!titulo || titulo.length > 500) {
    return { erro: "Envie um titulo válido" };
  }
  if (capa && capa.length > 500) {
    return { erro: "O endereço da capa é muito longo" };
  }

  return { dados: { mangaId, titulo, capa } };
}

type Edicao = {
  status?: StatusLeitura;
  rating?: number | null;
  lastChapter?: string | null;
};

// edição parcial: só valida e devolve os campos que vieram no corpo
export function validarEdicao(body: any): Resultado<Edicao> {
  const dados: Edicao = {};

  if (body?.status !== undefined) {
    if (!STATUS_LEITURA.includes(body.status)) {
      return { erro: `Status inválido. Use ${STATUS_LEITURA.join(", ")}` };
    }
    dados.status = body.status;
  }

  if (body?.nota !== undefined) {
    if (body.nota === null) {
      dados.rating = null;
    } else if (Number.isInteger(body.nota) && body.nota >= 1 && body.nota <= 10) {
      dados.rating = body.nota;
    } else {
      return { erro: "A nota precisa ser um número inteiro de 1 a 10" };
    }
  }

  if (body?.ultimoCapitulo !== undefined) {
    if (body.ultimoCapitulo === null) {
      dados.lastChapter = null;
    } else if (typeof body.ultimoCapitulo === "string") {
      const capitulo = body.ultimoCapitulo.trim();
      if (capitulo.length > 50) {
        return { erro: "O último capítulo pode ter no máximo 50 caracteres" };
      }
      dados.lastChapter = capitulo || null;
    } else {
      return { erro: "O último capítulo precisa ser um texto" };
    }
  }

  if (Object.keys(dados).length === 0) {
    return { erro: "Envie status, nota ou ultimoCapitulo" };
  }

  return { dados };
}