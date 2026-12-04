# Stage 9: AI log

## Tools
- Gemini

## Conversations
- Discuție despre construirea unui backend propriu în Node.js cu Express, organizarea rutelor REST, validarea datelor pe server și configurarea CORS.

## Key requests

### 1. Crearea serverului Express și a rutelor CRUD
- Asked: Cum înlocuiesc `json-server` cu un backend propriu în folderul `backend/` pentru resursa `/piese`.
- Got: Separarea aplicației în `src/app.js` (middleware-uri CORS și `express.json()`, ruta `/health`, tratarea rutelor inexistente 404 și a erorilor 500) și `src/server.js` (pornirea pe portul 3001), alături de routerul `src/routes/piese.js` cu cele 5 operații REST.
- Changed or rejected: Am adaptat structura obiectelor din `piese` (`title`, `done`, `isFavorite`, `genre`, `category`, `user`, `audioFormat`) la modelul proiectului Arhiva de Muzică.

### 2. Validarea pe server și eliminarea `json-server`
- Asked: Cum validez datele primite prin `POST` și `PATCH` pe server și cum afișez mesajele de eroare în React.
- Got: Modulul `src/validation.js` cu lista albă de câmpuri (`valideazaPiesa` și `parseId`) și actualizarea funcției `request` din `frontend/src/api.js` pentru a citi `body.error`.
- Changed or rejected: Am șters `frontend/db.json`, scriptul `api` și dependența `json-server` din `frontend/package.json`, actualizând `package-lock.json` cu `npm install`.

## What I learned / what did not work
Am înțeles de ce validarea pe server este obligatorie chiar dacă există validare în formularul React (deoarece cererile pot veni direct prin `curl` sau alți clienți), cum funcționează politica CORS între porturile 5173 și 3001 și de ce ordinea middleware-urilor în Express este esențială.