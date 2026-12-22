# Stage 1: build the static site (prerendered HTML in dist/portfolio/browser).
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# `.env` is optional: its values are public and end up in the generated HTML.
RUN npm run build

# Stage 2: serve only the built files. No Node.js and no source code in the final image.
FROM nginx:1.29-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/portfolio/browser /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
