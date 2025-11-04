# 🚀 Guide de Démarrage Rapide

## Votre site d'anniversaire est prêt ! 

### 📍 Ce qui a été créé :

#### ✅ Fichier de données
- `src/data/anniversaire.js` - Toutes les informations personnalisables

#### ✅ 8 Composants réutilisables
1. **HeroBanner** - Bannière hero avec parallax
2. **InfoCard** - Cartes d'information élégantes
3. **Timeline** - Chronologie interactive
4. **GalleryItem** - Items de galerie avec overlay
5. **MessageCard** - Cartes de messages personnalisés
6. **EventDetails** - Détails d'événement complets
7. **QuoteCard** - Citations stylisées
8. **ContactCard** - Informations de contact
9. **FooterSection** - Footer avec réseaux sociaux

#### ✅ 8 Pages complètes
1. **Home** (`/`) - Page d'accueil avec aperçu complet
2. **À Propos** (`/apropos`) - Biographie et informations
3. **Événement** (`/evenement`) - Détails de la célébration
4. **Moments** (`/moments`) - Chronologie de vie
5. **Galerie** (`/galerie`) - Photos avec modal
6. **Messages** (`/messages`) - Messages des proches
7. **Contact** (`/contact`) - Coordonnées et réseaux sociaux
8. **Remerciements** (`/remerciements`) - Page de gratitude
9. **404** - Page d'erreur personnalisée

#### ✅ Navigation & Layout
- **BirthdayNavbar** - Menu de navigation adaptatif
- **Router** - Configuration complète des routes

---

## 🎨 Personnalisation en 3 étapes

### Étape 1 : Modifiez les données

Ouvrez `src/data/anniversaire.js` et personnalisez :

```javascript
{
  nom: "Votre Nom",              // ← Changez ici
  surnom: "Surnom",              // ← Changez ici
  age: 30,                       // ← Changez ici
  dateNaissance: "1995-07-15",   // ← Changez ici
  // ... etc
}
```

### Étape 2 : Ajoutez vos photos

Placez vos photos dans `public/img/` :
- `avatar.jpg` - Votre photo de profil
- `bg1.jpg` à `bg11.jpg` - Photos de fond
- Photos pour la galerie et les personnes

### Étape 3 : Testez !

```bash
npm run dev
```

Visitez : http://localhost:8081/

---

## 🎯 Points Importants

### Photos à remplacer :
```
public/img/
├── avatar.jpg        ← Photo de profil principale
├── bg1.jpg          ← Fond pour Remerciements
├── bg3.jpg          ← Fond pour À Propos
├── bg4.jpg          ← Fond pour Événement
├── bg5.jpg          ← Fond pour Accueil
├── bg6.jpg          ← Fond pour Moments
├── bg7.jpg          ← Fond pour Galerie
├── bg8.jpg          ← Fond pour Messages
└── bg11.jpg         ← Fond pour Contact
```

### Données importantes à personnaliser :

#### 1. Informations personnelles
```javascript
nom: "Mutombo Israel",
surnom: "Isra",
age: 30,
dateNaissance: "1995-07-15",
lieu: "Kinshasa, Ngaliema"
```

#### 2. Événement
```javascript
evenement: {
  titre: "Grande Célébration des 30 ans",
  date: "10 Novembre 2025",
  heure: "18h00",
  lieu: "Kinshasa, Ngaliema",
  adresse: "Avenue de la Libération",
  // ...
}
```

#### 3. Galerie photos
```javascript
photos: [
  { url: "img/photo1.jpg", titre: "...", description: "..." },
  // Ajoutez autant de photos que vous voulez
]
```

#### 4. Messages des proches
```javascript
personnel: [
  { 
    nom: "Prénom", 
    photo: "img/photo.jpg", 
    message: "Message...",
    role: "Relation"
  },
  // Ajoutez autant de personnes que vous voulez
]
```

#### 5. Contact
```javascript
contact: {
  email: "votre.email@example.com",
  whatsapp: "+243819876543",
  telephone: "+243819876543",
  facebook: "votre.profil",
  instagram: "@votre.profil"
}
```

---

## 🌈 Couleurs du thème

Par défaut, le site utilise :
- **Orange** (`#f96332`) - Couleur principale
- **Violet** (`#667eea` / `#764ba2`) - Dégradés
- **Blanc** - Fond principal

Pour changer, modifiez les styles dans chaque composant.

---

## 📱 Navigation

Le site est accessible via ces URLs :

| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Page principale |
| À Propos | `/apropos` | Biographie |
| Événement | `/evenement` | Détails de la fête |
| Moments | `/moments` | Timeline de vie |
| Galerie | `/galerie` | Photos |
| Messages | `/messages` | Messages des proches |
| Contact | `/contact` | Coordonnées |
| Merci | `/remerciements` | Remerciements |

---

## 🚀 Commandes utiles

```bash
# Développement
npm run dev                # Démarrer le serveur (port 8081)

# Production
npm run build             # Créer le build
npm run preview           # Prévisualiser le build

# Installation
npm install               # Installer les dépendances
```

---

## 💡 Astuces

### ✅ Ajouter des moments à la timeline

Dans `src/data/anniversaire.js` :

```javascript
moments: [
  { 
    annee: "2025", 
    description: "Nouveau moment", 
    icon: "now-ui-icons ui-2_favourite-28" 
  }
]
```

### ✅ Ajouter des photos à la galerie

```javascript
photos: [
  { 
    url: "img/nouvelle-photo.jpg", 
    titre: "Titre", 
    description: "Description" 
  }
]
```

### ✅ Ajouter des étapes au programme

```javascript
evenement: {
  programme: [
    { heure: "20h00", activite: "Nouvelle activité" }
  ]
}
```

---

## 🎉 C'est tout !

Votre site est **100% fonctionnel** et prêt à être personnalisé.

**Bon anniversaire ! 🎂**

---

## 📞 Support

Pour toute question, référez-vous au fichier `README-ANNIVERSAIRE.md` pour plus de détails.

