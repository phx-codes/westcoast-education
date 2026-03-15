# WestCoast Education - Kursportal

En webbapplikation för att söka, boka och administrera kurser.

[![Prova här](https://img.shields.io/badge/DEMO-Prova%20Hemsidan-brightgreen?style=for-the-badge)](https://phx-codes.github.io/westcoast-education/)

## Funktioner
* Sök efter kurser i realtid.
* Admin-läge för att lägga till och ta bort kurser.
* Sparar admin-status i webbläsaren.

## Hur man kör projektet
För att se sidan med all data behöver du köra en lokal server för `db.json`.

1. Öppna terminalen i projektmappen.
2. Kör kommandot:
   `npx json-server --watch db.json`
3. Öppna `index.html` i din webbläsare.

## Projektstruktur
* `index.html` - Webbplatsens struktur.
* `css/style.css` - Design och layout.
* `src/main.js` - Logik för sökning och admin.
* `src/api.js` - Hanterar hämtning av data.
* `src/ui.js` - Sköter renderingen av kurskorten.
* `db.json` - Innehåller all kursdata.
