# Multi-stage Dockerfile for Next.js 14 (App Router) production build

# 1) Install dependencies and build
FROM node:18-alpine AS deps
WORKDIR /app

# Install system deps if needed (sharp etc.). Not needed here by default.
# RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json* .npmrc* ./
RUN --mount=type=cache,id=npm-cache,target=/root/.npm \
    npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# 2) Production runtime image
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Next.js standalone output (requires next.config.js: output: 'standalone')
COPY --from=deps /app/.next/standalone ./
COPY --from=deps /app/.next/static ./.next/static
COPY --from=deps /app/public ./public

# The standalone folder contains its own node_modules under /app/node_modules
# Expose port and run
EXPOSE 3000
CMD ["node", "server.js"]

