# syntax=docker/dockerfile:1

# The build output is static: build it once on the runner's platform, whatever the target platform (no QEMU)
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
ENV CI=true
WORKDIR /app
# pnpm version comes from the "packageManager" field of package.json
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . ./
# Generates the component metadata and CSS shown by the documentation
RUN pnpm exec nx sync
RUN pnpm exec nx run documentation:build:production

FROM nginxinc/nginx-unprivileged:stable-alpine
# Owned by the nginx user so that runtime-config.sh can rewrite assets/config.json
COPY --from=build --chown=nginx:nginx /app/dist/apps/documentation/browser/ /usr/share/nginx/html/
COPY docker/documentation/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/documentation/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --chmod=755 docker/documentation/runtime-config.sh /docker-entrypoint.d/40-runtime-config.sh
EXPOSE 8080
