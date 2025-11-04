# 🎉 Site d'Anniversaire - Mutombo Israel

Un magnifique site statique d'anniversaire créé avec Vue.js et Now UI Kit, célébrant les 30 ans d'Israel.

## 📋 Description

Ce site est une célébration personnalisée comprenant :
- Une page d'accueil accueillante
- Une biographie détaillée
- Les détails de l'événement d'anniversaire
- Une chronologie des moments marquants
- Une galerie photos
- Des messages d'amour de proches
- Une page de remerciements
- Une page de contact

## 🚀 Démarrage rapide

### Prérequis
- Node.js (v14 ou supérieur)
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Le site sera accessible sur http://localhost:8081/
```

### Build de production

```bash
# Créer le build de production
npm run build

# Les fichiers seront dans le dossier dist/
```

## 📁 Structure du Projet

```
src/
├── data/
│   └── anniversaire.js          # Données du site (à personnaliser)
│
├── components/birthday/         # Composants réutilisables
│   ├── HeroBanner.vue          # Bannière hero avec parallax
│   ├── InfoCard.vue            # Carte d'information
│   ├── Timeline.vue            # Chronologie des événements
│   ├── GalleryItem.vue         # Item de galerie photo
│   ├── MessageCard.vue         # Carte de message
│   ├── EventDetails.vue        # Détails de l'événement
│   ├── QuoteCard.vue           # Carte de citation
│   ├── ContactCard.vue         # Carte de contact
│   └── FooterSection.vue       # Footer personnalisé
│
├── pages/birthday/             # Pages du site
│   ├── Home.vue                # Page d'accueil
│   ├── APropos.vue             # À propos
│   ├── Evenement.vue           # Détails de l'événement
│   ├── Moments.vue             # Chronologie de vie
│   ├── Galerie.vue             # Galerie photos
│   ├── Messages.vue            # Messages des proches
│   ├── Contact.vue             # Page de contact
│   ├── Remerciements.vue       # Page de remerciements
│   └── NotFound.vue            # Page 404
│
├── layout/
│   └── BirthdayNavbar.vue      # Navigation personnalisée
│
└── router.js                    # Configuration des routes
```

## 🎨 Personnalisation

### Modifier les données

Éditez le fichier `src/data/anniversaire.js` pour personnaliser :

```javascript
export default {
  nom: "Votre Nom",
  surnom: "Surnom",
  age: 30,
  dateNaissance: "1995-07-15",
  lieu: "Votre Ville",
  theme: "Votre Thème",
  bio: "Votre biographie...",
  // ... autres données
};
```

### Modifier les images

Remplacez les images dans le dossier `public/img/` :
- `avatar.jpg` - Photo de profil principale
- `bg*.jpg` - Images de fond pour les bannières hero
- Photos de la galerie et des personnes

### Modifier les couleurs

Les couleurs principales sont définies dans `src/data/anniversaire.js` :

```javascript
couleurs: {
  primaire: "#f96332",    // Orange
  secondaire: "#18ce0f",  // Vert
  accent: "#2ca8ff"       // Bleu
}
```

## 🌐 Navigation

Le site comprend les pages suivantes :

- **/** - Accueil (Home)
- **/apropos** - À propos
- **/evenement** - Détails de l'événement
- **/moments** - Chronologie de vie
- **/galerie** - Galerie photos
- **/messages** - Messages des proches
- **/contact** - Contact
- **/remerciements** - Remerciements

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte à tous les écrans :
- 📱 Mobile (< 576px)
- 📱 Tablette (576px - 992px)
- 💻 Desktop (> 992px)

## 🎯 Fonctionnalités

✅ Navigation fluide avec Vue Router
✅ Design moderne avec Now UI Kit
✅ Animations et transitions élégantes
✅ Galerie photos avec modal
✅ Timeline interactive
✅ Cartes de messages personnalisées
✅ Section événement avec programme détaillé
✅ Footer avec liens réseaux sociaux
✅ Page 404 personnalisée
✅ 100% statique (aucune base de données requise)

## 🛠 Technologies Utilisées

- **Vue.js 2** - Framework JavaScript
- **Vue Router** - Gestion des routes
- **Now UI Kit** - Framework UI
- **Vite** - Build tool ultra-rapide
- **Sass** - Préprocesseur CSS

## 📝 Notes

- Toutes les données sont stockées localement dans `src/data/anniversaire.js`
- Aucun backend ni API n'est nécessaire
- Le site est entièrement statique et peut être hébergé sur n'importe quel serveur web
- Les images doivent être placées dans `public/img/`

## 🚀 Déploiement

Pour déployer le site :

1. Construisez le projet :
```bash
npm run build
```

2. Le dossier `dist/` contient tous les fichiers nécessaires

3. Uploadez le contenu de `dist/` sur votre hébergeur (Netlify, Vercel, GitHub Pages, etc.)

## 📄 Licence

Ce projet est basé sur Now UI Kit de Creative Tim.

## 👨‍💻 Auteur

Créé avec ❤️ pour célébrer l'anniversaire d'Israel

---

🎂 **Joyeux Anniversaire !** 🎉

