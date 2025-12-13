# Konfigurationsdateien

Platziere deine SSL-Zertifikate in diesem Verzeichnis:

- `server.cert` - Dein SSL-Zertifikat
- `server.key` - Dein privater Schlüssel

Diese Dateien werden beim Docker-Start als Volume in den Container gemountet.

**Wichtig:** Füge diese Dateien NICHT zu Git hinzu!
