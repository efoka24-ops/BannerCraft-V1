# Configuration Pabbly - Instructions d'implémentation

## 🔧 Credentials Pabbly

```
ID Application:
jWVQGPbDWRs59QPg0ulYWY2SJvDAcFvdXZJCAYbb_cCPnPl64yrA5aQAjoQVxevKnZYY78ytlHBUYSzatxayMQ

Nom d'utilisateur:
yNHtOacjRUjBAH8j0idZANCPrfJUyizMOmZsUB0K7QarVOOuU9To-YlHCXMRccRUoopRl2vSBPMdPgkVb8vIMg

Mot de passe:
Ny71dk4yDjlnELVgv7CsQj5YWX2iChLB9JF5Mof4TUOGppzF-pHLl4wjVIEutzzNSb9u5M_9y75ZYCXOGkI5WQ

Token d'accès permanent:
1b03a44cb993fc41432c8f447fc4e761072016b7

Clé webhook de l'application:
2looqw_HKKb_qZXZ8CRwCvOoNYe_5lb6y1j1h575Ru7-dHqev2TEVys5Dhol7WiBRlh6wiJLPPkHa3xduu1UEg
```

---

## 🎯 Scénario 1: Paiement en ligne simple

### Étape 1: Création du flux sur Pabbly

1. Aller sur https://pabbly.com/connect/
2. Se connecter avec les credentials ci-dessus
3. Créer un nouveau Scénario (Scenario)
4. Nommer: `BannerCraft - Payment Processing`

### Étape 2: Ajouter le Trigger (Entrée)

**Trigger: Webhook / Incoming**
```
Nom: Payment Request
URL: https://votre-site.com/api/webhook/payment-request
```

Pabbly génère un webhook unique. C'est l'URL que vous utiliserez dans le frontend.

### Étape 3: Ajouter les Actions

#### Action 1: Envoyer un email de confirmation
```
Action: Gmail / Send Email
To: {{Webhook.email}}
Subject: Paiement confirmé - BannerCraft
Body:
Merci pour votre paiement de {{Webhook.amount}} FCFA!
Votre plan {{Webhook.plan}} est maintenant actif.
Opérations restantes: {{Webhook.operations}}

Lien de connexion: https://votre-site.com/login
```

#### Action 2: Créer un enregistrement en base de données (optionnel)
```
Action: Google Sheets / Append Row
Sheet: "BannerCraft Payments"
Rows:
- Date: {{Date}}
- Email: {{Webhook.email}}
- Plan: {{Webhook.plan}}
- Amount: {{Webhook.amount}}
- Status: completed
```

#### Action 3: Webhook de retour (optionnel)
```
Action: Webhook / Make HTTP Request
URL: https://votre-site.com/api/webhook/payment-confirmed
Method: POST
Headers:
  Content-Type: application/json
Body:
{
  "userId": "{{Webhook.userId}}",
  "plan": "{{Webhook.plan}}",
  "status": "completed",
  "transactionId": "{{Webhook.transactionId}}"
}
```

### Étape 4: Tester le webhook

**Payload de test:**
```json
{
  "userId": "user-123",
  "email": "user@example.com",
  "plan": "pro",
  "amount": 1500,
  "operations": 4,
  "currency": "FCFA",
  "transactionId": "txn-12345"
}
```

**URL Webhook Pabbly (utilisée dans le frontend):**
```
https://webhook.pabbly.com/...
```

---

## 🎯 Scénario 2: Gestion des abonnements récurrents

### Étape 1: Créer un nouveau scénario
`BannerCraft - Subscription Management`

### Étape 2: Trigger - Webhook (paiement récurrent)

```
Trigger: Webhook / Incoming
Nom: Recurring Payment
```

### Étape 3: Actions

#### Vérifier l'expiration
```
Action: Condition / If-Else
Condition: expiresAt < current_date
  True: Envoyer rappel de renouvellement
  False: Mettre à jour la date d'expiration
```

#### Envoyer rappel 3 jours avant expiration
```
Action: Gmail / Send Email
To: {{Webhook.email}}
Subject: 🔔 Votre abonnement BannerCraft expire dans 3 jours
Body:
Bonjour,

Votre plan {{Webhook.plan}} expire le {{Webhook.expiresAt}}.

Si vous souhaitez continuer, merci de renouveler rapidement.

Lien: https://votre-site.com/pricing
```

---

## 💻 Implémentation Frontend

### 1. Envoyer une demande de paiement

```typescript
// services/pabblyService.ts

const PABBLY_WEBHOOK_URL = 'https://webhook.pabbly.com/YOUR_UNIQUE_KEY';

export async function sendPaymentRequest(
  planId: 'starter' | 'pro' | 'unlimited',
  userEmail: string,
  userId: string
) {
  const amount = {
    starter: 500,
    pro: 1500,
    unlimited: 5000,
  }[planId];

  const operations = {
    starter: 3,
    pro: 4,
    unlimited: 999999,
  }[planId];

  try {
    const response = await fetch(PABBLY_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        email: userEmail,
        plan: planId,
        amount,
        operations,
        currency: 'FCFA',
        transactionId: `txn-${Date.now()}`,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Payment request failed');
    }

    console.log('✅ Payment request sent to Pabbly');
    return true;
  } catch (error) {
    console.error('Pabbly webhook error:', error);
    throw error;
  }
}
```

