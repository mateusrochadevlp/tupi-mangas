# Tupi Mangás API

Backend de um aplicativo mobile de leitura de mangás. A API cuida do cadastro e login de usuários e dos favoritos (salvos no PostgreSQL), e consome a [API da MangaDex](https://api.mangadex.org/docs/) para o catálogo, a busca, os capítulos e as páginas do leitor.

O aplicativo mobile que usa esta API fica na pasta/repositório `tupi-mangas-mobile`.

## Tecnologias

- Node.js 20+ e Express 5
- TypeScript (executado com `tsx`)
- Prisma ORM 6 e PostgreSQL 17
- JWT (`jsonwebtoken`) e `bcryptjs` para autenticação
- API externa: MangaDex
- Docker Compose (banco local) ou Neon (banco na nuvem)

## Pré-requisitos

- [Node.js](https://nodejs.org) 20 ou superior
- [Git](https://git-scm.com)
- Para o banco local: [Docker Desktop](https://www.docker.com/products/docker-desktop), aberto e em execução
- Para o banco na nuvem: uma conta gratuita no [Neon](https://neon.com)

## Como executar

### 1. Instalar as dependências

Dentro da pasta da API (`tupi-mangas-api`):

```bash
npm install
```

### 2. Criar o arquivo de variáveis de ambiente

```bash
cp .env.example .env
```

No Windows (CMD): `copy .env.example .env`

O arquivo `.env` guarda senhas e nunca deve ser enviado ao GitHub (já está no `.gitignore`).

### 3. Configurar o banco de dados

Escolha **uma** das opções.

**Opção A: PostgreSQL local com Docker (recomendada para desenvolver)**

Suba o banco (ele fica na porta `5434`):

```bash
docker compose up -d
```

As URLs padrão do `.env.example` já apontam para esse banco, então não é preciso alterar nada nelas.

**Opção B: Neon (nuvem)**

1. Crie um projeto em [neon.com](https://neon.com) (Postgres 17).
2. No painel do projeto, clique em **Connect** e desmarque **Connection pooling**. O endereço da URL não pode conter `-pooler`.
3. Copie a connection string e cole nas duas variáveis do seu `.env`, com o mesmo valor:

```
DATABASE_URL="postgresql://USUARIO:SENHA@ep-xxxx.sa-east-1.aws.neon.tech/NOME_DO_BANCO?sslmode=require"
DIRECT_URL="postgresql://USUARIO:SENHA@ep-xxxx.sa-east-1.aws.neon.tech/NOME_DO_BANCO?sslmode=require"
```

### 4. Definir o segredo do token

No `.env`, troque o valor de `JWT_SECRET` por um texto longo e aleatório:

```
JWT_SECRET="um_texto_bem_grande_e_aleatorio_aqui"
```

### 5. Criar as tabelas

Gere o client do Prisma e aplique as migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

Ao final deve aparecer que as migrations foram aplicadas com sucesso. Isso cria as tabelas `User` e `Favorite` no banco.

### 6. Iniciar o servidor

```bash
npm run dev
```

O servidor roda em `http://localhost:3333`. Para conferir, abra esse endereço no navegador: deve aparecer `{"mensagem":"API de mangás funcionando"}`.

## Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | URL de conexão do PostgreSQL |
| `DIRECT_URL` | Mesma URL, usada pelo Prisma nas migrations |
| `JWT_SECRET` | Texto secreto usado para assinar o token de login |
| `PORT` | Porta do servidor (opcional, padrão `3333`) |

## Conectar o aplicativo mobile

No `.env` do `tupi-mangas-mobile`, aponte `EXPO_PUBLIC_API_URL` para esta API, por exemplo `http://SEU_IP:3333` (o IP do computador que roda a API, com o celular na mesma rede Wi-Fi). Veja o README do aplicativo para os próximos passos.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor e reinicia a cada alteração |
| `npm start` | Inicia o servidor |
| `npm run typecheck` | Verifica os tipos do TypeScript |

## Problemas comuns

- **`Can't reach database server` ou erro de conexão (Docker):** confira se o Docker Desktop está aberto e se o banco está de pé com `docker compose ps`. Se não estiver, rode `docker compose up -d`.
- **`Environment variable not found: DIRECT_URL`:** a variável não está no seu `.env`. Copie de novo a partir do `.env.example`.
- **A migration trava ou demora muito (Neon):** provavelmente a URL tem `-pooler`. Volte ao Connect, desmarque "Connection pooling" e use a URL