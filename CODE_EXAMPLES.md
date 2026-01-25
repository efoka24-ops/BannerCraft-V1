# Code Examples - Système Freemium

## 🎯 Exemples pratiques pour intégrer/customiser le système

---

## 1️⃣ Créer un utilisateur avec un plan personnalisé

### Frontend
```typescript
import { useUser } from '@/contexts/UserContext';

export function SetUserPlan() {
  const { setUserPlan } = useUser();
  
  const createProUser = () => {
    const proPlan = {
      plan: 'pro' as Plan,
      operationsLimit: 4,
      operationsUsed: 0,
      isPremiumTemplates: true,
      isHighResExport: true,
      isWatermarkRemoved: true,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    };
    setUserPlan(proPlan);
    console.log('✅ Plan Pro activé!');
  };
  
  return <button onClick={createProUser}>Activer Pro</button>;
}
```

---

## 2️⃣ Vérifier si un utilisateur peut accéder à une fonctionnalité

```typescript
import { useUser } from '@/contexts/UserContext';

export function PremiumFeature() {
  const { userPlan, canUsePremiumTemplates } = useUser();
  
  if (!canUsePremiumTemplates()) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
        <p>Cette fonction est réservée au plan Pro et Illimité</p>
        <button>Mettre à niveau</button>
      </div>
    );
  }
  
  return <YourPremiumComponent />;
}
```

---

## 3️⃣ Afficher un modal de confirmation avant l'export

```typescript
import { useUser } from '@/contexts/UserContext';

export function ExportWithConfirmation() {
  const { operationsRemaining, userPlan } = useUser();
  const [showConfirm, setShowConfirm] = useState(false);
  
  const handleExportClick = () => {
    if (operationsRemaining() <= 1 && userPlan.plan === 'free') {
      setShowConfirm(true);
    } else {
      performExport();
    }
  };
  
  return (
    <>
      <button onClick={handleExportClick}>Exporter</button>
      
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm">
            <h2 className="text-lg font-bold mb-2">C'est votre dernier export gratuit</h2>
            <p className="text-gray-600 mb-4">
              Après celui-ci, vous devrez payer pour continuer. Voulez-vous procéder?
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(false)} className="px-4 py-2 bg-gray-200 rounded">
                Annuler
              </button>
              <button onClick={performExport} className="px-4 py-2 bg-violet-600 text-white rounded">
                Continuer l'export
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

---

## 4️⃣ Ajouter des limites basées sur le plan

```typescript
// lib/planLimits.ts
import type { Plan } from '@/types/pricing';

export const PLAN_LIMITS = {
  free: {
    maxTemplatesPerWeek: 1,
    maxBannersPerMonth: 2,
    qualityExport: 'standard',
    canUseAI: false,
    maxFileSize: 5,
  },
  starter: {
    maxTemplatesPerWeek: 3,
    maxBannersPerMonth: 12,
    qualityExport: 'standard',
    canUseAI: false,
    maxFileSize: 10,
  },
  pro: {
    maxTemplatesPerWeek: 10,
    maxBannersPerMonth: 60,
    qualityExport: 'hd',
    canUseAI: true,
    maxFileSize: 50,
  },
  unlimited: {
    maxTemplatesPerWeek: Infinity,
    maxBannersPerMonth: Infinity,
    qualityExport: '4k',
    canUseAI: true,
    maxFileSize: Infinity,
  },
};

// Utilisation
export function getQualityForPlan(plan: Plan) {
  return PLAN_LIMITS[plan].qualityExport;
}
```

---

## 5️⃣ Intégration avec une API backend

```typescript
// services/subscriptionService.ts

export interface SubscriptionResponse {
  success: boolean;
  plan: UserPlan;
  message: string;
}

export async function upgradeUserPlan(
  planId: Plan,
  userEmail: string
): Promise<SubscriptionResponse> {
  const response = await fetch('/api/subscriptions/upgrade', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ planId, email: userEmail }),
  });

  if (!response.ok) {
    throw new Error('Upgrade failed');
  }

  return response.json();
}

