# Diklabu

Ein Client für das Diklabu auf der Basis von Angular 14 
## Unterrichtsverlauf
![alt text](https://raw.githubusercontent.com/jtuttas/diklabu_Angular2/master/verlauf.PNG "Logo Title Text 1")

## Anwesenheit
![alt text](https://raw.githubusercontent.com/jtuttas/diklabu_Angular2/master/anwesenheit.PNG "Logo Title Text 1")

## Anwesenheit am aktuellen Tag
![alt text](https://raw.githubusercontent.com/jtuttas/diklabu_Angular2/master/anwesenheitheute.PNG "Logo Title Text 1")

## Anforderungen

- Node.js Version 18 oder höher
- npm Version 8 oder höher
- Angular CLI 14

## Init the diklabu
Start `npm install` to download the components.

## Start the App
Change the Server in AppComponent and run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Docker Deployment

### Automatisches Build via GitHub Actions
Bei jedem Push auf `master` oder `main` wird automatisch ein Docker Image gebaut und in die GitHub Container Registry (ghcr.io) gepusht.

Das Image kann dann wie folgt verwendet werden:

```bash
# Image von GitHub Container Registry pullen
docker pull ghcr.io/jtuttas/diklabu-angular:latest

# Container starten
docker run -d \
  -p 80:80 \
  -p 443:443 \
  -v ./config:/etc/nginx/ssl:ro \
  --name diklabu \
  ghcr.io/jtuttas/diklabu-angular:latest
```

### Vorbereitung für HTTPS
Erstelle ein `config`-Verzeichnis und platziere deine Zertifikate dort:

```bash
mkdir config
# Kopiere server.cert und server.key in das config-Verzeichnis
```

### Mit Docker
Die Anwendung kann einfach mit Docker bereitgestellt werden:

```bash
# Docker Image bauen
docker build -t diklabu-angular .

# Container mit HTTPS starten
docker run -d \
  -p 80:80 \
  -p 443:443 \
  -v $(pwd)/config:/etc/nginx/ssl:ro \
  --name diklabu \
  diklabu-angular
```

Die Anwendung ist dann unter `https://localhost` erreichbar (HTTP wird automatisch zu HTTPS weitergeleitet).

### Mit Docker Compose (empfohlen)
Alternativ kann Docker Compose verwendet werden:

```bash
# Stelle sicher, dass die Zertifikate im config-Verzeichnis liegen
mkdir -p config
# Kopiere server.cert und server.key nach config/

# Container bauen und starten
docker-compose up -d

# Container stoppen
docker-compose down

# Logs anzeigen
docker-compose logs -f
```

Die Anwendung ist dann unter `https://localhost` erreichbar.


