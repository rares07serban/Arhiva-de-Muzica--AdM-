# Stage 11: AI log

## Tools
- Gemini

## Conversations
- Discuție despre securizarea API-ului cu JWT și bcrypt, izolarea datelor pe utilizatori prin `req.user.id` și protejarea rutelor în React cu Context și `ProtectedRoute`.

## Key requests

### 1. Autentificare cu bcrypt și JWT pe backend
- Asked: Cum implementez înregistrarea, autentificarea și verificarea token-ului JWT în backendul Express.
- Got: Rutele `/auth/register`, `/auth/login` și `/auth/me` în `backend/src/routes/auth.js`, middleware-ul `requireAuth` în `backend/src/middleware/auth.js`, verificarea la pornire a `JWT_SECRET` în `server.js` și filtrarea tuturor interogărilor din `routes/piese.js` după `req.user.id`.
- Changed or rejected: Am păstrat interogările SQL statice cu parametri `?` și am adaptat utilizatorii demo (`ana@arhiva.local`, `bogdan@arhiva.local`) la tema Arhiva de Muzică.

### 2. AuthContext, rute private și paginile Login / Register în React
- Asked: Cum gestionez sesiunea utilizatorului, redirecționarea către pagina cerută inițial și ieșirea automată la 401.
- Got: `AuthContext.jsx` pentru starea utilizatorului și verificarea `/auth/me` la încărcare, `ProtectedRoute.jsx` cu `state={{ from: location }}`, interceptorul din `api.js` pentru antetul `Authorization: Bearer` și paginile `LoginPage.jsx` și `RegisterPage.jsx`.
- Changed or rejected: Am adaptat antetul din `Layout.jsx` pentru a afișa numele utilizatorului autentificat și butonul `Ieșire`.

## What I learned / what did not work
Am înțeles de ce parolele se stochează exclusiv ca hash `bcrypt`, de ce mesajul de eroare la autentificare trebuie să fie identic pentru email inexistent și parolă greșită, și de ce un element care aparține altui utilizator întoarce 404 (nu 403), pentru a nu-i confirma existența.