# Juniando

Comunidade para devs em começo de carreira.

## Situação

O projeto está no começo: as telas estão sendo desenhadas, `frontend/` tem só a base do Next.js e `backend/` tem só a base da API. É um bom momento para participar desde a base.

## Stack

- Front: Next.js
- API: Express.js com Bun
- Banco: PostgreSQL com Prisma

## Estrutura

- `frontend/`: aplicação Next.js
- `backend/`: API Express.js

## Como rodar o front-end

Você precisa do Node.js 24 ou mais recente (recomendado), 22.13+ ou 20.19+. Nas versões 20 e 22, o `npm install` pode mostrar avisos `EBADENGINE`, que não impedem o uso.

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Abra http://localhost:3000.

A variável `NEXT_PUBLIC_API_URL`, em `.env.local`, define a URL da API. O front-end abre sem ela.

Antes de abrir um PR, rode `npm run lint` e `npm run build`.

## Como rodar a API

Você precisa do [Bun](https://bun.sh/docs/installation) 1.5.0 e do Docker com o Docker Compose.

```bash
cd backend
bun install
cp .env.example .env
docker compose up -d --wait
bun run db:migrate
bun run dev
```

Abra http://localhost:3001/health. A resposta deve ser `{"status":"ok"}`.

- Para mudar o banco, edite `prisma/schema.prisma` e rode `bun run db:migrate` e `bun run db:generate`.
- Para validar os dados de uma requisição, use `validate(schema, dados)`, de `src/validate.ts`, com um schema do Zod.
- Para responder com erro, lance um `HttpError`, de `src/errors.ts`. Todo erro segue o formato `{ "error": { "code", "message", "details" } }`; `details` só aparece quando há campos inválidos.

Antes de abrir um PR, rode `bun run lint` e `bun run typecheck`.

## Telas

Desenhadas no Paper: [ver o arquivo "Juniando"](https://app.paper.design/file/01MAX7W9B0SEW5A1M8EHBEP7MW/Pa1).

## Como contribuir

Você não precisa de permissão de escrita no repositório: o trabalho é feito em um fork e enviado por pull request (PR).

### 1. Escolha uma issue

Veja as [issues abertas](https://github.com/ilucaslima/juniando/issues) e comente naquela que quer fazer, para evitar trabalho duplicado. Confira o campo "Depende de": as issues citadas ali precisam estar concluídas antes. Para começar, veja a #1 e a #2.

### 2. Faça um fork e clone

Clique em **Fork** no topo desta página. Depois clone o **seu** fork, trocando `SEU-USUARIO`:

```bash
git clone https://github.com/SEU-USUARIO/juniando.git
cd juniando
git remote add upstream https://github.com/ilucaslima/juniando.git
```

### 3. Crie uma branch

Parta sempre da `main` atualizada, com uma branch por issue:

```bash
git checkout main
git pull upstream main
git checkout -b feat/2-projeto-nextjs
```

Use o número da issue no nome. Prefixos: `feat/` para funcionalidade, `fix/` para correção, `docs/` para documentação e `chore/` para configuração.

### 4. Faça as alterações

Atenda aos itens da checklist da issue. Faça commits pequenos, no formato `tipo: descrição`:

```bash
git add caminho/dos/arquivos
git commit -m "feat: cria o projeto Next.js"
git push -u origin feat/2-projeto-nextjs
```

Nunca envie senhas, chaves ou arquivos `.env`. Use `.env.example` com valores fictícios.

### 5. Abra o pull request

No GitHub, clique em **Compare & pull request**, com destino na `main` de `ilucaslima/juniando`. Na descrição:

- escreva `Closes #2` (com o número da sua issue), para linkar o PR e fechar a issue quando ele for aceito. Se o PR resolver só uma parte, use `Refs #2`;
- explique o que mudou e como testar;
- em mudanças de tela, anexe capturas.

### 6. Acompanhe a revisão

Se pedirem ajustes, faça novos commits na mesma branch e dê `git push`. O PR é atualizado sozinho.

## Licença

[MIT](LICENSE)
