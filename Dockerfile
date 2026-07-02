FROM node:22-alpine AS build

WORKDIR /app

# Install exact dependencies from the lockfile before copying app code.
COPY package*.json ./
RUN npm ci

# Build static Vite assets for production.
COPY . .
RUN npm run build

FROM nginx:1.27-alpine

# Serve the built assets with the custom single-page-app Nginx config.
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Keep Nginx in the foreground so the container stays alive.
CMD ["nginx", "-g", "daemon off;"]
