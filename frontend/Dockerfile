# Multi-stage build for React Vite
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Deploy dist files to shared volume
FROM alpine:latest
WORKDIR /app
COPY --from=build /app/dist /dist
CMD ["sh", "-c", "cp -rf /dist/* /usr/share/nginx/html/ && echo 'Frontend dist files synced successfully.' && sleep infinity"]
