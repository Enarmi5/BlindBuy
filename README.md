# 🛒 BlindBuy - E-Commerce Admin

Application web complète de gestion e-commerce développée en JavaScript vanilla (HTML5/CSS3/JS ES6+) sans frameworks.

## 📋 Fonctionnalités

### 🔐 Authentification
- Page de connexion avec validation
- Utilisateurs par défaut :
  - **Admin** : `admin@app.com` / `admin123`
  - **User** : `user@app.com` / `user123`
- Stockage de session dans localStorage
- Bouton de déconnexion

### 🧭 Navigation
- Navbar avec logo, nom utilisateur, déconnexion, sélecteur de langue
- Sidebar avec liens vers Dashboard + 5 entités CRUD
- Menu responsive (mobile-friendly)

### 🗄️ CRUD (5 entités)
1. **Produits** - Gestion du catalogue
2. **Commandes** - Suivi des ventes
3. **Clients** - Gestion des utilisateurs
4. **Catégories** - Organisation des produits
5. **Avis** - Feedback clients

Pour chaque entité :
- ✅ **Create** : Formulaire avec validation + messages d'erreur
- ✅ **Read** : Table avec pagination (10/25/50), tri, filtres, recherche, export CSV, actions (voir/modifier/supprimer)
- ✅ **Details** : Page détaillée + export PDF
- ✅ **Update** : Formulaire pré-rempli
- ✅ **Delete** : Modal de confirmation

### 📊 Dashboard
- **6 KPI** :
  - Total des ventes
  - Total des commandes
  - Total des clients
  - Produits en stock
  - Revenus du mois
  - Note moyenne
- **5 graphiques** :
  - Pie chart : Répartition par catégories
  - Donut chart : Statut des commandes
  - Bar chart : Ventes par mois
  - Line chart : Évolution des commandes
  - Area chart : Évolution des revenus
- Filtres dynamiques (période, catégorie)
- Mise à jour automatique

### 🌍 Internationalisation (i18n)
- **3 langues** :
  - Français (défaut)
  - Arabe (RTL - Right-to-Left)
  - Anglais
- Traduction complète de tous les textes, labels, messages, erreurs
- Langue sauvegardée dans localStorage

### 💾 Gestion des données
- Stockage local avec localStorage
- Données de démo pré-chargées
- Persistance automatique

### 📤 Exports
- Export CSV pour toutes les entités
- Export PDF pour les pages détails

## 🚀 Installation

1. **Cloner ou télécharger le projet**

2. **Ouvrir le projet**
   - Ouvrir `index.html` dans un navigateur web moderne
   - Ou utiliser un serveur local (recommandé)

3. **Serveur local (optionnel)**
   ```bash
   # Avec Python
   python -m http.server 8000
   
   # Avec Node.js (http-server)
   npx http-server
   
   # Avec PHP
   php -S localhost:8000
   ```

4. **Accéder à l'application**
   - Ouvrir `http://localhost:8000` dans votre navigateur
   - Se connecter avec un des comptes de démonstration

## 📁 Structure du projet

```
Projet web/
│
├── index.html                 # Page de connexion
├── dashboard.html             # Page principale
├── README.md                  # Documentation
│
├── pages/                     # Pages CRUD
│   ├── products.html
│   ├── product-form.html
│   ├── product-details.html
│   ├── orders.html
│   ├── customers.html
│   ├── categories.html
│   └── reviews.html
│
├── assets/
│   ├── css/
│   │   ├── main.css          # Styles principaux
│   │   ├── auth.css          # Styles authentification
│   │   ├── dashboard.css     # Styles dashboard
│   │   ├── crud.css          # Styles tables/formulaires
│   │   └── responsive.css    # Media queries
│   │
│   ├── js/
│   │   ├── config.js         # Configuration
│   │   ├── auth.js           # Authentification
│   │   ├── i18n.js           # Internationalisation
│   │   ├── utils.js          # Fonctions utilitaires
│   │   │
│   │   ├── dashboard/
│   │   │   ├── dashboard.js  # Logique dashboard
│   │   │   ├── kpi.js         # Calcul des KPI
│   │   │   └── charts.js      # Génération graphiques
│   │   │
│   │   ├── crud/
│   │   │   ├── common.js      # Fonctions CRUD communes
│   │   │   ├── products.js
│   │   │   ├── orders.js
│   │   │   ├── customers.js
│   │   │   ├── categories.js
│   │   │   └── reviews.js
│   │   │
│   │   └── services/
│   │       ├── api.js         # Gestion API / localStorage
│   │       ├── export.js      # Export CSV/PDF
│   │       └── validation.js  # Validation formulaires
│   │
│   └── locales/              # Fichiers de traduction
│       ├── fr.json
│       ├── ar.json
│       └── en.json
```

