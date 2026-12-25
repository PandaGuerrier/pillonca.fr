FROM node:22-alpine

RUN apk add --no-cache libc6-compat

WORKDIR /app

RUN npm install -g corepack@latest
RUN corepack enable pnpm

COPY . .

ENV CI=true
RUN pnpm install --force --frozen-lockfile

WORKDIR /app/apps/web

RUN node ace build --ignore-ts-errors

WORKDIR /app/apps/web/build

EXPOSE 3333

# The server only starts once the migrations have passed.
CMD ["sh", "-c", "node ace migration:run --force && exec node bin/server.js"]
