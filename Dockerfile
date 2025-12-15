# Multi-stage Build für Angular Anwendung

# Stage 1: Build der Angular Anwendung
FROM node:20-alpine AS build

WORKDIR /app

# Package.json und package-lock.json kopieren
COPY package*.json ./

# Dependencies installieren
RUN npm install

# Quellcode kopieren
COPY . .

# Angular Anwendung für Produktion bauen
# Verwende production build 
# Setze base-href auf / für Docker-Deployment
RUN npm run build -- --configuration production --base-href /

# Stage 2: Nginx Server für die Angular App
FROM nginx:alpine

# Build-Dateien aus der Build-Stage kopieren
COPY --from=build /app/dist/diklabu /usr/share/nginx/html

# SSL-Verzeichnis erstellen
RUN mkdir -p /etc/nginx/ssl

# Nginx Konfiguration kopieren
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Port 80 und 443 exponieren
EXPOSE 80 443

# Nginx starten
CMD ["nginx", "-g", "daemon off;"]
