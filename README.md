# Site Institutionnel - Campagne Digitale

Interface web moderne, épurée et professionnelle pour un site institutionnel / campagne digitale à fort impact.

## 🎨 Caractéristiques

- **Design moderne et minimaliste** : Interface clean avec beaucoup d'espace blanc
- **Mobile-first** : Design responsive optimisé pour tous les appareils
- **Palette de couleurs professionnelle** :
  - Bleu (#0A3D62) : Couleur principale
  - Rouge (#C0392B) : Actions importantes (CTA)
  - Vert (#27AE60) : Validation et succès
- **Typographie** :
  - Titres : Inter (alternative à Visby)
  - Textes : Poppins
- **Composants UI** :
  - Navigation sticky avec menu hamburger mobile
  - Bottom navigation bar sur mobile
  - Slider avant/après interactif
  - Cards avec effets hover
  - Badges (LIVE, VÉRIFIÉ)
  - Formulaires accessibles
- **Animations douces** : Fade-in au scroll, transitions fluides

## 📁 Structure du projet

```
siteProjetVic26/
├── index.html          # Page principale
├── css/
│   └── styles.css      # Styles CSS complets
├── js/
│   └── main.js         # JavaScript pour interactions
└── README.md           # Documentation
```

## 🚀 Utilisation

1. Ouvrez `index.html` dans votre navigateur
2. Ou servez les fichiers via un serveur local :
   ```bash
   # Avec Python
   python -m http.server 8000
   
   # Avec Node.js (http-server)
   npx http-server
   ```

## 🎯 Fonctionnalités

### Navigation
- Navbar sticky qui change d'apparence au scroll
- Menu hamburger sur mobile
- Bottom navigation bar avec 4 icônes sur mobile
- Smooth scroll vers les sections

### Sections
- **Hero** : Section d'accueil avec CTA
- **À propos** : Présentation avec cards
- **Campagne** : Slider avant/après et social cards
- **Résultats** : Statistiques avec cards
- **Contact** : Formulaire de contact
- **Footer** : Liens et réseaux sociaux

### Interactions
- Slider avant/après interactif (souris et tactile)
- Animations fade-in au scroll
- Effets hover sur les cards et boutons
- Navigation active automatique

## 🎨 Personnalisation

### Couleurs
Modifiez les variables CSS dans `css/styles.css` :
```css
:root {
    --color-primary: #0A3D62;
    --color-secondary: #C0392B;
    --color-success: #27AE60;
    /* ... */
}
```

### Typographie
Pour utiliser Visby au lieu d'Inter :
1. Téléchargez Visby depuis [connary.com/visby.html](https://www.connary.com/visby.html)
2. Ajoutez les fichiers dans un dossier `fonts/`
3. Ajoutez les déclarations `@font-face` dans `css/styles.css`
4. Remplacez `--font-heading: 'Inter'` par `--font-heading: 'Visby'`

### Contenu
Modifiez le contenu directement dans `index.html` :
- Remplacez les textes placeholder
- Ajoutez vos propres images
- Personnalisez les sections selon vos besoins

## 📱 Responsive

Le design est optimisé pour :
- **Mobile** : 320px - 767px
- **Tablette** : 768px - 1023px
- **Desktop** : 1024px+

## ♿ Accessibilité

- Contraste de couleurs conforme WCAG
- Navigation au clavier
- Focus visible
- Support des lecteurs d'écran
- Respect de `prefers-reduced-motion`

## 🛠️ Technologies

- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- JavaScript (Vanilla, ES6+)
- Google Fonts (Inter, Poppins)

## 📝 Notes

- Les images placeholder peuvent être remplacées par vos propres assets
- Le formulaire de contact nécessite un backend pour fonctionner
- Compatible avec tous les navigateurs modernes

## 📄 Licence

Ce projet est fourni tel quel pour usage dans votre campagne digitale.




