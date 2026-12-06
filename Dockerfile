# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
WORKDIR /app

# All dependencies, dev ones included: the build and drizzle-kit need them.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Applies pending migrations. Used by the `migrate` service in docker-compose.yml.
FROM deps AS migrate
COPY drizzle.config.ts ./
COPY drizzle ./drizzle
COPY src/db ./src/db
CMD ["node_modules/.bin/drizzle-kit", "migrate"]

FROM deps AS builder
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# src/db/index.ts calls neon() on import, which throws without a connection
# string. The build never connects, so a placeholder is enough; it stays in this
# stage and the real value comes from the environment at runtime.
RUN DATABASE_URL="postgresql://build:build@localhost/build" npm run build

# The standalone server holds only the files the app needs at runtime.
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
