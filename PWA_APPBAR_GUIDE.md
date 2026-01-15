# Guide PWA App Bar - Material Design

## 🎨 Aperçu

L'App Bar (barre supérieure) de la PWA suit le design Material Design avec un style violet moderne, similaire aux applications mobiles professionnelles.

## 📱 Caractéristiques

### Design
- **Couleur** : Dégradé violet (#6200EA → #7C4DFF)
- **Position** : Fixe en haut de l'écran
- **Hauteur** : 56px (standard Material Design)
- **Shadow** : Ombre légère pour profondeur

### Éléments

#### 1. **Menu Hamburger** (Gauche)
- Icône 3 lignes horizontales
- Ouvre un menu latéral (sidebar)
- Animations fluides

#### 2. **Titre de la page** (Centre)
- Texte blanc, taille 1.25rem
- Font : Inter Medium (500)
- Titre dynamique selon la page

#### 3. **Actions** (Droite)
- **Icône Cœur** : Favoris/J'aime
- **Icône Loupe** : Recherche
- **Menu 3 points** : Plus d'options

## 🔧 Utilisation

### Dans les pages PWA

```tsx
// Le titre est défini dans App.tsx pour chaque route
<Route path="/pwa/dashboard" element={
  <PWALayout pageTitle="Tableau de bord">
    <DashboardPage />
  </PWALayout>
} />
```

### Personnalisation

```tsx
<PWAAppBar 
  title="Mon titre personnalisé"
  showMenu={true}
  showFavorite={true}
  showSearch={true}
  onMenuClick={() => console.log('Menu clicked')}
  onFavoriteClick={() => console.log('Favorite clicked')}
  onSearchClick={() => console.log('Search clicked')}
  onMoreClick={() => console.log('More clicked')}
/>
```

### Props disponibles

| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| `title` | string | "Page title" | Titre affiché dans l'app bar |
| `showMenu` | boolean | true | Afficher le menu hamburger |
| `showFavorite` | boolean | true | Afficher l'icône cœur |
| `showSearch` | boolean | true | Afficher l'icône recherche |
| `onMenuClick` | function | - | Callback au clic sur le menu |
| `onFavoriteClick` | function | - | Callback au clic sur favoris |
| `onSearchClick` | function | - | Callback au clic sur recherche |
| `onMoreClick` | function | - | Callback au clic sur plus d'options |

## 📑 Menu Sidebar

Le menu latéral comprend :
- 🏠 Tableau de bord
- 🤝 Mon engagement
- 📍 Actions locales
- 📢 Partager
- 🎖️ Mes badges
- 👤 Mon profil
- 🌐 Site principal (retour)

### Animations
- **Overlay** : Fond sombre transparent avec fadeIn
- **Sidebar** : Glissement depuis la gauche (280px)
- **Fermeture** : Clic sur overlay ou bouton X

## 🎯 Menu More (3 points)

Dropdown dans le coin supérieur droit :
- Paramètres
- Aide
- À propos

## 🎨 Personnalisation des couleurs

Pour changer la couleur de l'app bar, modifiez dans `index.css` :

```css
.pwa-top-appbar {
    background: linear-gradient(135deg, #6200EA 0%, #7C4DFF 100%);
}
```

### Couleurs alternatives suggérées

#### Vert Congo (couleurs du drapeau)
```css
background: linear-gradient(135deg, #009543 0%, #00B050 100%);
```

#### Bleu institutionnel
```css
background: linear-gradient(135deg, #0A3D62 0%, #1565C0 100%);
```

#### Rouge accent
```css
background: linear-gradient(135deg, #C0392B 0%, #E74C3C 100%);
```

## 📱 Responsive

L'app bar est entièrement responsive :
- **Mobile** : Tous les éléments visibles
- **Tablette** : Identique
- **Desktop** : Identique (PWA mobile-first)

## ⚡ Performances

- Utilisation de CSS transitions (60fps)
- Position fixed avec transform pour animations
- Overlay avec backdrop-filter désactivé pour compatibilité

## 🔍 Accessibilité

- Tous les boutons ont des `aria-label`
- Navigation au clavier supportée
- Contraste WCAG AA compliant
- Focus visible sur tous les éléments interactifs

## 📝 Exemples de titres par page

| Page | Titre |
|------|-------|
| Dashboard | "Tableau de bord" |
| Engagement | "Mon engagement" |
| Actions locales | "Actions locales" |
| Partage | "Partager" |
| Badges | "Mes badges" |
| Profil | "Mon profil" |

## 🚀 Améliorations futures

- [ ] Badge de notification sur l'icône menu
- [ ] Animation de pulsation pour nouvelles alertes
- [ ] Barre de recherche expandable
- [ ] Support du mode sombre
- [ ] Personnalisation par utilisateur

---

**Créé pour la campagne DSN - Application Citoyenne**

