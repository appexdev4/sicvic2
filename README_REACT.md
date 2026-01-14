# Site de Campagne DSN - Version React + TypeScript

## ✅ Conversion Complète Terminée

Le projet a été entièrement converti en React + TypeScript tout en préservant exactement le même design et les mêmes fonctionnalités que la version HTML originale.

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```

## 📁 Structure du Projet

```
siteProjetVic26/
├── public/
│   └── Assets/          # Images et assets statiques
├── src/
│   ├── components/      # Composants React réutilisables
│   │   ├── Navbar.tsx
│   │   ├── BottomNav.tsx
│   │   ├── Hero.tsx
│   │   ├── FadeIn.tsx
│   │   ├── InteractiveMap.tsx
│   │   ├── TruthCards.tsx
│   │   ├── Footer.tsx
│   │   ├── Chatbot.tsx
│   │   └── sections/
│   │       ├── CandidatSection.tsx
│   │       ├── BilanSection.tsx
│   │       ├── VisionSection.tsx
│   │       ├── ActualitesSection.tsx
│   │       └── EngagementSection.tsx
│   ├── pages/           # Pages principales
│   │   ├── HomePage.tsx
│   │   ├── ProjetsPage.tsx
│   │   └── ActualitesPage.tsx
│   ├── hooks/           # Hooks personnalisés
│   │   ├── useSmoothScroll.ts
│   │   └── useFadeIn.ts
│   ├── types/           # Types TypeScript
│   │   └── index.ts
│   ├── App.tsx          # Composant racine avec routing
│   ├── main.tsx         # Point d'entrée
│   └── index.css        # Styles CSS (copié depuis css/styles.css)
├── index.html           # Template HTML
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## ✅ Fonctionnalités Converties

### ✅ Complété
- [x] Configuration React + TypeScript + Vite
- [x] Structure des dossiers
- [x] Routing avec React Router
- [x] Navigation (Navbar + BottomNav)
- [x] Composant Hero avec animation typing
- [x] Section Candidat
- [x] Section Bilan du Mandat (avec 6 thèmes)
- [x] Carte interactive SVG avec D3.js
- [x] Section Vision 2026-2031 (carousel)
- [x] Section Actualités (grille masonry)
- [x] Module Anti-Fake News (cartes flip)
- [x] Section Engagement Citoyen
- [x] Footer avec formulaire WhatsApp
- [x] Compteur de militants animé
- [x] Chatbot widget interactif
- [x] Pages Projets et Actualités complètes
- [x] Hooks personnalisés (smooth scroll, fade-in)
- [x] CSS intégré (copie complète)

## 🎯 Fonctionnalités Principales

### Navigation
- Navbar sticky avec menu hamburger mobile
- Bottom navigation bar pour mobile
- Smooth scroll vers les sections
- Navigation active automatique

### Sections
1. **Hero** : Section d'accueil avec animation typing (FORT/UNIS/PROSPÈRE)
2. **Candidat** : Présentation avec statistiques en bulles
3. **Bilan** : 6 thèmes avec cartes interactives + carte SVG
4. **Vision** : Carousel avec 5 axes de vision
5. **Actualités** : Grille masonry avec cartes sociales + module anti-fake news
6. **Engagement** : 4 options d'engagement citoyen
7. **Footer** : Formulaire WhatsApp + compteur animé

### Interactivité
- **Carte interactive** : SVG avec D3.js, marqueurs cliquables, popup
- **Carousel Vision** : Navigation avec boutons et indicateurs
- **Cartes flip** : Module anti-fake news avec animations 3D
- **Chatbot** : Interface de chat avec réponses automatiques
- **Animations** : Fade-in au scroll, compteur animé
- **Typing effect** : Animation du titre hero

## 🛠️ Technologies

- **React 18** : Framework UI
- **TypeScript** : Typage statique
- **Vite** : Build tool et dev server
- **React Router** : Navigation
- **D3.js** : Carte interactive SVG

## 📝 Notes

- Le CSS original est préservé dans `src/index.css`
- Les assets sont dans `public/Assets/`
- Tous les composants sont en TypeScript
- Le design et les fonctionnalités restent identiques à la version HTML
- Toutes les interactions JavaScript ont été converties en hooks React

## 🎨 Design

Le design est exactement le même que la version HTML originale :
- Palette de couleurs : Vert (#009543), Jaune (#FBDE4A), Rouge (#DC241F)
- Typographie : Inter (titres) + Poppins (textes)
- Responsive : Mobile-first, adaptatif
- Animations : Fade-in, typing, carousel, flip cards

## 🚀 Démarrage Rapide

```bash
# Installation
npm install

# Développement
npm run dev

# Le site sera accessible sur http://localhost:3000
```

## 📦 Build Production

```bash
npm run build
```

Les fichiers optimisés seront dans le dossier `dist/`.

---

**Conversion complète terminée** ✅ - Le site est maintenant en React + TypeScript avec toutes les fonctionnalités préservées !
