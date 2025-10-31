# Production multi-stage build
FROM node:20-slim AS base

WORKDIR /app

# Install only needed system deps (curl for debugging/healthchecks optional)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates curl \
  && rm -rf /var/lib/apt/lists/*

# Install dependencies with clean, reproducible installs
FROM base AS deps
WORKDIR /app
COPY package*.json ./
# Use npm ci when lockfile exists, fallback to npm install
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Copy app source
FROM base AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Final runtime image with only production deps
FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production

# Copy production deps only
COPY --from=deps /app/package*.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app .

EXPOSE 4000

# Use a non-root user for better security
RUN useradd --user-group --system --create-home appuser \
  && chown -R appuser:appuser /app
USER appuser

CMD ["node", "index.js"]


