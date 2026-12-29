## Tecnologias 
- Nestjs
- TypeORM
- React

## Rodando com Docker

Na primeira vez, crie o `.env` e troque as senhas de exemplo (ele não vai para o Git):

```bash
cp .env.example .env
```

Iniciar:

```bash
docker compose up --build
```

Parar (os dados do banco são mantidos):

```bash
docker compose down
```

| Serviço | Endereço |
| --- | --- |
| Web (React) | http://localhost:5173 |
| API (NestJS) | http://localhost:3000 |
| MySQL | `localhost:3307`, com o banco, usuário e senha definidos no `.env` |

- Alterações em `server/src`, `web/src` e `web/public` recarregam sozinhas. Para dependências ou arquivos de configuração, rode `docker compose up --build` de novo.
- As migrations e os seeds rodam automaticamente, mas só na criação do banco. Migrations adicionadas depois precisam ser aplicadas manualmente. Para recriá-lo do zero (**apaga os dados**): `docker compose down -v` e suba de novo.
- As portas são configuradas no `.env`. As senhas do MySQL só valem na criação do banco: mudá-las no `.env` depois não altera um banco existente.

## Banco de dados (TypeORM)

A API usa TypeORM com o driver `mysql2` e se conecta ao iniciar. A configuração fica em `server/src/database/` e vem destas variáveis:

| Variável | Descrição |
| --- | --- |
| `DB_HOST` | Endereço do MySQL |
| `DB_PORT` | Porta do MySQL |
| `DB_NAME` | Nome do banco |
| `DB_USER` | Usuário |
| `DB_PASSWORD` | Senha |
| `DB_ALLOW_PUBLIC_KEY_RETRIEVAL` | Opcional. `true` permite o login do MySQL 8 sem TLS; use só em desenvolvimento local |

- **No Docker**, o `compose.yaml` já define tudo a partir do `.env` da raiz.
- **Fora do Docker** (Node 24), suba só o banco e rode a API:

  ```bash
  docker compose up -d db
  cd server
  cp .env.example .env   # use o mesmo banco, usuário e senha do .env da raiz
  npm install
  npm run start:dev
  ```

- Se faltar uma variável obrigatória, ou o usuário, a senha ou o banco estiverem errados, a API para com uma mensagem de erro. Se o banco estiver fora do ar, ela tenta reconectar algumas vezes antes de parar.
- O TypeORM nunca altera o schema (`synchronize: false`). As tabelas são criadas pelos arquivos em `database/migrations`.
- Para usar uma entidade, registre-a no módulo dela com `TypeOrmModule.forFeature([Entidade])`.
- `npm test` e `npm run test:e2e` não precisam de banco.
