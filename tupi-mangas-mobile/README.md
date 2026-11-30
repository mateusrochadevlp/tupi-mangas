# Tupi Mangás (app)

App mobile para ler mangás, feito com Expo e React Native. Usa a API do projeto **tupi-mangas-api** (backend), que busca os dados na MangaDex e guarda usuários e favoritos no PostgreSQL.

## Funcionalidades

- Cadastro e login
- Catálogo com busca e "Carregar mais obras"
- Detalhes do mangá e lista de capítulos
- Leitor de páginas com zoom
- Favoritos (adicionar, editar e remover)

## Pré-requisitos

- [Node.js](https://nodejs.org) 20 ou superior
- [Git](https://git-scm.com)
- App **Expo Go** instalado no celular

## Como rodar

### 1. Instalar as dependências

Dentro da pasta `tupi-mangas-mobile`:

```
npm install
```

### 2. Criar o arquivo `.env`

```
cp .env.example .env
```

No Windows (CMD): `copy .env.example .env`

O app usa uma única variável, `EXPO_PUBLIC_API_URL`, que diz onde está a API. Escolha **uma** das opções abaixo.

### 3. Definir o endereço da API

**Opção A: API publicada (Render)**

Peça a URL ao responsável pelo projeto e coloque no `.env`:

```
EXPO_PUBLIC_API_URL=https://SEU-SERVICO.onrender.com
```

A primeira requisição depois de um tempo parado pode demorar até 1 minuto, porque a hospedagem gratuita "dorme" quando não é usada.

**Opção B: API rodando no seu computador (IP local)**

Com a API rodando na sua máquina (veja o README do `tupi-mangas-api`, porta `3333`):

1. Descubra o IP do computador:
   - **Windows:** rode `ipconfig` no CMD e copie o **Endereço IPv4** do adaptador Wi-Fi.
   - **Mac / Linux:** rode `ifconfig` (ou `ip a`) e copie o IP da interface Wi-Fi.
2. Coloque no `.env`:

```
EXPO_PUBLIC_API_URL=http://SEU_IP:3333
```

Exemplo: `http://192.168.0.15:3333`

Regras:

- O celular e o computador precisam estar **na mesma rede Wi-Fi**.
- O IP muda conforme a rede. Se parar de funcionar, rode `ipconfig` de novo e atualize o `.env`.
- Não use `localhost` nem `127.0.0.1`: no celular, isso aponta para o próprio celular.

### 4. Iniciar o app

```
npx expo start -c
```

Use sempre o `-c` depois de alterar o `.env`, senão o app continua com o endereço antigo.

### 5. Abrir no celular

Abra o **Expo Go** e leia o QR code do terminal.

## Trocar entre Render e IP local

Edite a linha do `.env` e reinicie com `npx expo start -c`:

| Quero usar | Linha do `.env` |
| --- | --- |
| API do Render | `EXPO_PUBLIC_API_URL=https://SEU-SERVICO.onrender.com` |
| API no meu PC | `EXPO_PUBLIC_API_URL=http://SEU_IP:3333` |

Escreva a linha **uma única vez**, sem aspas, sem espaços e sem `/` no final. Mantenha o `http://` ou `https://`.

Cada API usa o seu próprio banco, então uma conta criada em uma não existe na outra.

## Problemas comuns

- **`no protocol` ou `MalformedURLException`:** a linha do `.env` está errada, geralmente com `EXPO_PUBLIC_API_URL=` repetido dentro do valor.
- **Mudei o `.env` e nada mudou:** reinicie com `npx expo start -c`.
- **`Network request failed` com IP local:** confira se a API está rodando, se o celular e o computador estão no mesmo Wi-Fi e se o IP do `.env` ainda é o atual.
- **Demora na primeira requisição ao Render:** é a hospedagem acordando. Espere até 1 minuto.

## Tecnologias

Expo, React Native, Expo Router, TypeScript.