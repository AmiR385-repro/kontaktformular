# Webhook Kontaktformular Demo

Ein einfaches, modernes Kontaktformular, das Kontaktdaten an eine beliebige Webhook-Adresse sendet.

## Funktionen

- ✅ Erfassung von Kontaktdaten (Name, E-Mail, Telefon, Firma, Nachricht)
- ✅ Eingabe einer benutzerdefinierten Webhook-Adresse
- ✅ Modernes, responsives Design
- ✅ Formularvalidierung
- ✅ Visuelles Feedback (Erfolg/Fehler-Meldungen)
- ✅ Loading-Status während des Sendens

## Verwendung

1. Öffnen Sie die `index.html` Datei in einem Browser
2. Füllen Sie das Kontaktformular aus
3. Geben Sie die Webhook-URL ein (z.B. von webhook.site, discord, slack, etc.)
4. Klicken Sie auf "Absenden"

## Dateien

- `index.html` - Hauptseite mit dem Formular
- `styles.css` - Styling für das Formular
- `script.js` - JavaScript für die Formularverarbeitung und Webhook-Kommunikation
- `README.md` - Diese Datei

## Datenformat

Das Formular sendet die Daten im folgenden JSON-Format an die Webhook-URL:

```json
{
  "name": "Max Mustermann",
  "email": "max@beispiel.de",
  "phone": "+49 123 456789",
  "company": "Firma GmbH",
  "message": "Ihre Nachricht hier",
  "timestamp": "2026-01-06T10:30:00.000Z"
}
```

## Testen

Um das Formular zu testen, können Sie folgende Webhook-Test-Services verwenden:

- **webhook.site** - https://webhook.site (Generiert automatisch eine Test-URL)
- **requestbin.com** - https://requestbin.com
- **pipedream.com** - https://pipedream.com

## CORS-Hinweis

Beachten Sie, dass die Webhook-URL CORS (Cross-Origin Resource Sharing) unterstützen muss, damit das Formular von einem Browser aus erfolgreich Daten senden kann. Die meisten Webhook-Services (wie webhook.site) unterstützen CORS standardmäßig.

## Lokale Entwicklung

Öffnen Sie einfach die `index.html` Datei direkt im Browser. Es ist kein Webserver erforderlich.

Für ein besseres Entwicklungserlebnis können Sie jedoch einen lokalen Server verwenden:

```bash
# Mit Python 3
python -m http.server 8000

# Mit Node.js (npx)
npx serve

# Mit PHP
php -S localhost:8000
```

Dann öffnen Sie http://localhost:8000 in Ihrem Browser.

