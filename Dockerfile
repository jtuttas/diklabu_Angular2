# Multi-stage Build für Angular Anwendung

# Stage 1: Build der Angular Anwendung
FROM node:10-alpine AS build

WORKDIR /app

# Package.json und package-lock.json kopieren
COPY package*.json ./

# Dependencies installieren
# Für ältere Angular-Versionen ist --legacy-peer-deps wichtig
RUN npm install --legacy-peer-deps

# Quellcode kopieren
COPY . .

# Angular Anwendung für Produktion bauen
# Verwende development build für bessere Kompatibilität
# Setze base-href auf / für Docker-Deployment
RUN npm run build -- --base-href /

# Stage 2: Nginx Server für die Angular App
FROM nginx:alpine

# Build-Dateien aus der Build-Stage kopieren
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx Konfiguration kopieren
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Port 80 exponieren
EXPOSE 80

# Nginx starten
CMD ["nginx", "-g", "daemon off;"]
