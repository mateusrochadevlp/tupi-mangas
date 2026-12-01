const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

// o AuthProvider registra aqui o que fazer quando a API recusa o token
let aoSessaoInvalida: (() => void) | null = null;

export function definirAoSessaoInvalida(funcao: (() => void) | null) {
  aoSessaoInvalida = funcao;
}

export async function api<T = unknown>(
  caminho: string,
  opcoes: RequestInit = {},
  token?: string | null
): Promise<T> {
  const resposta = await fetch(`${BASE_URL}${caminho}`, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opcoes.headers,
    },
  });

  const dados = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    // 401 numa requisição que enviou token = sessão inválida ou expirada.
    // (o 401 de senha errada no login não envia token, então não cai aqui)
    if (resposta.status === 401 && token) aoSessaoInvalida?.();
    throw new Error(dados?.erro ?? dados?.mensagem ?? `Erro ${resposta.status}`);
  }

  return dados as T;
}