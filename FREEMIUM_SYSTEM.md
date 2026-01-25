# Système Freemium - BannerCraft

## 📊 Vue d'ensemble

BannerCraft utilise un système freemium avec opérations limitées. Les utilisateurs gratuits peuvent créer 2 bannières par mois. Au-delà, ils doivent mettre à niveau leur plan.

## 🎯 Plans disponibles

### 🆓 Gratuit
- **Opérations**: 2 par mois (réinitialisation automatique)
- **Prix**: 0 FCFA
- **Fonctionnalités**:
  - Templates de base
  - Export PNG standard
  - Plateformes: LinkedIn, Facebook, Twitter
  - Personnalisation des couleurs
  - Filigrane subtil (marque BannerCraft)

### ⭐ Starter
- **Opérations**: 3 par mois
- **Prix**: 500 FCFA/mois
- **Fonctionnalités**:
  - Tout du plan Gratuit
  - 1 opération supplémentaire

### 🚀 Pro
- **Opérations**: 4 par mois
- **Prix**: 1500 FCFA/mois
- **Fonctionnalités**:
  - Tous les templates
  - Export PNG haute résolution
  - Enlever le filigrane
  - Support prioritaire

### 💎 Illimité
- **Opérations**: Illimitées
- **Prix**: 5000 FCFA/mois
- **Fonctionnalités**:
  - Tout du plan Pro
  - Opérations illimitées
  - Accès complet aux nouvelles fonctionnalités

## 🔧 Architecture technique

### UserContext (`contexts/UserContext.tsx`)

Gère l'état du plan de l'utilisateur avec localStorage:

```typescript
interface UserPlan {
  plan: 'free' | 'starter' | 'pro' | 'unlimited';
  operationsLimit: number;      // Total d'opérations autorisées
  operationsUsed: number;       // Nombre d'opérations utilisées
  isPremiumTemplates: boolean;  // Accès aux templates premium
  isHighResExport: boolean;     // Export haute résolution
  isWatermarkRemoved: boolean;  // Sans filigrane
  expiresAt: string;            // Date de réinitialisation (ISO)
}
```

**Fonctions clés:**
- `useOperation()`: Décrémente les opérations restantes
- `canExport()`: Vérifie si l'utilisateur peut exporter
- `operationsRemaining()`: Retourne le nombre d'opérations disponibles
- `getTimeUntilReset()`: Retourne le temps avant réinitialisation (ex: "5j 12h")

### Flux d'une opération

1. Utilisateur clique sur "Exporter"
2. Vérification avec `canExport()`
3. Si OK → Export de la bannière + `useOperation()`
4. Si KO → Affichage du message d'erreur + Lien vers Pricing

### Réinitialisation automatique

Chaque plan a une date d'expiration (`expiresAt`):
- **Gratuit**: Réinitialisation chaque mois (30 jours)
- **Payant**: Réinitialisation au premier du mois

Le contexte vérifie automatiquement chaque minute si les opérations doivent être réinitialisées.

## 💳 Paiements - Intégration Pabbly

### Credentials
- **ID Application**: `jWVQGPbDWRs59QPg0ulYWY2SJvDAcFvdXZJCAYbb_cCPnPl64yrA5aQAjoQVxevKnZYY78ytlHBUYSzatxayMQ`
- **Nom utilisateur**: `yNHtOacjRUjBAH8j0idZANCPrfJUyizMOmZsUB0K7QarVOOuU9To-YlHCXMRccRUoopRl2vSBPMdPgkVb8vIMg`
- **Mot de passe**: `Ny71dk4yDjlnELVgv7CsQj5YWX2iChLB9JF5Mof4TUOGppzF-pHLl4wjVIEutzzNSb9u5M_9y75ZYCXOGkI5WQ`
- **Token permanent**: `1b03a44cb993fc41432c8f447fc4e761072016b7`
- **Clé Webhook**: `2looqw_HKKb_qZXZ8CRwCvOoNYe_5lb6y1j1h575Ru7-dHqev2TEVys5Dhol7WiBRlh6wiJLPPkHa3xduu1UEg`

### Configuration recommandée

1. **Créer un scénario Pabbly** pour traiter les paiements:
   - Trigger: Webhook (recevoir les demandes de paiement)
   - Action: Envoyer email de confirmation
   - Action: Mettre à jour la base de données utilisateur

2. **Webhook URL** (à ajouter dans l'app):
   ```
   https://yourdomain.com/api/webhooks/pabbly
   ```

3. **Payload exemple** (à envoyer depuis le frontend):
   ```json
   {
     "userId": "user-uuid",
     "email": "user@example.com",
     "plan": "pro",
     "amount": 1500,
     "currency": "FCFA"
   }
   ```

## 📱 Interface utilisateur

### Page Éditeur
- **Header**: Affiche le compteur d'opérations (ex: "2/2")
- **Message d'erreur**: S'affiche quand limit atteinte
- **Bouton Upgrade**: Lien vers la page de pricing si gratuit et limite proche

### Page Pricing
- **4 cartes de plans** avec:
  - Icône et nom du plan
  - Prix en FCFA
  - Nombre d'opérations
  - Liste des fonctionnalités
  - Bouton "Choisir ce plan"
- **Tableau comparatif**: Montrant toutes les différences

### Comportement
- Le plan gratuit s'active immédiatement
- Les plans payants affichent une alerte avec infos de contact
- Les utilisateurs actuels voient un badge "✓ Plan actuel"

## 🔐 Sécurité

1. **localStorage**: Les données du plan sont stockées localement
   - ⚠️ À mettre à jour avec un backend pour sécuriser

2. **Validation côté frontend**: Vérification avant export
   - À coupler avec validation backend

3. **Webhooks Pabbly**: Recevront les confirmations de paiement
   - À valider et mettre à jour le plan de l'utilisateur

## 📈 Améliorations futures

- [ ] Backend d'authentification (Firebase, Supabase, etc.)
- [ ] Paiement en ligne (Stripe, Paypal, Mobile Money)
- [ ] Gestion de base de données (plans + historique)
- [ ] Factures automatiques
- [ ] Renouvellement automatique des abonnements
- [ ] Statistiques d'usage
- [ ] API pour intégrations

## 🎨 Customisation

Pour modifier les plans, éditer `/types/pricing.ts`:

```typescript
export const PRICING_PLANS: Record<Plan, PricingPlan> = {
  free: {
    // Modification des prix, opérations, etc.
  },
  // ...
};
```

## 📞 Support

Pour aider les utilisateurs à s'abonner:
1. Afficher les contact WhatsApp/Email lors du clic sur un plan payant
2. Traiter les paiements manuellement ou via Pabbly
3. Mettre à jour le plan de l'utilisateur après confirmation

---

**Dernière mise à jour**: 21 janvier 2026
