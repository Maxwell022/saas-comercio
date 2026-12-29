# Imagem de desenvolvimento (hot reload)
FROM node:24-slim

# O "nest start --watch" usa o comando "ps" para encerrar o processo antigo ao recarregar
RUN apt-get update && apt-get install -y --no-install-recommends procps \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
RUN chown node:node /app
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .

EXPOSE 3000
CMD ["npm", "run", "start:dev"]
