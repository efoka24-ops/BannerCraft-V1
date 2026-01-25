# 🔐 Pabbly Payment Integration - Complete Setup Guide

## Overview

BannerCraft now has a complete Pabbly payment integration system with:
- ✅ Frontend payment service (`paymentService.ts`)
- ✅ Backend Express server (`server.js`)
- ✅ Payment API routes (`payment.js`)
- ✅ React components (PaymentForm, PaymentStatus)
- ✅ Environment configuration
- ✅ Webhook handling

---

## 📁 File Structure

```
BannerCraft/
├── backend/
│   ├── server.js                 # Express server
│   ├── package.json              # Backend dependencies
│   ├── .env.local               # Environment variables
│   └── routes/
│       └── payment.js            # Payment API endpoints
├── services/
│   └── paymentService.ts        # Frontend payment service
├── components/
│   └── payment/
│       ├── PaymentForm.tsx       # Payment form component
│       ├── PaymentStatus.tsx     # Status display component
│       └── index.ts              # Exports
├── types/
│   └── pricing.ts               # Pricing plan types
├── contexts/
│   └── UserContext.tsx          # User subscription context
└── pages/
    └── Pricing.tsx              # Pricing page
```

---

## 🚀 Getting Started

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

Required packages:
- `express` - Web framework
- `cors` - Cross-origin requests
- `dotenv` - Environment variables
- `axios` - HTTP client
- `nodemon` - Development auto-reload

### 2. Start the Backend Server

```bash
npm run dev
# or
npm start
```

You should see:
```
╔══════════════════════════════════════╗
║   BannerCraft Backend Server         ║
╠══════════════════════════════════════╣
║   Status: 🟢 RUNNING                 ║
║   Port: 3000                         ║
║   Frontend: http://localhost:3001    ║
║   Environment: development           ║
╚══════════════════════════════════════╝
```

### 3. Verify API Endpoints

Test the health check:
```bash
curl http://localhost:3000/health
```

Response:
```json
{"status":"OK","timestamp":"2024-01-15T10:30:00.000Z"}
```

---

## 💳 API Endpoints

### 1. Initiate Payment
```
POST /api/payment/initiate
Content-Type: application/json

{
  "planId": "starter",
  "email": "user@example.com",
  "userId": "user123",
  "amount": 500,
  "currency": "FCFA"
}

Response:
{
  "success": true,
  "transactionId": "txn_abc123",
  "paymentUrl": "https://pabbly.com/pay/...",
  "message": "Payment initiated successfully"
}
```

### 2. Webhook - Payment Confirmation
```
POST /api/webhook/pabbly
Content-Type: application/json
X-Pabbly-Token: <webhook-key>

{
  "event": "payment.success",
  "data": {
    "transactionId": "txn_abc123",
    "amount": 500,
    "currency": "FCFA",
    "planId": "starter"
  }
}

Response:
{
  "success": true,
  "message": "Webhook processed successfully"
}
```

### 3. Check Payment Status
```
GET /api/payment/status/txn_abc123

Response:
{
  "success": true,
  "status": "completed",
  "data": {
    "transactionId": "txn_abc123",
    "status": "completed",
    "amount": 500,
    "currency": "FCFA",
    "planId": "starter",
    "email": "user@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "completedAt": "2024-01-15T10:32:00.000Z"
  }
}
```

### 4. Get User Subscription
```
GET /api/payment/subscription/user123

Response:
{
  "success": true,
  "subscription": {
    "userId": "user123",
    "plan": "starter",
    "status": "active",
    "operationsLimit": 3,
    "operationsUsed": 1,
    "renewalDate": "2024-02-15",
    "lastPaymentAt": "2024-01-15T10:32:00.000Z"
  }
}
```

---

## 🔧 Configuration

### Environment Variables (.env.local)

All credentials are already configured in `backend/.env.local`:

```env
# Backend Server
PORT=3000
NODE_ENV=development

# Frontend URLs
FRONTEND_URL=http://localhost:3001
VITE_API_URL=http://localhost:3000

# Pabbly Payment Integration
PABBLY_APP_ID=jWVQGPbDWRs59QPg0ulYWY2SJvDAcFvdXZJCAYbb_cCPnPl64yrA5aQAjoQVxevKnZYY78ytlHBUYSzatxayMQ
PABBLY_USERNAME=yNHtOacjRUjBAH8j0idZANCPrfJUyizMOmZsUB0K7QarVOOuU9To-YlHCXMRccRUoopRl2vSBPMdPgkVb8vIMg
PABBLY_PASSWORD=Ny71dk4yDjlnELVgv7CsQj5YWX2iChLB9JF5Mof4TUOGppzF-pHLl4wjVIEutzzNSb9u5M_9y75ZYCXOGkI5WQ
PABBLY_TOKEN=1b03a44cb993fc41432c8f447fc4e761072016b7
PABBLY_WEBHOOK_KEY=2looqw_HKKb_qZXZ8CRwCvOoNYe_5lb6y1j1h575Ru7-dHqev2TEVys5Dhol7WiBRlh6wiJLPPkHa3xduu1UEg
PABBLY_WEBHOOK_URL=http://localhost:3000/api/webhook/pabbly
```

---

## 🎨 Frontend Integration

### PaymentForm Component

