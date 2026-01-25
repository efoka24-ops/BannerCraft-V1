# 🚀 Guide d'Installation - BannerCraft

## Prérequis

- **Node.js** version 18.x ou supérieure
- **npm** version 9.x ou supérieure

Vérifiez votre version:
```bash
node --version
npm --version
```

## Installation des Dépendances

### Option 1: Installation Automatique (Windows)

Double-cliquez sur `install.bat` et suivez les instructions.

### Option 2: Installation Manuelle

Ouvrez un terminal dans le dossier BannerCraft et exécutez:

```bash
npm install
```

Ou si vous avez des problèmes de compatibilité:

```bash
npm install --legacy-peer-deps
```

## 🎯 Commandes Disponibles

Une fois les dépendances installées, vous pouvez utiliser:

```bash
# Démarrer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Aperçu du build de production
npm run preview

# Vérifier les erreurs TypeScript
npm run type-check

# Linter le code
npm run lint
```

## 📦 Dépendances Principales Installées

### Runtime Dependencies
- `react@18.2.0` - Framework UI
- `react-dom@18.2.0` - React DOM
- `react-router-dom@6.20.0` - Routing
- `framer-motion@10.16.4` - Animations
- `lucide-react@0.344.0` - Icons
- `html2canvas@1.4.1` - Export bannières PNG
- `tailwindcss` - Styling
- `clsx` & `tailwind-merge` - CSS utils

### Dev Dependencies
- `typescript@5.2.2` - TypeScript compiler
- `vite@5.0.2` - Build tool & dev server
- `@vitejs/plugin-react` - React plugin for Vite
- `tailwindcss@3.3.6` - CSS framework
- `eslint` & `@typescript-eslint` - Linting

## ✅ Vérification de l'Installation

Après l'installation, vérifiez que tout fonctionne:

```bash
npm run type-check
```

Puis démarrez le serveur:

```bash
npm run dev
```

Ouvrez votre navigateur à `http://localhost:3000`

## 🆘 Dépannage

### "npm: command not found"
Node.js n'est pas installé. Téléchargez-le de [nodejs.org](https://nodejs.org)

### Erreurs de dépendances
Essayez:
```bash
npm install --legacy-peer-deps
```

### Port 3000 déjà utilisé
Modifiez le port dans `vite.config.ts`:
```typescript
server: {
  port: 3001, // ou un autre port libre
}
```

### Erreurs TypeScript
Assurez-vous que votre IDE (VS Code) utilise la bonne version de TypeScript:
- Appuyez sur `Ctrl+Shift+P`
- Tapez "Select TypeScript Version"
- Choisissez "Use workspace version"

## 📂 Structure Post-Installation

Après `npm install`, vous devriez avoir:

```
BannerCraft/
├── node_modules/          # Dépendances (créé après npm install)
├── components/
├── pages/
├── types/
├── utils/
├── package.json
├── package-lock.json      # Créé après npm install
├── vite.config.ts
├── tsconfig.json
├── index.html
├── main.tsx
└── ...
```

## 🎨 Configuration Vite

Le serveur de développement Vite:
- Ouvre automatiquement votre navigateur
- Supporte le Hot Module Replacement (HMR)
- Compile TypeScript en temps réel

## 🔧 Configuration TypeScript

- **Strict mode activé** pour une meilleure vérification de types
- **Chemin alias** `@/` pour les imports faciles
- **JSX transformé** automatiquement avec React 17+

## 📋 Checklist d'Installation

- [ ] Node.js 18+ installé
- [ ] `npm install` exécuté sans erreurs
- [ ] `npm run type-check` passe sans erreurs
- [ ] `npm run dev` démarre sans erreurs
- [ ] Navigateur ouvre `http://localhost:3000`
- [ ] Page d'accueil BannerCraft s'affiche

## 🆕 Ajouter de Nouvelles Dépendances

Pour ajouter une nouvelle dépendance:

```bash
npm install nom-du-package
```

Pour ajouter une dépendance de développement:

```bash
npm install --save-dev nom-du-package
```

## 🔄 Mettre à Jour les Dépendances

Voir les dépendances obsolètes:
```bash
npm outdated
```

Mettre à jour une dépendance spécifique:
```bash
npm update nom-du-package
```

Mettre à jour toutes les dépendances:
```bash
npm update
```

---

**Besoin d'aide?** Consultez la [documentation Vite](https://vitejs.dev/) ou la [documentation React](https://react.dev/)
