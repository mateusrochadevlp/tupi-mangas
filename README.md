# Tupi Mangás

Aplicativo mobile para ler mangás. O usuário cria uma conta, busca obras, lê os capítulos pelo celular e organiza seus favoritos com status de leitura, nota e último capítulo lido.

Projeto da avaliação prática de Desenvolvimento Full Stack Mobile, feito por **Ítalo Theylo** e **Mateus Rocha**.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| [`tupi-mangas-mobile`](./tupi-mangas-mobile) | Aplicativo (React Native com Expo) |
| [`tupi-mangas-api`](./tupi-mangas-api) | Backend (Node.js, Express, Prisma e PostgreSQL) |

## Tecnologias

- **Mobile:** React Native, Expo, Expo Router, TypeScript
- **Backend:** Node.js, Express, TypeScript, JWT, bcryptjs
- **Banco de dados:** PostgreSQL com Prisma ORM
- **API externa:** MangaDex

## Como executar

1. Suba a API: [README da API](./tupi-mangas-api/README.md)
2. Rode o app: [README do app](./tupi-mangas-mobile/README.md)