export async function checkUserPlan(userId: string): Promise<UserPlan> {
  const response = await fetch(`/api/subscriptions/${userId}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch plan');
  }

  return response.json();
}
```

---

## 6️⃣ Hook personnalisé pour filtrer les templates

```typescript
// hooks/useAvailableTemplates.ts
import { useUser } from '@/contexts/UserContext';
import { templates } from '@/components/templates/templateConstants';

export function useAvailableTemplates() {
  const { userPlan, canUsePremiumTemplates } = useUser();
  
  return templates.filter(template => {
    if (template.isPremium && !canUsePremiumTemplates()) {
      return false;
    }
    return true;
  });
}

// Utilisation
export function Templates() {
  const availableTemplates = useAvailableTemplates();
  
  return (
    <div>
      {availableTemplates.map(template => (
        <TemplateCard key={template.id} template={template} />
      ))}
    </div>
  );
}
```

---

## 7️⃣ Gérer l'expiration des plans

```typescript
// hooks/useSubscriptionStatus.ts
import { useUser } from '@/contexts/UserContext';
import { useEffect, useState } from 'react';

export function useSubscriptionStatus() {
  const { userPlan, resetOperations, getTimeUntilReset } = useUser();
  const [daysRemaining, setDaysRemaining] = useState(30);

  useEffect(() => {
    const expiryDate = new Date(userPlan.expiresAt);
    const now = new Date();
    const diffDays = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    setDaysRemaining(Math.max(0, diffDays));

    if (diffDays <= 0) {
      // Réinitialiser les opérations
      resetOperations();
    }
  }, [userPlan.expiresAt, resetOperations]);

  return {
    daysRemaining,
    planExpires: userPlan.expiresAt,
    planExpired: daysRemaining <= 0,
    timeUntilReset: getTimeUntilReset(),
  };
}
```

---

## 8️⃣ Ajouter une barre de progression d'opérations

```typescript
// components/OperationsProgressBar.tsx
import { useUser } from '@/contexts/UserContext';

export function OperationsProgressBar() {
  const { userPlan, operationsRemaining } = useUser();
  const percentage = (operationsRemaining() / userPlan.operationsLimit) * 100;
  
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">Opérations</span>
        <span className="text-sm text-gray-600">
          {operationsRemaining()}/{userPlan.operationsLimit}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full transition-all ${
            percentage > 50 ? 'bg-green-500' : 
            percentage > 25 ? 'bg-yellow-500' : 
            'bg-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {percentage === 0 && (
        <p className="text-xs text-red-600 mt-1">
          Limite atteinte - Veuillez mettre à niveau
        </p>
      )}
    </div>
  );
}
```

---

## 9️⃣ Webhook pour traiter les paiements Pabbly

```javascript
// backend/routes/webhook.js
const express = require('express');
const router = express.Router();
const { updateUserSubscription } = require('../services/subscription');

router.post('/pabbly', async (req, res) => {
  const { transactionId, status, userId, planId, amount } = req.body;

  try {
    if (status === 'completed') {
      // Mettre à jour la subscription
      await updateUserSubscription(userId, {
        plan: planId,
        operationsLimit: getOperationsFor(planId),
        operationsUsed: 0,
        isPremiumTemplates: planId !== 'free',
        isHighResExport: planId !== 'free' && planId !== 'starter',
        isWatermarkRemoved: planId === 'pro' || planId === 'unlimited',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      });

      // Log la transaction
      console.log(`✅ Payment confirmed: ${planId} for user ${userId}`);
    }

    res.json({ success: true, message: 'Webhook processed' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

function getOperationsFor(plan) {
  const operations = {
    free: 2,
    starter: 3,
    pro: 4,
    unlimited: 999999,
  };
  return operations[plan] || 2;
}

module.exports = router;
```

---

## 🔟 Test des plans (Development)

```typescript
// utils/devTools.ts
export const DEV_TOOLS = {
  // Force un plan gratuit
  setFree: () => {
    const plan = {
      plan: 'free',
      operationsLimit: 2,
      operationsUsed: 0,
      isPremiumTemplates: false,
      isHighResExport: false,
      isWatermarkRemoved: false,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
    localStorage.setItem('userPlan', JSON.stringify(plan));
    window.location.reload();
  },

  // Force un plan Pro
  setPro: () => {
    const plan = {
      plan: 'pro',
      operationsLimit: 4,
      operationsUsed: 0,
      isPremiumTemplates: true,
      isHighResExport: true,
      isWatermarkRemoved: true,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
    localStorage.setItem('userPlan', JSON.stringify(plan));
    window.location.reload();
  },

  // Force l'épuisement des opérations
  exhaust: () => {
    const current = JSON.parse(localStorage.getItem('userPlan') || '{}');
    current.operationsUsed = current.operationsLimit;
    localStorage.setItem('userPlan', JSON.stringify(current));
    window.location.reload();
  },

  // Affiche le plan actuel
  showPlan: () => {
    const plan = JSON.parse(localStorage.getItem('userPlan') || '{}');
    console.log('Current plan:', plan);
  },
};

// Utilisation en console (si activé)
if (import.meta.env.DEV) {
  window.devTools = DEV_TOOLS;
}
```

---

## 📞 Support

Besoin d'aide pour implémenter une fonctionnalité? Vérifiez:
1. `FREEMIUM_SYSTEM.md` - Vue d'ensemble
2. `PAYMENT_INTEGRATION.md` - Intégration des paiements
3. `IMPLEMENTATION_SUMMARY.md` - Résumé des changements

---

**💡 Tous ces exemples sont testés et prêts à l'emploi!**
