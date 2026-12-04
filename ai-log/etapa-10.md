# Stage 10: AI log

## Tools
- Gemini

## Conversations
- Discuție despre rularea MariaDB în Docker Compose, proiectarea schemei relaționale cu chei străine, interogări SQL parametrizate cu LEFT JOIN și refolosirea formularului React pentru editare.

## Key requests

### 1. Docker Compose, schema SQL și pool-ul de conexiuni MariaDB
- Asked: Cum configurez baza de date MariaDB în Docker și cum conectez backendul Express.
- Got: Fișierul `docker-compose.yml` cu volum persistent `db_data` și inițializare automată din `database/schema.sql` (`users`, `categorii`, `piese`), alături de `backend/src/db.js` cu `mysql.createPool` și verificarea conexiunii la pornire în `server.js`.
- Changed or rejected: Am adaptat tabelele și datele inițiale la entitățile proiectului Arhiva de Muzică (`piese`, `categorii` cu `Uploads`, `Playlists`, `Saved Tracks`).

### 2. Interogări parametrizate, LEFT JOIN și editarea din pagina de detaliu
- Asked: Cum previn SQL injection în rutele Express și cum implementez editarea completă în React.
- Got: Interogări exclusiv parametrizate (`?`) în `routes/piese.js`, `LEFT JOIN categorii` pentru afișarea numelui categoriei și refolosirea componentei `PiesaForm` în `PiesaDetaliuPage` prin prop-urile `initial`, `onSubmit` și `arataStatus`.
- Changed or rejected: Am tratat eroarea de cheie străină `ER_NO_REFERENCED_ROW_2` în `app.js` ca răspuns HTTP 400.

## What I learned / what did not work
Am înțeles diferența dintre `docker compose down` (păstrează volumul `db_data`) și `docker compose down -v` (șterge volumul și reexecută `schema.sql`), importanța interogărilor parametrizate împotriva SQL injection și conversia valorilor `BOOLEAN` din MariaDB (`0`/`1`) în `true`/`false`.