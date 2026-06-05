# StockMaster — Gestionnaire d'Inventaire

Application full-stack de gestion de stocks avec authentification par rôles (Admin / Employé), CRUD d'articles, mouvements de stock, alertes visuelles et graphiques.

---

## Installation

### Prérequis

- Node.js v18+
- MongoDB (local ou Atlas)

### Backend

```bash
cd stockmaster-backend
npm install
cp .env.example .env   # configurer MONGODB_URI et JWT_SECRET
npm run seed           # remplir la base avec les données de démo
npm run dev            # démarre sur http://localhost:5000
```

Variables d'environnement (`.env`) :

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stockmaster
JWT_SECRET=votre_secret_jwt
BCRYPT_ROUNDS=10
```

### Frontend

```bash
cd stockmaster-frontend
npm install
npm run dev            # démarre sur http://localhost:5173
```

Variable d'environnement optionnelle (`.env`) :

```env
VITE_API_URL=http://localhost:5000/api
```

### Comptes de démonstration

| Rôle     | Email                        | Mot de passe |
|----------|------------------------------|--------------|
| Admin    | admin@stockmaster.com        | admin123     |
| Employé  | employe@stockmaster.com      | employe123   |

---

## Architecture

### Backend — Node.js + Express + TypeScript

Architecture en couches : **Routes → Controllers → Services → Models**

```
src/
├── config/        # Connexion MongoDB
├── controllers/   # Gestion des requêtes HTTP
├── middleware/    # Authentification JWT, gestion d'erreurs
├── models/        # Schémas Mongoose (User, Item)
├── routes/        # Définition des endpoints
├── services/      # Logique métier (auth, items, stock)
├── utils/         # Validation des variables d'environnement
├── app.ts         # Configuration Express
├── server.ts      # Point d'entrée du serveur
└── seed.ts        # Script de peuplement initial
```

- **User** : email, mot de passe hashé (bcrypt, 10 rounds), rôle (`admin` | `employe`)
- **Item** : nom, quantité, prix, catégorie
- **Auth** : JWT (expiration 1 jour), mot de passe jamais renvoyé dans les réponses
- **Validation** : Zod sur toutes les données entrantes

### Frontend — React + TypeScript + Tailwind

```
src/
├── components/    # Button, Input, Card, PrivateRoute
├── pages/         # HomePage, LoginPage, Dashboard
├── stores/        # Zustand (authStore, itemStore)
├── services/      # api.ts — client Axios avec intercepteur JWT
├── App.tsx        # Routes publiques et privées
└── main.tsx       # Point d'entrée
```

- **État global** : Zustand avec `persist` (token conservé dans `localStorage`)
- **Protection des routes** : `PrivateRoute` redirige vers `/login` si non authentifié
- **Graphiques** : Recharts — barres par catégorie, camembert santé du stock
- **Alertes** : mise en évidence des articles dont la quantité < 5

---

## API

**Base URL** : `http://localhost:5000/api`

### Authentification

| Méthode | Endpoint      | Corps (JSON)                      | Réponse (200)                                      |
|---------|---------------|-----------------------------------|----------------------------------------------------|
| POST    | /auth/login   | `{ "email": "", "password": "" }` | `{ "token": "jwt", "user": { id, email, role } }` |

### Articles

Tous les endpoints nécessitent le header :

```
Authorization: Bearer <token>
```

| Méthode | Endpoint             | Rôle requis   | Corps (JSON)                                         | Réponse                   |
|---------|----------------------|---------------|------------------------------------------------------|---------------------------|
| GET     | /items               | authentifié   | —                                                    | Tableau d'articles (200)  |
| POST    | /items               | admin         | `{ "name", "quantity", "price", "category" }`        | Article créé (201)        |
| PUT     | /items/:id           | admin         | `{ "name?", "quantity?", "price?", "category?" }`    | Article mis à jour (200)  |
| DELETE  | /items/:id           | admin         | —                                                    | 204 No Content            |
| PATCH   | /items/:id/stock     | authentifié   | `{ "delta": nombre }` (positif = ajout, négatif = retrait, min 0) | Article mis à jour (200) |

### Codes d'erreur

| Code | Signification                             |
|------|-------------------------------------------|
| 400  | Requête invalide ou erreur de validation  |
| 401  | Token manquant ou invalide                |
| 403  | Action réservée à l'admin                 |
| 404  | Ressource introuvable                     |
| 500  | Erreur interne du serveur                 |

### Exemples cURL

```bash
# Connexion
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@stockmaster.com","password":"admin123"}'

# Lister les articles
curl -X GET http://localhost:5000/api/items \
  -H "Authorization: Bearer TOKEN"

# Ajuster le stock (+5)
curl -X PATCH http://localhost:5000/api/items/ITEM_ID/stock \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"delta":5}'
```

---

## Build production

```bash
# Backend
cd stockmaster-backend && npm run build && npm start

# Frontend
cd stockmaster-frontend && npm run build
# fichiers statiques générés dans /dist
```

---

*Projet réalisé dans le cadre d'un exercice de fin de session par TAKARA Kondéabalo Calixte.*
