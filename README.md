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
