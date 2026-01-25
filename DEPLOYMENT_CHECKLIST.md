# 📋 Checklist de production

## 🚀 Avant le lancement

### 1. Tester en local
- [ ] Tester avec plan Gratuit (2 ops)
- [ ] Tester avec plan Pro (4 ops)
- [ ] Vérifier que compteur s'affiche correctement
- [ ] Vérifier que export se bloque à 0 ops
- [ ] Tester messages d'erreur
- [ ] Tester réinitialisation (30 jours)

**Commande:**
```bash
npm run dev
# Aller sur http://localhost:3001/editor
```

### 2. Configurer Pabbly
- [ ] Créer compte Pabbly.com
- [ ] Utiliser credentials fournis
- [ ] Créer webhook pour paiements
- [ ] Créer webhook de confirmation
- [ ] Tester avec payload de test

**Credentials à utiliser:**
```
ID: jWVQGPbDWRs59QPg0ulYWY2SJvDAcFvdXZJCAYbb_cCPnPl64yrA5aQAjoQVxevKnZYY78ytlHBUYSzatxayMQ
Token: 1b03a44cb993fc41432c8f447fc4e761072016b7
Webhook Key: 2looqw_HKKb_qZXZ8CRwCvOoNYe_5lb6y1j1h575Ru7-dHqev2TEVys5Dhol7WiBRlh6wiJLPPkHa3xduu1UEg
```

### 3. Créer backend minimal
- [ ] Créer projet Node/Express ou Next.js
- [ ] API `/api/webhook/payment` pour recevoir paiements
- [ ] Sauvegarder les plans en base de données
- [ ] Envoyer emails de confirmation

**Starter code:**
```javascript
// backend/routes/webhook.js
const express = require('express');
const router = express.Router();

router.post('/pabbly-payment', async (req, res) => {
  const { userId, email, plan, amount } = req.body;
  
  // 1. Valider le paiement
  // 2. Mettre à jour la base de données
  // 3. Envoyer email de confirmation
  
  res.json({ success: true });
});

module.exports = router;
```

### 4. Base de données
- [ ] Créer table `users` avec colonne `plan`
- [ ] Créer table `transactions` pour l'historique
- [ ] Créer table `subscriptions` pour les abonnements
- [ ] Ajouter index sur email/userId

**SQL exemple:**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  plan VARCHAR DEFAULT 'free',
  operationsLimit INT DEFAULT 2,
  operationsUsed INT DEFAULT 0,
  expiresAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT NOW()
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  userId UUID REFERENCES users(id),
  plan VARCHAR NOT NULL,
  amount INT NOT NULL,
  status VARCHAR DEFAULT 'pending',
  createdAt TIMESTAMP DEFAULT NOW()
);
```

### 5. Authentification
- [ ] Implémenter authentification (Firebase/Supabase/JWT)
- [ ] Créer endpoint `/api/auth/login`
- [ ] Créer endpoint `/api/auth/register`
- [ ] Créer endpoint `/api/auth/me` pour profil
- [ ] Ajouter JWT verification sur webhooks

### 6. Email
- [ ] Configurer service email (SendGrid/Mailgun)
- [ ] Créer template de confirmation de paiement
- [ ] Créer template de rappel d'abonnement
- [ ] Tester l'envoi d'emails

### 7. Sécurité
- [ ] HTTPS obligatoire
- [ ] Valider tous les webhooks
- [ ] Rate limiting sur endpoints
- [ ] Nettoyer les secrets (env variables)
- [ ] Tester les injections SQL

### 8. Déploiement
- [ ] Choisir hébergeur (Vercel, Heroku, AWS, etc.)
- [ ] Configurer variables d'environnement
- [ ] Configurer domaine SSL
- [ ] Mettre en place logs/monitoring
- [ ] Faire un test de paiement réel
- [ ] Vérifier que webhooks arrivent

---

## 📦 Variables d'environnement

```bash
# Frontend (.env)
VITE_API_URL=https://api.yourdomain.com
VITE_PABBLY_WEBHOOK=https://webhook.pabbly.com/...

# Backend (.env)
NODE_ENV=production
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
PABBLY_SECRET=2looqw_HKKb_qZXZ8CRwCvOoNYe_5lb6y1j1h575Ru7-dHqev2TEVys5Dhol7WiBRlh6wiJLPPkHa3xduu1UEg
SENDGRID_API_KEY=...
```

---

## 📱 Test de paiement réel

### 1. Créer un compte test
- [ ] Email test: `test@example.com`
- [ ] Plan: `pro`
- [ ] Montant: 1500 FCFA

### 2. Simule un paiement
```bash
curl -X POST https://votre-api.com/webhook/pabbly-payment \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "email": "test@example.com",
    "plan": "pro",
    "amount": 1500,
    "transactionId": "txn-test-123"
  }'
```

### 3. Vérifier la base de données
```sql
SELECT * FROM users WHERE email = 'test@example.com';
-- Doit montrer: plan = 'pro'
```

### 4. Vérifier l'email
- [ ] Utilisateur reçoit email de confirmation
- [ ] Email contient détails du plan
- [ ] Email contient lien de connexion

---

## 🎯 Checklist finale avant lancement

### Code
- [ ] Pas d'erreurs TypeScript
- [ ] Pas de console.error() en production
- [ ] Pas de hardcoded credentials
- [ ] Tous les imports correcte
- [ ] Tests de régression passés

### Features
- [ ] Compteur d'opérations affiche correctement
- [ ] Export se bloque à 0 opérations
- [ ] Messages d'erreur s'affichent
- [ ] Page pricing fonctionne
- [ ] Paiements reçus et traités

### Performance
- [ ] Page se charge en < 3s
- [ ] Pas de lag sur interactions
- [ ] Optimize images
- [ ] Minimize bundle size

### SEO
- [ ] Meta tags corrects
- [ ] Open Graph tags
- [ ] Sitemap.xml
- [ ] robots.txt

### Sécurité
- [ ] HTTPS partout
- [ ] Secrets en env variables
- [ ] CORS configuré correctement
- [ ] Input validation
- [ ] Rate limiting actif

### Support
- [ ] Lien contact visible
- [ ] Email support configuré
- [ ] FAQ sur site
- [ ] Monitoring actif

---

## 🚨 En cas de problème

### Payment webhook non reçu
1. Vérifier URL webhook dans Pabbly
2. Vérifier logs du backend
3. Tester manuellement avec curl
4. Vérifier firewall/pare-feu
5. Ajouter logs détaillés

### Operations ne se réinitialise pas
1. Vérifier date `expiresAt` dans localStorage
2. Vérifier clock du serveur
3. Ajouter console.log() dans UserContext
4. Tester manuellement la date

### Users ne peuvent pas accéder au plan
1. Vérifier localStorage
2. Vérifier database
3. Vérifier token JWT si applicable
4. Regarder les logs du webhook

---

## 📞 Support Pabbly

- **Site**: https://pabbly.com
- **Docs**: https://docs.pabbly.com
- **Chat**: Bouton en bas à droite

---

## 🎉 Après le lancement

### Week 1
- [ ] Monitorer les erreurs
- [ ] Vérifier les paiements
- [ ] Répondre aux support tickets
- [ ] Fixer les bugs critiques

### Week 2+
- [ ] Analyser les utilisateurs gratuits vs payants
- [ ] Optimiser le conversion rate
- [ ] Ajouter analytics
- [ ] Faire du marketing

---

**Estimé: 3-7 jours pour avoir un système complet de paiement fonctionnel en production! 🚀**