```typescript
import { PaymentForm } from '@/components/payment';

function MyComponent() {
  return (
    <PaymentForm
      planId="starter"
      onSuccess={(transactionId) => {
        console.log('Payment successful:', transactionId);
        // Update user context, redirect, etc.
      }}
      onError={(error) => {
        console.error('Payment failed:', error);
      }}
      onClose={() => {
        // Close modal/dialog
      }}
    />
  );
}
```

### PaymentStatus Component

```typescript
import { PaymentStatus } from '@/components/payment';

function StatusChecker() {
  return (
    <PaymentStatus
      transactionId="txn_abc123"
      onStatusChange={(status) => {
        console.log('Payment status:', status);
      }}
      autoRefresh={true}
      refreshInterval={5000}
    />
  );
}
```

### Pricing Page Integration

Update `pages/Pricing.tsx`:

```typescript
import { PaymentForm } from '@/components/payment';
import { useState } from 'react';

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <>
      {/* Plans display */}
      {selectedPlan && (
        <PaymentForm
          planId={selectedPlan}
          onSuccess={(txnId) => {
            setSelectedPlan(null);
            // Update user plan
          }}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </>
  );
}
```

---

## 💰 Pricing Plans

All prices in **FCFA**:

| Plan | Price | Operations/Month | Status |
|------|-------|-----------------|--------|
| **Free** | 0 FCFA | 2 | Active |
| **Starter** | 500 FCFA | 3 | Active |
| **Pro** | 1,500 FCFA | 4 | Active |
| **Unlimited** | 5,000 FCFA | 999,999 | Active |

---

## 🔄 Payment Flow

```
1. User clicks "Upgrade" button on Pricing page
   ↓
2. PaymentForm is displayed
   ↓
3. User enters email and clicks "Proceed to payment"
   ↓
4. Frontend calls initiatePayment() → /api/payment/initiate
   ↓
5. Backend validates amount and creates transaction
   ↓
6. Backend sends to Pabbly webhook
   ↓
7. User is redirected to Pabbly payment page
   ↓
8. User completes payment on Pabbly
   ↓
9. Pabbly sends webhook to /api/webhook/pabbly
   ↓
10. Backend validates signature and updates user subscription
   ↓
11. Backend sends confirmation email
   ↓
12. Frontend receives notification and updates UserContext
   ↓
13. User gets access to new plan's operations limit
```

---

## 🧪 Testing

### Test Payment Initiation

```bash
curl -X POST http://localhost:3000/api/payment/initiate \
  -H "Content-Type: application/json" \
  -d '{
    "planId": "starter",
    "email": "test@example.com",
    "userId": "user123",
    "amount": 500,
    "currency": "FCFA"
  }'
```

### Test Webhook

```bash
curl -X POST http://localhost:3000/api/webhook/pabbly \
  -H "Content-Type: application/json" \
  -H "X-Pabbly-Token: 1b03a44cb993fc41432c8f447fc4e761072016b7" \
  -d '{
    "event": "payment.success",
    "data": {
      "transactionId": "txn_test_123",
      "amount": 500,
      "currency": "FCFA",
      "planId": "starter"
    }
  }'
```

### Test Health Endpoint

```bash
curl http://localhost:3000/health
```

---

## 🛠️ Troubleshooting

### Backend won't start
```bash
# Check if port 3000 is already in use
netstat -ano | findstr :3000

# If in use, change PORT in .env.local
PORT=3001
```

### Payment API returns 404
```bash
# Ensure backend is running
npm run dev

# Verify route exists
curl http://localhost:3000/health  # Should return OK
```

### CORS errors
```bash
# Check FRONTEND_URL in .env.local matches your frontend
FRONTEND_URL=http://localhost:3001
VITE_API_URL=http://localhost:3000
```

### Missing environment variables
```bash
# Verify .env.local has all required variables
# Run:
node -e "require('dotenv').config({path:'.env.local'}); console.log(process.env)"
```

---

## 📚 Additional Resources

- [Pabbly Documentation](https://pabbly.com/docs)
- [Express.js Guide](https://expressjs.com)
- [React Hooks Documentation](https://react.dev/reference/react)
- [TypeScript Documentation](https://www.typescriptlang.org)

---

## 🔒 Security Notes

### Production Checklist

- [ ] Move credentials to environment variables (not in code)
- [ ] Use HTTPS for all API calls
- [ ] Validate Pabbly signatures on webhook
- [ ] Implement rate limiting
- [ ] Add CSRF protection
- [ ] Use secure session management
- [ ] Enable CORS only for trusted domains
- [ ] Log all payment transactions
- [ ] Implement proper error handling
- [ ] Use database instead of in-memory storage

### Credentials Management

All credentials in this setup are for **development only**. For production:

1. Move to environment variables
2. Use secrets manager (AWS Secrets Manager, Azure Key Vault)
3. Rotate credentials regularly
4. Never commit credentials to git

---

## 📞 Support

For issues or questions:
1. Check server logs: `npm run dev`
2. Test endpoints with curl
3. Check browser console for errors
4. Verify environment variables are set
5. Contact Pabbly support if webhook not working

---

**Setup Date**: 2024-01-15  
**Status**: ✅ Ready for Testing  
**Next Steps**: Run `npm run dev` and test payment flow
