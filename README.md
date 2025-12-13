# Diklabu

Ein Client für das Diklabu auf der Basis von Angular 2 
## Unterrichtsverlauf
![alt text](https://raw.githubusercontent.com/jtuttas/diklabu_Angular2/master/verlauf.PNG "Logo Title Text 1")

## Anwesenheit
![alt text](https://raw.githubusercontent.com/jtuttas/diklabu_Angular2/master/anwesenheit.PNG "Logo Title Text 1")

## Anwesenheit am aktuellen Tag
![alt text](https://raw.githubusercontent.com/jtuttas/diklabu_Angular2/master/anwesenheitheute.PNG "Logo Title Text 1")

## Init the diklabu
Start `npm install` to download the components.

## Start the App
Change the Server in AppComponent and run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Docker Deployment

### Mit Docker
Die Anwendung kann einfach mit Docker bereitgestellt werden:

```bash
# Docker Image bauen
docker build -t diklabu-angular .

# Container starten
docker run -d -p 4200:80 --name diklabu diklabu-angular
```

Die Anwendung ist dann unter `http://localhost:4200` erreichbar.

### Mit Docker Compose
Alternativ kann Docker Compose verwendet werden:

```bash
# Container bauen und starten
docker-compose up -d

# Container stoppen
docker-compose down

# Logs anzeigen
docker-compose logs -f
```

Die Anwendung ist dann unter `http://localhost:4200` erreichbar.


