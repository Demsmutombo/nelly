# 📸 Organisation des Images - Site Nelly

## ✅ Images copiées et organisées

### 📁 Structure des dossiers :

```
public/img/
├── nelly/           → 20 photos de Nelly
├── famille/         → 28 photos de famille
├── souvenirs/       → 19 photos de souvenirs
├── voeux/           → 9 photos de vœux
└── videos/          → 6 vidéos
```

## 🎯 Utilisation dans le site :

### 1. **Photo de profil de Nelly** (pages À Propos & Remerciements) :
- `img/nelly/WhatsApp Image 2025-11-04 at 11.31.09 (1).jpeg`

### 2. **Photos de la galerie** (16 photos affichées) :
- 4 photos de Nelly
- 6 photos de famille
- 6 photos de souvenirs

### 3. **Photos des messages** (4 personnes) :
- Époux : `img/famille/WhatsApp Image 2025-11-04 at 11.32.30.jpeg`
- Enfants : `img/famille/WhatsApp Image 2025-11-04 at 11.32.32 (1).jpeg`
- Famille : `img/famille/WhatsApp Image 2025-11-04 at 11.32.33 (2).jpeg`
- Amis : `img/famille/WhatsApp Image 2025-11-04 at 11.32.34 (1).jpeg`

### 4. **Images de la page d'accueil** (section story) :
- Image gauche avec citation : Photo de Nelly
- Image centrale : Photo de famille
- Image droite : Photo de famille

### 5. **Vidéos disponibles** :
- 6 vidéos dans `public/img/videos/`
- 2 vidéos configurées dans le site avec thumbnails

## 📝 Pour ajouter plus de photos :

1. Éditez `src/data/anniversaire.js`
2. Section `photos:` - Ajoutez des entrées comme :
```javascript
{ 
  url: "img/nelly/nom-fichier.jpeg", 
  titre: "Titre", 
  description: "Description" 
}
```

3. Section `personnel:` - Modifiez les photos des messages :
```javascript
{ 
  nom: "Prénom", 
  photo: "img/famille/nom-fichier.jpeg", 
  message: "...",
  role: "..." 
}
```

## 🎨 Images de fond disponibles :

Vous avez maintenant accès à :
- **20 photos de Nelly** pour profils et portraits
- **28 photos de famille** pour sections familiales
- **19 souvenirs** pour la galerie
- **9 photos de vœux** (non encore utilisées - peuvent être ajoutées)
- **6 vidéos** (utilisables dans la section vidéos)

## 🔄 Pour voir les changements :

1. Rafraîchissez Safari (Cmd+R)
2. Si les anciennes images s'affichent encore, faites Cmd+Shift+R
3. Les nouvelles photos de Nelly apparaîtront !

---

✨ Toutes les images de Nelly sont maintenant parfaitement intégrées au site !

