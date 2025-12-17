# TP MongoDB API

Ce projet est une **API Node.js avec MongoDB** permettant de gérer une collection de produits.  
Il inclut :  

- Connexion à MongoDB via `MongoClient`.  
- Seed des produits depuis l'API [dummyjson.com](https://dummyjson.com/products).  
- Endpoints pour filtrage, recherche, tri et pagination.  
- Endpoints d'agrégation avancée pour statistiques business.

---

## 🗂 Structure du projet

```
tp-mongodb-api/
│── server.js
│── seedProducts.js
│── .env
│── package.json
│── routes/
│   ├── products.js
│   └── productStats.js
```

---

## ⚙️ Installation

1. Cloner le projet :

```bash
git clone <URL_DU_PROJET>
cd tp-mongodb-api
```

2. Installer les dépendances :

```bash
npm install
```

3. Créer le fichier `.env` :

```env
MONGO_URI=mongodb://localhost:27017/product
PORT=3000
```

> Si MongoDB tourne dans Docker sur ta machine, `localhost` fonctionne si le port 27017 est exposé.

---

## 🚀 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Démarrer le serveur Node.js avec Nodemon |
| `npm run seed` | Seed la base MongoDB depuis l'API dummyjson |

---

## 📡 Seed de la base de données

Le script `seedProducts.js` :

- Se connecte à MongoDB.
- Récupère les produits depuis `https://dummyjson.com/products`.
- Supprime la collection `products` existante.
- Insère les nouveaux produits.
- Déconnecte le client MongoDB.

```bash
npm run seed
```

---

## 📌 Endpoints API

### 1️⃣ `/api/products` - Requêtes avancées

**Paramètres de requête :**

- `page` → numéro de page (défaut : 1)
- `limit` → nombre d'éléments par page (défaut : 10)
- `category` → filtrer par catégorie
- `search` → recherche texte sur title/description
- `sort` → tri (ex : `sort=price` ou `sort=-price`)

**Exemple :**

```http
GET http://localhost:3000/api/products?page=2&limit=5&category=smartphones&search=iphone&sort=-price
```

**Réponse :**

```json
{
  "page": 2,
  "limit": 5,
  "total": 12,
  "totalPages": 3,
  "products": [
    { "id": 3, "title": "iPhone 12", "price": 699, ... },
    ...
  ]
}
```

### 2️⃣ `/api/products/stats` - Agrégation avancée

**Retourne :**

1. Statistiques par catégorie : total, prix moyen, max, min.
2. Top produits par rating (>500$) : 5 meilleurs produits.
3. Statistiques par marque : stock total et valeur totale du stock.

**Exemple :**

```http
GET http://localhost:3000/api/products/stats
```

**Réponse :**

```json
{
  "statsByCategory": [
    { "categoryName": "smartphones", "totalProducts": 5, "averagePrice": 899.2, "maxPrice": 1200, "minPrice": 699 },
    ...
  ],
  "topRatedProducts": [
    { "title": "iPhone 12", "price": 999, "rating": 4.9 },
    ...
  ],
  "statsByBrand": [
    { "brand": "Apple", "totalStock": 120, "totalValue": 110000 },
    ...
  ]
}
```

---

## 👨‍💻 Auteur

**Mohamed SAIFI**  
Projet développé dans le cadre d'un TP sur Node.js et MongoDB.
