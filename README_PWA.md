# Application Citoyenne - PWA

## 🎯 Objectif

L'Application Citoyenne est une Progressive Web App (PWA) issue du site officiel de campagne. Elle permet à chaque citoyen de s'informer, de s'engager et d'agir concrètement pour l'avenir du pays.

👉 **Ce n'est pas une simple application d'information, mais un outil militant personnel.**

## 🧠 Positionnement MilitanTech

L'application permet à chaque citoyen de :
- ✅ Choisir son rôle dans la campagne
- ✅ Agir à son niveau
- ✅ Suivre son impact
- ✅ Recevoir des alertes ciblées
- ✅ Participer à la mobilisation locale

**"La campagne dans votre poche."**

## 👥 Public cible

- Sympathisants
- Militants
- Volontaires terrain
- Ambassadeurs digitaux
- Citoyens souhaitant s'informer et agir

## 🧩 Origine & accès

- ✅ Issue directement du site officiel
- ✅ Installation en 1 clic depuis le navigateur
- ✅ Sans passage par Google Play ou App Store
- ✅ Compatible Android / iOS / Desktop
- ✅ Fonctionne même avec connexion limitée

## 📱 Fonctionnalités principales

### 🏠 Écran d'accueil (Dashboard)
- Message de bienvenue personnalisé
- Statut de l'utilisateur (Visiteur, Sympathisant, Ambassadeur, Militant actif)
- Résumé rapide : Actions disponibles, Dernières actualités, Prochaine action locale

### 🤝 Module Engagement
- Choix ou évolution du rôle citoyen
- Actions proposées selon le rôle :
  - Relayer un message
  - Participer à une action locale
  - Devenir volontaire
  - Mobiliser son entourage
- Badge de progression

### 📍 Module Actions Locales
- Détection ou sélection de la zone (ville / quartier)
- Liste des actions terrain : réunions, sensibilisation, événements
- Contact avec les relais locaux

### 📢 Module Partage & Mobilisation
- Messages officiels prêts à partager
- Visuels et vidéos optimisés
- Partage prioritaire via WhatsApp
- Historique des partages

### 🔔 Notifications & Alertes
- Actualités importantes
- Déplacements du candidat
- Appels à mobilisation
- Actions urgentes par zone

### 📰 Actualités & Direct
- Actualités de campagne
- Discours
- Vidéos
- Lives
- Mode offline : Consultation possible des contenus récents

### 🗺️ Carte des Réalisations & Projets
- Carte interactive du Congo
- Projets réalisés par région
- Projets en cours
- Vision future

### 🎖️ Statut & Reconnaissance
- Badges militants
- Niveau d'engagement
- Messages de remerciement
- Reconnaissance symbolique

### 🤖 Assistant Citoyen (Chatbot)
- Informer
- Orienter
- Activer
- Actions rapides

### ⚙️ Paramètres & Profil
- Langue
- Zone géographique
- Notifications
- Données personnelles (minimales)
- Suppression ou désactivation du compte

## 🚀 Installation

### Pour les utilisateurs

1. Visitez le site sur votre navigateur mobile ou desktop
2. Cliquez sur "Installer l'application" quand l'invite apparaît
3. L'application sera installée sur votre appareil

### Pour les développeurs

```bash
# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```

## 📁 Structure du projet

```
src/
├── pages/
│   ├── pwa/              # Pages PWA
│   │   ├── DashboardPage.tsx
│   │   ├── EngagementPage.tsx
│   │   ├── ActionsLocalesPage.tsx
│   │   └── PartagePage.tsx
│   ├── HomePage.tsx      # Page d'accueil du site
│   ├── ProjetsPage.tsx
│   └── ActualitesPage.tsx
├── components/           # Composants réutilisables
├── contexts/
│   └── PWAContext.tsx    # Contexte PWA global
├── types/
│   └── pwa.ts            # Types TypeScript pour la PWA
└── utils/
    └── pwa.ts            # Utilitaires PWA

public/
├── manifest.json         # Manifest PWA
├── sw.js                 # Service Worker
└── Assets/              # Icônes et images
```

## 🔧 Configuration

### Manifest.json
Le fichier `public/manifest.json` contient toutes les métadonnées de l'application PWA :
- Nom et description
- Icônes (72x72 à 512x512)
- Couleurs de thème
- Mode d'affichage (standalone)
- Raccourcis

### Service Worker
Le fichier `public/sw.js` gère :
- La mise en cache des ressources
- Le mode offline
- Les notifications push
- La synchronisation en arrière-plan

## 🎨 Design & UX

- Design cohérent avec le site
- Mobile-first
- Navigation simple
- Icônes claires
- Animations légères
- Couleurs institutionnelles (Vert #009543, Jaune #FBDE4A, Rouge #DC241F)

## 🔐 Sécurité & confiance

- Collecte minimale des données
- Transparence sur l'usage
- Pas de spam
- Respect de la vie privée

## 📊 Routes PWA

- `/pwa` ou `/pwa/dashboard` - Dashboard principal
- `/pwa/engagement` - Module d'engagement
- `/pwa/actions-locales` - Actions locales
- `/pwa/partage` - Partage et mobilisation

## 🎯 Valeur stratégique

Grâce à cette application, la campagne dispose :
- ✅ D'un canal direct vers les citoyens
- ✅ D'une mobilisation mesurable
- ✅ D'une coordination terrain optimisée
- ✅ D'un outil moderne et crédible

## 📝 Notes

- L'application fonctionne en mode offline grâce au Service Worker
- Les données sont stockées localement (localStorage)
- Les notifications nécessitent la permission de l'utilisateur
- La géolocalisation est optionnelle

## 🔄 Mises à jour

Le Service Worker met automatiquement à jour le cache lors de nouvelles versions de l'application.

