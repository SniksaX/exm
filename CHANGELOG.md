# Journal des évolutions (Changelog)

## [1.1.0] - 2026-11-27
### Ajouté
- Conteneurisation complète de l'application (Backend, Frontend, MongoDB) via Docker Compose.
- Configuration Nginx pour le frontend (gestion des routes React).
- Configuration Vite pour le frontend en remplacement de react-scripts obsolète.

### Sécurité (E28)
- Ajout de `helmet` (sécurisation des en-têtes HTTP).
- Ajout de `express-rate-limit` (protection contre le brute-force).
- Ajout de `hpp` (protection contre la pollution des paramètres HTTP).
- Ajout de `express-validator` (validation stricte des entrées).
- Correction de la faille IDOR (Insecure Direct Object Reference) sur les routes PUT/DELETE des tâches : un utilisateur ne peut modifier/supprimer que ses propres tâches.
- Renforcement du middleware d'authentification JWT.

### Corrigé (E27)
- Correction du bug d'ajout de tâche (mise à jour de l'état React sans rafraîchir la page).
- Correction du bug de génération de token (structure de payload).
- Ajout de la gestion des erreurs (affichage des erreurs API dans l'interface).
- Protection des routes React (redirection vers /login si non authentifié).

## [1.0.0] - Version initiale
- Version de base fournie pour l'examen.
