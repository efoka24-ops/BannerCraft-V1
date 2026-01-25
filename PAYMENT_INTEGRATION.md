# Guide d'intégration des paiements

## 📋 Résumé

Ce guide explique comment intégrer les paiements réels avec le système freemium de BannerCraft.

## Option 1: Pabbly Connect (Recommandé pour commencer)

### Étape 1: Configurer le webhook dans l'app

Créer un fichier `services/paymentService.ts`:

```typescript
export const initiatePayment = async (planId: 'starter' | 'pro' | 'unlimited', userEmail: string) => {
  try {
    const response = await fetch('/api/payment/initiate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        planId,
        email: userEmail,
        amount: getPriceForPlan(planId),
      }),
    });
    
    if (!response.ok) throw new Error('Payment initiation failed');
    
    const data = await response.json();
    // Rediriger vers le lien de paiement ou formulaire
    window.location.href = data.paymentUrl;
  } catch (error) {
    console.error('Payment error:', error);
    throw error;
  }
};

const getPriceForPlan = (plan: string) => {
  const prices: Record<string, number> = {
    starter: 500,
    pro: 1500,
    unlimited: 5000,
  };
  return prices[plan] || 0;
};
```

### Étape 2: Backend (Node.js + Express exemple)

```javascript
// routes/payment.js
const express = require('express');
const router = express.Router();

// Initier le paiement
router.post('/initiate', async (req, res) => {
  const { planId, email, amount } = req.body;
  
  // 1. Créer une transaction en base de données
  const transaction = await createTransaction({
    planId,
    email,
    amount,
    status: 'pending',
  });
  
  // 2. Générer un lien de paiement (via Pabbly, Stripe, etc.)
  const paymentUrl = generatePaymentLink(transaction.id, amount, email);
  
  res.json({ paymentUrl });
});

// Webhook - Pabbly envoie la confirmation ici
router.post('/webhook/pabbly', async (req, res) => {
  const { transactionId, status, planId, email } = req.body;
  
  if (status === 'completed') {
    // 1. Mettre à jour la transaction
    await updateTransaction(transactionId, { status: 'completed' });
    
    // 2. Mettre à jour le plan de l'utilisateur
    const user = await getUserByEmail(email);
    await updateUserPlan(user.id, {
      plan: planId,
      operationsLimit: getOperationsForPlan(planId),
      operationsUsed: 0,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });
    
    // 3. Envoyer email de confirmation
    await sendEmail({
      to: email,
      subject: 'Paiement confirmé - BannerCraft',
      template: 'payment-confirmation',
      data: { planId },
    });
  }
  
  res.json({ success: true });
});

module.exports = router;
```

### Étape 3: Mettre à jour la page Pricing

```typescript
const handleSelectPlan = async (planId: Plan) => {
  if (planId === 'free') {
    // Libre - set directly
    const defaultPlan = { /* ... */ };
    setUserPlan(defaultPlan);
  } else {
    // Payant - initiate payment
    try {
      setIsLoading(true);
      await initiatePayment(planId, userEmail);
    } catch (error) {
      alert('Erreur lors de l\'initiation du paiement. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  }
};
```

---

## Option 2: Stripe (Plus robuste)

### Installation

```bash
npm install @stripe/react-stripe-js stripe
```

### Configuration

```typescript
// lib/stripe.ts
import { loadStripe } from '@stripe/js';

export const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);
```

### Créer un composant de paiement

```typescript
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const PaymentForm = ({ planId, amount }: Props) => {
  const stripe = useStripe();
  const elements = useElements();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const { token } = await stripe.createToken(elements.getElement(CardElement));
    
    const response = await fetch('/api/payment/stripe', {
      method: 'POST',
      body: JSON.stringify({
        token: token.id,
        planId,
        amount,
      }),
    });
    
    // Traiter la réponse...
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button>Payer</button>
    </form>
  );
};
```

---

## Option 3: Mobile Money (Orange Money, Wave, etc.)

### Utiliser une API tiers

```typescript
export const initiateOMPayment = async (planId: string, amount: number, phone: string) => {
  const response = await fetch('https://api.orangemoney.sn/payment', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${ORANGE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount,
      phone,
      transactionId: generateId(),
      reference: planId,
      description: `Abonnement BannerCraft - ${planId}`,
    }),
  });
  
  const data = await response.json();
  return data.transactionId;
};
```

---

## 🔄 Flux complet (Pabbly)

```
┌─────────────────┐
│  User clicks    │
│  "Pro Plan"     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│ Frontend calls /initiate    │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│ Backend creates transaction      │
│ in database (status: pending)    │
└────────┬────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ Generate payment link (Pabbly)     │
│ Redirect user to payment form      │
└────────┬─────────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ User pays (Orange Money/Card)    │
└────────┬─────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│ Pabbly confirms payment            │
│ Sends webhook to /webhook/pabbly   │
└────────┬─────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────┐
│ Backend:                             │
│ 1. Update transaction (completed)    │
│ 2. Update user.plan in DB            │
│ 3. Send confirmation email           │
└────────┬───────────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│ Next login:                      │
│ User sees new plan in Editor     │
└──────────────────────────────────┘
```

---

## 🛡️ Sécurité

1. **Valider les signatures de webhook**: Vérifier que le webhook vient vraiment de Pabbly/Stripe
2. **Doubler la vérification**: Vérifier le paiement en base avant d'accorder l'accès
3. **Limiter les appels API**: Rate limit sur les endpoints de paiement
4. **HTTPS obligatoire**: Tous les transferts de données sensibles
5. **Variables d'environnement**: Ne jamais commiter les clés API

---

## 📊 Base de données (exemple)

```sql
-- Transactions
CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  plan_id VARCHAR(50) NOT NULL,
  amount INT NOT NULL,
  currency VARCHAR(10) DEFAULT 'FCFA',
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  pabbly_transaction_id VARCHAR(255),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- User subscriptions
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  plan_id VARCHAR(50) NOT NULL,
  started_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  auto_renew BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

**Prêt à implémenter les paiements réels? Choisis l'option qui te convient le mieux!**
