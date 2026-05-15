# PlaySmart v2.0 🎮

Plateforme éducative innovante pour apprendre en s'amusant.
Projet CIEL — développé par Maxence Davanture.

---

## 📁 Structure du projet

```
playsmart/
├── index.html              # Page d'accueil
├── login.html              # Page de connexion
├── style.css               # Styles principaux (variables CSS)
├── script.js               # Script principal (applique les paramètres)
├── assets/
│   └── logo.png            # Logo PlaySmart
├── js/
│   ├── firebase-config.js  # ⚠️ Config Firebase à remplir
│   ├── achievements.js     # Système de succès
│   └── games-database.js   # Base de données des jeux
└── pages/
    ├── educatif.html       # Choix niveau (éducatif)
    ├── minijeux.html       # Choix niveau (mini-jeux)
    ├── selection-classe.html
    ├── liste-jeux.html
    ├── parametres.html
    ├── personnalisation.html  # Thème, fonds, boutons, polices
    ├── profil.html         # Profil + succès
    ├── about.html
    └── changelog.html
```

---

## 🔧 Configuration Firebase (OBLIGATOIRE pour la connexion Google)

### Étape 1 : Créer un projet Firebase

1. Va sur https://console.firebase.google.com
2. Clique sur **"Ajouter un projet"** → donne-lui un nom (ex: `playsmart`)
3. Suis l'assistant (tu peux désactiver Google Analytics)

### Étape 2 : Activer l'authentification Google

1. Dans la console, va dans **"Authentication"** → **"Get started"**
2. Onglet **"Sign-in method"** → active **"Google"**
3. Choisis un nom public et un email de support → **Enregistrer**

### Étape 3 : Créer Firestore (base de données)

1. Va dans **"Firestore Database"** → **"Créer une base de données"**
2. Choisis **mode test** (pour le dev) ou **mode production** (avec règles)
3. Choisis ta région (eur3 pour l'Europe)

### Règles Firestore recommandées (mode production)

Dans **Firestore → Règles**, remplace par :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Étape 4 : Récupérer ta config

1. Dans **Paramètres du projet** (⚙️ en haut à gauche)
2. Section **"Vos applications"** → clique sur **"</>"** (Web)
3. Donne un surnom (ex: `playsmart-web`) → **Enregistrer**
4. Copie l'objet `firebaseConfig` qui s'affiche

### Étape 5 : Coller la config

Ouvre `js/firebase-config.js` et **remplace les valeurs** dans :

```js
const firebaseConfig = {
    apiKey: "VOTRE_API_KEY",           // ← remplace
    authDomain: "VOTRE_PROJECT.firebaseapp.com",
    projectId: "VOTRE_PROJECT_ID",
    storageBucket: "VOTRE_PROJECT.appspot.com",
    messagingSenderId: "VOTRE_SENDER_ID",
    appId: "VOTRE_APP_ID"
};
```

### Étape 6 : Autoriser ton domaine

Dans **Authentication → Settings → Authorized domains**, ajoute :
- `localhost` (déjà présent)
- Ton domaine de production si tu en as un (ex: `playsmart.netlify.app`)

---

## 🚀 Lancer en local

⚠️ **Important** : tu DOIS lancer un serveur web local (les modules ES6 ne marchent pas en `file://`).

### Option 1 : Avec Python
```bash
cd playsmart
python3 -m http.server 8000
```
Puis va sur http://localhost:8000

### Option 2 : Avec Node.js
```bash
npx serve playsmart
```

### Option 3 : VS Code
Installe l'extension **"Live Server"** → clic droit sur `index.html` → **"Open with Live Server"**

---

## 🎯 Fonctionnalités

### 🔐 Authentification
- ✅ Connexion Google (Firebase Auth)
- ✅ Mode invité (sauvegarde locale uniquement)
- ✅ Restriction Google pour les **primaires** (< 13 ans selon CGU Google)
- ✅ Liaison Google possible depuis le profil

### ☁️ Sauvegarde cloud
- Tes paramètres, succès et niveau sont sauvegardés automatiquement
- Tu retrouves tout sur n'importe quel appareil en te reconnectant

### 🎨 Personnalisation (toutes actives)
- **Thème** : clair / sombre
- **Fonds d'écran** : 8 paires × 2 modes = 16 fonds
- **Styles de boutons** : 8 styles modernes
- **Polices** : 8 polices Google Fonts

### 🏆 Système de succès
27 succès à débloquer répartis en 5 catégories :
- Découverte
- Personnalisation
- Jeux
- Progression
- Spécial

### 📚 Catalogue de jeux
78 jeux référencés (3 éducatifs + 3 mini-jeux × 12 classes) :
- **Primaire** : CP, CE1, CE2, CM1, CM2
- **Collège** : 6ème, 5ème, 4ème, 3ème
- **Lycée** : 2nde, 1ère, Terminale

---

## ✅ Tester sans Firebase

Si tu n'as pas encore configuré Firebase :
- La connexion Google affichera un avertissement
- Le mode **invité** fonctionne parfaitement (tout est sauvegardé en localStorage)

Tu peux ainsi tester toute l'app avant de configurer Firebase.

---

## 📝 Notes techniques

- ES6 modules (Firebase chargé via CDN)
- Pas de framework, vanilla JS pur
- Variables CSS pour la personnalisation dynamique
- localStorage pour le mode invité
- Firestore pour la sauvegarde cloud
