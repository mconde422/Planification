<!-- planification/README.md -->


# 🗓️ Planification de Tâches

Une application web complète permettant la gestion de tâches personnelles ou professionnelles. Elle offre une interface intuitive pour l'inscription, la connexion, la planification des tâches, ainsi qu'une gestion des rôles utilisateurs avec des droits d'accès spécifiques.

## ✨ Fonctionnalités principales

- 🔐 Authentification sécurisée (inscription, connexion, JWT)
- 🔁 Réinitialisation du mot de passe par email
- 👤 Gestion des utilisateurs (rôles : admin / utilisateur)
- 📝 Interface de connexion, inscription, et tableau de bord
- 🌐 Frontend responsive en HTML/CSS/JS
- ⚙️ Backend Node.js avec Express.js
- 🧱 Structure modulaire (routes, middlewares, services)

## ⚙️ Technologies utilisées

### Backend
- Node.js
- Express.js
- MongoDB (via Mongoose)
- bcrypt pour le hachage des mots de passe
- jsonwebtoken pour l’authentification
- nodemailer pour l’envoi de mails
- dotenv pour la configuration

### Frontend
- HTML5 / CSS3 (responsive)
- JavaScript vanilla

## 📁 Structure du projet

```
planification/
├── backend/
│   ├── config/              # Connexion à MongoDB
│   ├── controllers/         # Logique métier
│   ├── middleware/          # Middlewares JWT / admin
│   ├── models/              # Modèles Mongoose
│   ├── routes/              # Routes API
│   ├── services/            # Services (ex : mail)
│   └── server.js            # Point d'entrée backend
├── frontend/
│   ├── index.html           # Page d'accueil
│   ├── login.html           # Connexion
│   ├── register.html        # Inscription
│   ├── forgot_password.html # Formulaire demande de reset
│   ├── reset_password.html  # Page de réinitialisation
│   ├── *.js                 # Scripts JS associés
│   └── *.css                # Styles
├── .gitignore
└── README.md
```

## 📦 Installation

### Prérequis
- Node.js v18+
- MongoDB local ou MongoDB Atlas
- Un compte mail (ex : Gmail) pour l’envoi des mails de réinitialisation

### Étapes

1. Clone le dépôt :
   ```bash
   git clone https://github.com/votre-utilisateur/planification.git
   cd planification
   ```

2. Installe les dépendances backend :
   ```bash
   cd backend
   npm install
   ```

3. Configure le fichier `.env` dans `/backend` :
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/planification
   JWT_SECRET=ton_jwt_secret
   MAIL_USER=ton_email@gmail.com
   MAIL_PASS=mot_de_passe_application
   CLIENT_URL=http://localhost:5500
   ```

4. Lance le serveur backend :
   ```bash
   npm start
   ```

5. Ouvre le frontend (tu peux utiliser une extension comme "Live Server" sur VS Code) :
   - Dossier : `frontend/`
   - Fichier d'entrée : `index.html`

---

## 🧪 Utilisation

- **Créer un compte** : via `register.html`
- **Se connecter** : via `login.html`  
- **Mot de passe oublié** : via `forgot_password.html`  
- **Réinitialiser** : via le lien envoyé par mail (ouvre `reset_password.html?token=...`)
- **Accès admin** : certaines routes ou pages peuvent être restreintes au rôle "admin"

---

## 🔐 Gestion des rôles

L'application utilise un système de rôles (`user`, `admin`) pour restreindre l'accès à certaines routes via un middleware `adminOnly`.

---

## 📬 Endpoints API

- `POST /api/auth/register` – Créer un compte
- `POST /api/auth/login` – Connexion utilisateur
- `POST /api/auth/forgot-password` – Envoi du lien de réinitialisation
- `POST /api/auth/reset-password` – Réinitialise le mot de passe
- `GET /api/users/me` – Profil de l’utilisateur connecté (protégé)

---

## 💡 Idées d'amélioration

- ✅ Ajout d’une vraie interface de tableau de bord pour créer et organiser des tâches
- 📆 Gestion de calendrier
- 📱 Version mobile dédiée
- 📊 Statistiques de productivité
- 🔔 Notifications par email ou push

---