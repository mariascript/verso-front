# Verso

O Verso é uma comunidade literária onde pessoas podem descobrir livros, acompanhar leituras, compartilhar resenhas e interagir com outros leitores.

Este repositório contém o front-end da aplicação, desenvolvido com Next.js.

## Integrantes

- Maria de Fátima
- Kamilly Kauany
- Wanessa Santos
- Lucas Tenorio
- Gustavo Nicoletti

## Requisitos

- Node.js 20+
- npm
- Back-end do Verso rodando localmente

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Configure as variáveis de ambiente. Copie o exemplo e ajuste se necessário:

   ```bash
   cp .env.example .env.local
   ```

   Variável usada pelo front:

   | Variável | Descrição | Exemplo |
   |---|---|---|
   | `NEXT_PUBLIC_API_URL` | URL base da API do back-end | `http://localhost:8080` |

3. Suba o back-end do Verso no perfil de desenvolvimento, sem o perfil `prod`. A API deve estar disponível em `http://localhost:8080` (ou no valor configurado em `NEXT_PUBLIC_API_URL`).

4. Suba o front:

   ```bash
   npm run dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — gera o build de produção
- `npm run start` — inicia o servidor de produção
- `npm run lint` — executa o ESLint
