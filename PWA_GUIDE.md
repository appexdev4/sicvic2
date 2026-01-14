# 📱 Guide PWA (Progressive Web App)

## ✅ Configuration complète

Votre site est maintenant une **Progressive Web App** complète ! 🎉

### 🎯 Fonctionnalités PWA activées

#### 1. **Installation sur l'écran d'accueil**
- ✅ L'application peut être installée comme une app native
- ✅ Prompt d'installation automatique après 3 secondes
- ✅ Fonctionne sur Android, iOS, Windows, macOS

#### 2. **Mode hors ligne**
- ✅ Service Worker configuré avec Workbox
- ✅ Cache intelligent des ressources
- ✅ Images et assets mis en cache
- ✅ Fonts Google mises en cache (1 an)

#### 3. **Performances optimisées**
- ✅ Cache-First pour les images (30 jours)
- ✅ Chargement instantané après installation
- ✅ Mise à jour automatique du service worker

#### 4. **Expérience native**
- ✅ Icône sur l'écran d'accueil
- ✅ Splash screen automatique
- ✅ Mode standalone (sans barre d'adresse)
- ✅ Orientation portrait

## 🎨 Icônes PWA

Les icônes PWA ont été créées avec les couleurs du drapeau congolais :
- `public/pwa-192x192.svg` - Petite icône
- `public/pwa-512x512.svg` - Grande icône

### 📝 Pour convertir en PNG (optionnel mais recommandé)

Les SVG fonctionnent, mais pour une meilleure compatibilité :

1. **En ligne** :
   - Allez sur https://cloudconvert.com/svg-to-png
   - Uploadez `pwa-192x192.svg` et `pwa-512x512.svg`
   - Téléchargez les PNG
   - Remplacez dans le dossier `public/`
   - Mettez à jour `vite.config.ts` pour utiliser les PNG

2. **Avec un outil** :
   ```bash
   # Avec ImageMagick
   magick convert pwa-192x192.svg pwa-192x192.png
   magick convert pwa-512x512.svg pwa-512x512.png
   ```

## 🚀 Tester la PWA

### En développement

```bash
npm run dev
```

1. Ouvrez `http://localhost:3000`
2. Attendez 3 secondes → Le prompt d'installation apparaît
3. Cliquez sur "Installer"
4. L'app s'ouvre en mode standalone

### En production

```bash
npm run build
npm run preview
```

Ou déployez sur :
- **Vercel** : `vercel deploy`
- **Netlify** : `netlify deploy`
- **GitHub Pages** : Build et upload

## 📱 Test sur mobile

### Android (Chrome)
1. Ouvrez le site sur Chrome mobile
2. Menu → "Installer l'application"
3. L'icône apparaît sur l'écran d'accueil

### iOS (Safari)
1. Ouvrez le site sur Safari
2. Bouton Partager → "Sur l'écran d'accueil"
3. L'icône apparaît (mode standalone limité sur iOS)

### Windows/Mac (Chrome/Edge)
1. Icône d'installation dans la barre d'adresse
2. Ou Menu → "Installer Campagne DSN..."
3. L'app s'ouvre dans sa propre fenêtre

## 🔧 Configuration technique

### Manifest (vite.config.ts)

```typescript
{
  name: 'Campagne - Le Pays se Transforme',
  short_name: 'Campagne DSN',
  theme_color: '#009543', // Vert Congo
  background_color: '#FFFFFF',
  display: 'standalone',
  start_url: '/',
  orientation: 'portrait-primary'
}
```

### Service Worker (Workbox)

**Stratégies de cache :**
- **Images** : Cache-First (30 jours)
- **Fonts Google** : Cache-First (1 an)
- **Assets** : Cache automatique lors du build

## 📊 Fonctionnalités PWA

| Fonctionnalité | Status | Description |
|---------------|--------|-------------|
| 📥 Installation | ✅ | App installable sur tous les OS |
| 🔌 Hors ligne | ✅ | Fonctionne sans connexion |
| 📱 Mode standalone | ✅ | Pas de barre d'adresse |
| 🎨 Icône custom | ✅ | Drapeau Congo (vert/jaune) |
| ⚡ Performance | ✅ | Cache intelligent |
| 🔄 Auto-update | ✅ | Mise à jour automatique |

## 🎯 Avantages pour l'utilisateur

1. **Installation facile** - 1 clic pour ajouter à l'écran d'accueil
2. **Accès rapide** - Icône dédiée comme une vraie app
3. **Hors ligne** - Contenu accessible sans internet
4. **Performance** - Chargement ultra-rapide
5. **Expérience native** - Mode standalone sans barre d'adresse

## 📦 Packages installés

```json
{
  "vite-plugin-pwa": "^0.x.x",
  "workbox-window": "^7.x.x",
  "@types/node": "^20.x.x"
}
```

## 🐛 Dépannage

### Le prompt n'apparaît pas
- Vérifiez que vous êtes en HTTPS (ou localhost)
- Vérifiez que le manifest est valide
- Vérifiez la console du navigateur

### L'app ne se met pas à jour
- Le service worker se met à jour automatiquement
- Forcez la mise à jour : DevTools → Application → Service Workers → Update

### Les icônes ne s'affichent pas
- Vérifiez que les fichiers SVG sont dans `public/`
- Vérifiez les chemins dans `vite.config.ts`
- Pour une meilleure compatibilité, utilisez des PNG