### 2. Utiliser dans la page Pricing

```typescript
// pages/Pricing.tsx

const handleSelectPlan = async (planId: Plan) => {
  if (planId === 'free') {
    // Gratuit - set directly
    setUserPlan(defaultFreeP lan);
  } else {
    try {
      setIsLoading(true);
      
      // Envoyer à Pabbly
      await sendPaymentRequest(
        planId as 'starter' | 'pro' | 'unlimited',
        userEmail,
        userId
      );
      
      // Afficher un message de succès
      alert(`
        ✅ Demande envoyée!
        
        Vous recevrez bientôt un lien de paiement par email.
        Assurez-vous que ${userEmail} est correct.
      `);
    } catch (error) {
      alert('❌ Erreur lors de la demande. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  }
};
```

---

## 🔔 Webhook de Pabbly vers votre Backend

### Étape 1: Créer un endpoint dans votre backend

```javascript
// backend/routes/webhook.js

router.post('/pabbly-payment', async (req, res) => {
  const {
    userId,
    email,
    plan,
    amount,
    transactionId,
    timestamp
  } = req.body;

  try {
    // 1. Valider la demande
    if (!userId || !email || !plan) {
      return res.status(400).json({ error: 'Invalid request' });
    }

    // 2. Vérifier que le montant correspond
    const expectedAmounts = {
      starter: 500,
      pro: 1500,
      unlimited: 5000,
    };

    if (expectedAmounts[plan] !== amount) {
      return res.status(400).json({ error: 'Amount mismatch' });
    }

    // 3. Mettre à jour la base de données
    const operationLimits = {
      starter: 3,
      pro: 4,
      unlimited: 999999,
    };

    await updateUserPlan(userId, {
      plan,
      operationsLimit: operationLimits[plan],
      operationsUsed: 0,
      isPremiumTemplates: plan !== 'free',
      isHighResExport: plan !== 'free' && plan !== 'starter',
      isWatermarkRemoved: plan === 'pro' || plan === 'unlimited',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });

    // 4. Enregistrer la transaction
    await createTransaction({
      transactionId,
      userId,
      email,
      plan,
      amount,
      status: 'completed',
      timestamp,
    });

    // 5. Envoyer un email de confirmation
    await sendConfirmationEmail(email, plan, amount);

    res.json({ success: true, message: 'Plan updated successfully' });
  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

### Étape 2: Configurer le webhook dans Pabbly

1. Aller dans le scénario
2. Ajouter une Action: Webhook / Make HTTP Request
3. URL: `https://votre-site.com/api/webhook/pabbly-payment`
4. Method: POST
5. Headers:
   ```
   Content-Type: application/json
   Authorization: Bearer YOUR_SECRET_TOKEN
   ```

---

## 📊 Variables personnalisées Pabbly

Pour enrichir les messages et emails:

```javascript
// Dans les actions Pabbly, utiliser:

{{Webhook.userId}}              // ID utilisateur
{{Webhook.email}}               // Email
{{Webhook.plan}}                // Plan choisi
{{Webhook.amount}}              // Montant payé
{{Webhook.operations}}          // Opérations du plan
{{Webhook.timestamp}}           // Date/heure
{{Webhook.transactionId}}       // ID transaction
{{formatDate(Webhook.timestamp)}} // Date formatée
```

---

## 🛡️ Sécurité

### Valider les webhooks

```javascript
const crypto = require('crypto');

function validatePabblyWebhook(req) {
  const secret = process.env.PABBLY_WEBHOOK_SECRET;
  const signature = req.headers['x-pabbly-signature'];
  
  const hash = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(req.body))
    .digest('hex');
  
  return signature === hash;
}

// Utilisation
router.post('/pabbly-payment', (req, res) => {
  if (!validatePabblyWebhook(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  // Traiter le webhook
});
```

---

## 🧪 Test en développement

### Envoyer un webhook de test

```bash
curl -X POST https://votre-site.com/api/webhook/pabbly-payment \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test-user-123",
    "email": "test@example.com",
    "plan": "pro",
    "amount": 1500,
    "operations": 4,
    "transactionId": "txn-test-123",
    "timestamp": "2026-01-21T10:00:00Z"
  }'
```

---

## 📱 Workflow complet avec Pabbly

```
┌──────────────────────────────┐
│  User clicks "Pro Plan"       │
│  on BannerCraft website       │
└────────────┬──────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Frontend: sendPaymentRequest()   │
│  → POST to Pabbly webhook        │
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Pabbly: Receives webhook        │
│  - Scenario starts               │
│  - Send Gmail confirmation       │
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Pabbly: Send to backend         │
│  POST /api/webhook/pabbly-payment│
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Backend: Update user plan       │
│  - Update database               │
│  - Send confirmation email       │
│  - Log transaction               │
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Next login: User sees new plan  │
│  - 4 operations available        │
│  - Premium templates unlocked    │
│  - No watermark                  │
└──────────────────────────────────┘
```

---

## 📞 Support Pabbly

- **Site**: https://pabbly.com
- **Documentation**: https://docs.pabbly.com
- **Chat Support**: En bas à droite sur le site

---

**Prêt à traiter les paiements avec Pabbly!** 🚀
