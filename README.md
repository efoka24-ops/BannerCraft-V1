# BannerCraft - Structure du Projet

## 📁 Arborescence

```
BannerCraft/
├── components/                    # Tous les composants React
│   ├── Layout.tsx                # Layout principal avec header/footer
│   ├── ui/                        # Composants UI génériques (shadcn)
│   ├── banner/                    # Composants bannière
│   │   ├── BannerCanvas.tsx       # Zone de rendu de la bannière
│   │   ├── EditorControls.tsx     # Panneau de contrôle de l'éditeur
│   │   └── index.ts
│   ├── home/                      # Sections de la page d'accueil
│   │   ├── HeroSection.tsx        # Bannière hero
│   │   ├── FeaturesSection.tsx    # Fonctionnalités principales
│   │   ├── PlatformsSection.tsx   # Plateformes supportées
│   │   ├── DomainSelector.tsx     # Sélecteur de domaine
│   │   ├── CTASection.tsx         # Appel à l'action
│   │   └── index.ts
│   ├── templates/                 # Composants templates
│   │   ├── FilterBar.tsx          # Barre de filtres
│   │   ├── templateConstants.ts   # Données et constantes
│   │   └── index.ts
│   └── index.ts
│
├── pages/                         # Pages principales
│   ├── Home.tsx                   # Page d'accueil
│   ├── Editor.tsx                 # Éditeur de bannière
│   ├── Templates.tsx              # Galerie de templates
│   └── Pricing.tsx                # Page de tarification
│
├── types/                         # Types TypeScript
│   ├── template.ts                # Types pour templates et éditeur
│   └── index.ts
│
├── utils/                         # Utilitaires
│   └── index.ts                   # Fonctions utiles et constantes
│
└── entities/                      # Modèles de données (à compléter)
```

## 📝 Description des Fichiers Clés

### Pages
- **Home**: Page d'accueil avec sections hero, features, platforms, etc.
- **Editor**: Éditeur de bannière avec preview et contrôles
- **Templates**: Galerie de templates avec filtres
- **Pricing**: Page de tarification avec plans

### Composants
- **Layout**: Wrapping principal (header, navigation, footer)
- **Banner**: Composants spécifiques à l'édition de bannières
- **Home**: Sections réutilisables de la page d'accueil
- **Templates**: Composants pour la galerie et filtrage

### Types
- **Template**: Types pour Template, EditorSettings, Platform, Profession, Style, Situation

### Utils
- **createPageUrl()**: Générateur d'URL de pages
- **PLATFORM_SIZES**: Dimensions des bannières par plateforme

## 🚀 Comment Utiliser

### Importer des Composants

```typescript
// Depuis les pages
import Home from '@/pages/Home';
import Editor from '@/pages/Editor';

// Depuis les composants
import { Layout } from '@/components';
import { BannerCanvas, EditorControls } from '@/components/banner';

// Depuis les types
import type { Template, EditorSettings } from '@/types';
```

### Utiliser les Constantes

```typescript
import { TEMPLATES, PROFESSIONS, STYLES, SITUATIONS } from '@/components/templates';
import { PLATFORM_SIZES, createPageUrl } from '@/utils';
```

## 🎨 Architecture

La structure suit le pattern suivant:
- **Pages**: Points d'entrée pour les routes
- **Components**: Briques réutilisables
- **Types**: Définitions de types TypeScript
- **Utils**: Fonctions utilitaires et constantes

Chaque dossier a un `index.ts` pour faciliter les imports.

## 📦 Dépendances Principales

- React + TypeScript
- React Router (routing)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Lucide React (icônes)
- html2canvas (export bannières)
- shadcn/ui (composants UI)
# BannerCraft-V1
