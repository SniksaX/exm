# CHANGELOG.md
# Changelog

## [1.1.0] - 2026-11-27

### Corrigé : bugs frontend (E27)
- `Tasks.jsx` : `addTask` ne mettait pas à jour le state React, la page devait être rafraîchie.
- Routes non protégées : `/tasks` accessible sans connexion. Ajout de `ProtectedRoute`.
- Aucun lien vers `/register` : liens ajoutés dans le Header et la page Login.
- Erreurs API ignorées : messages d'erreur affichés (login, inscription, ajout de tâche).
- Formulaire de tâche vide : validation côté client dans `TaskForm.jsx`.
- URL de l'API codée en dur : remplacée par `VITE_API_URL`.

### Corrigé : bugs backend (E27)
- Options Mongoose obsolètes (`useNewUrlParser`, `useUnifiedTopology`) supprimées de `db.js`.
- Erreurs des routes async non interceptées : ajout de `express-async-errors`.
- Aucune validation des entrées : ajout de `express-validator`.
- Code HTTP 418 pour un token invalide remplacé par 401.
- `console.error` remplacé par Winston dans `routes/auth.js` et `routes/tasks.js`.

### Sécurité (E28)
- IDOR (critique) : `PUT` et `DELETE /api/tasks/:id` vérifient `task.user === req.user.id`.
- En-têtes HTTP : ajout de `helmet`.
- CORS restreint à `FRONTEND_URL` au lieu de `cors()` ouvert.
- Rate limiting général sur `/api` : 100 requêtes par 15 minutes par IP.
- XSS et injections : `express-validator` (`escape()`) et `hpp`, corps JSON limité à 10 kb.
- Dépendances : `xss-clean` et `express-mongo-sanitize` (dépréciés) remplacés par une stack moderne.
- `JWT_SECRET` généré avec `openssl rand -hex 32`, stocké dans `.env` sur le serveur, hors dépôt.
- Conteneur backend exécuté en utilisateur non root.
- `trust proxy` activé derrière nginx.
- `npm audit --omit=dev` : 0 vulnérabilité (backend et frontend).

### Dette technique (E27/E29)
- Migration de Create React App (`react-scripts` 5.0.1, fin de vie, 31 vulnérabilités) vers Vite.
- `node_modules` régénéré proprement côté backend.

### Infrastructure (E21 à E26)
- Dockerfile backend et frontend, `docker-compose.yml` (MongoDB, backend, frontend, Uptime Kuma).
- Pipeline GitHub Actions : installation, tests, build, push GHCR, déploiement SSH.
- Journalisation Winston (fichiers et console).
- Route `GET /health` (API et MongoDB) pour la supervision.
- Supervision Uptime Kuma : https://exam-status.astrallabe.com
- Hébergement VPS OVH derrière nginx, HTTPS Let's Encrypt, domaines `exam`, `exam-api`, `exam-status`.

### Documentation (E29)
- JSDoc : routes `auth` et `tasks`, modèle `User`, composant `TaskForm`.
- Ce `CHANGELOG.md`.