## 🛠️ Technologies utilisées

- **HTML5** - Structure
- **CSS3** - Styles (avec support RTL)
- **JavaScript ES6+** - Logique métier
- **Chart.js** - Graphiques (via CDN)
- **jsPDF** - Export PDF (via CDN)
- **Font Awesome** - Icônes (via CDN)
- **localStorage** - Stockage des données

## 📝 Utilisation

### Connexion
1. Ouvrir `index.html`
2. Se connecter avec :
   - Email : `admin@app.com`
   - Mot de passe : `admin123`

### Navigation
- Utiliser la sidebar pour naviguer entre les pages
- Le dashboard affiche les statistiques principales
- Chaque entité CRUD permet de gérer les données

### Gestion des données
- **Créer** : Cliquer sur "Créer" et remplir le formulaire
- **Modifier** : Cliquer sur l'icône "Modifier" dans la table
- **Voir** : Cliquer sur l'icône "Voir" pour les détails
- **Supprimer** : Cliquer sur l'icône "Supprimer" (confirmation requise)

### Exports
- **CSV** : Bouton "Exporter CSV" sur les pages de liste
- **PDF** : Bouton "Exporter PDF" sur les pages de détails

### Internationalisation
- Utiliser le sélecteur de langue dans la navbar
- La langue est sauvegardée automatiquement

## 🎨 Personnalisation

### Modifier les couleurs
Éditer les variables CSS dans `assets/css/main.css` :
```css
:root {
    --primary-color: #3498db;
    --success-color: #27ae60;
    --danger-color: #e74c3c;
    /* ... */
}
```

### Ajouter des données
Les données sont stockées dans `localStorage`. Pour réinitialiser :
1. Ouvrir la console du navigateur (F12)
2. Exécuter : `localStorage.clear()`
3. Recharger la page

### Modifier les traductions
Éditer les fichiers JSON dans `assets/locales/`

## ✅ Fonctionnalités implémentées

- [x] Authentification complète avec notifications stylisées
- [x] Navigation responsive avec toggle sidebar
- [x] Dashboard avec KPI et graphiques
- [x] CRUD complet pour 5 entités
- [x] Pagination, tri, filtres, recherche
- [x] Export CSV et PDF
- [x] Internationalisation (3 langues + RTL)
- [x] Validation des formulaires
- [x] Design responsive
- [x] Gestion d'erreurs
- [x] Notifications stylisées avec icônes et animations
- [x] Modales de confirmation personnalisées
- [x] Logo et branding personnalisés (BlindBuy)
- [x] Redirection automatique après déconnexion
- [x] Export PDF fonctionnel avec gestion d'erreurs améliorée
- [x] Export PDF corrigé pour toutes les pages de détails (produits, commandes, clients, catégories, avis)
- [x] Titres de formulaires personnalisés en français

## 🔒 Sécurité

⚠️ **Note importante** : Ce projet est une démonstration pédagogique. Pour un environnement de production :
- Utiliser un backend sécurisé
- Implémenter une authentification serveur
- Valider les données côté serveur
- Utiliser HTTPS
- Ne pas stocker les mots de passe en clair

## 📄 Licence

Ce projet est à des fins éducatives.

## 👨‍💻 Auteur

Projet développé pour un projet académique en JavaScript vanilla.

---

**Bon développement ! 🚀**

