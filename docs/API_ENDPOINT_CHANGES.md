# API Endpoint Changes: Pabbly → CamPay

## Overview

Complete replacement of payment endpoints from Pabbly to CamPay. Below is a detailed comparison.

---

## Endpoint 1: Initiate Payment

### ❌ OLD - Pabbly
```
POST /api/payment/initiate

Request Body:
{
  "planId": "starter",
  "email": "user@example.com",
  "userId": "user-123",
  "amount": 500,
  "currency": "FCFA"
}

Response (Success):
{
  "success": true,
  "message": "Demande de paiement initiée",
  "transactionId": "txn-1234567890-abc123",
  "paymentUrl": "https://pabbly.com/pay?..."
}

Response (Error):
{
  "success": false,
  "message": "Error message"
}
```

### ✅ NEW - CamPay
```
POST /api/payment/initiate

Request Body:
{
  "planId": "starter",
  "email": "user@example.com",
  "phone": "237612345678",        ← NEW: Phone required!
  "userId": "user-123",
  "amount": 500                    ← No currency (always XAF)
}

Response (Success):
{
  "success": true,
  "message": "Demande de paiement initiée. Veuillez autoriser le paiement sur votre téléphone.",
  "transactionId": "txn-1234567890-abc123",
  "reference": "1234567890"        ← CamPay reference instead of paymentUrl
}

Response (Error):
{
  "success": false,
  "message": "Invalid phone number. Must start with 237 and have 8-9 digits after."
}
```

### Key Changes
| Aspect | Pabbly | CamPay |
|--------|--------|--------|
| Phone | Optional | **Required** |
| Format | Any format | **237xxxxxxxxx** |
| Currency | FCFA in request | XAF (implicit) |
| Response | paymentUrl | **reference** |
| User Action | Fill card details | **Authorize with PIN on phone** |

---

## Endpoint 2: Payment Confirmation

### ❌ OLD - Pabbly Webhook
```
POST /api/webhook/pabbly

Request Body:
{
  "transactionId": "txn-123",
  "status": "success",
  "userId": "user-123",
  "email": "user@example.com",
  "planId": "starter",
  "amount": 500,
  "currency": "FCFA"
}

Headers:
X-Pabbly-Signature: signature-hash

Response:
{
  "success": true,
  "message": "Paiement traité avec succès",
  "subscription": { ... }
}
```

### ✅ NEW - CamPay Callback
```
GET /api/payment/callback

Query Parameters:
status=SUCCESSFUL                    ← SUCCESSFUL, FAILED, or PENDING
reference=1234567890                 ← CamPay transaction reference
amount=500                           ← Payment amount
currency=XAF                         ← Currency (always XAF)
operator=MTN                         ← MTN or ORANGE
code=ABC1234567890                   ← CamPay reference code
operator_reference=1234567890        ← Mobile operator reference
signature=jwt.token.here             ← JWT token for verification
endpoint=collect                     ← collect or withdraw
external_reference=txn-123           ← Your transaction ID
external_user=user-123               ← Your user ID
extra_email=user@example.com         ← User's email
phone_number=237612345678            ← User's phone

Headers:
(None required for signature, JWT is in query parameter)

Response:
- Status 200: Redirects to http://localhost:3001/pricing?payment=success&transactionId=txn-123
- Status 400: { "success": false, "message": "Error message" }
```

### Key Changes
| Aspect | Pabbly | CamPay |
|--------|--------|--------|
| Method | POST | **GET** |
| Endpoint | /api/webhook/pabbly | **/api/payment/callback** |
| Signature | Header (X-Pabbly-Signature) | **Query param (signature=jwt)** |
| Status | "success", "failed", "pending" | **"SUCCESSFUL", "FAILED", "PENDING"** |
| Operator | N/A | **"MTN" or "ORANGE"** |
| Response | JSON | **Redirect** |
| Phone in callback | No | **Yes** |

---

## Endpoint 3: Check Transaction Status

### Both Versions (No Change)
```
GET /api/payment/status/:transactionId

Response:
{
  "success": true,
  "transaction": {
    "transactionId": "txn-123",
    "status": "pending|completed|failed",
    "amount": 500,
    "planId": "starter",
    "email": "user@example.com",
    "createdAt": "2026-01-21T22:00:00Z",
    ...
  }
}
```

---

## Endpoint 4: Get User Subscription

### Both Versions (No Change)
```
GET /api/payment/subscription/:userId

Response:
{
  "success": true,
  "subscription": {
    "userId": "user-123",
    "plan": "starter",
    "operationsLimit": 3,
    "operationsUsed": 0,
    "expiresAt": "2026-02-20T22:00:00Z",
    ...
  }
}
```

---

## Frontend Changes

### ❌ OLD - initiatePayment() Pabbly
```typescript
export const initiatePayment = async (
  planId: Plan,
  email: string,
  userId?: string
): Promise<PaymentResponse> => {
  // ... validation
  
  const response = await fetch(`${API_BASE_URL}/payment/initiate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      planId,
      email,
      userId,
      amount: getPriceForPlan(planId),
      currency: 'FCFA'
    })
  });
  // ...
}
```

### ✅ NEW - initiatePayment() CamPay
```typescript
export const initiatePayment = async (
  planId: Plan,
  email: string,
  phone: string,              // ← NEW parameter
  userId?: string
): Promise<PaymentResponse> => {
  // Validate phone format
  if (!phone.match(/^237\d{8,9}$/)) {
    throw new Error('Invalid phone format');
  }
  
  const response = await fetch(`${API_BASE_URL}/payment/initiate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      planId,
      email,
      phone,                   // ← NEW field
      userId,
      amount: getPriceForPlan(planId)
      // currency removed
    })
  });
  // ...
}
```

---

## Database/Transaction Schema

### OLD Transaction (Pabbly)
```javascript
{
  transactionId: "txn-123",
  userId: "user-123",
  email: "user@example.com",
  planId: "starter",
  amount: 500,
  currency: "FCFA",
  status: "pending",
  createdAt: "2026-01-21T22:00:00Z",
  expiresAt: "2026-01-21T22:15:00Z"
}
```

### NEW Transaction (CamPay)
```javascript
{
  transactionId: "txn-123",
  campayReference: null,           // ← NEW: CamPay reference
  userId: "user-123",
  email: "user@example.com",
  phone: "237612345678",           // ← NEW: Required
  planId: "starter",
  amount: 500,
  currency: "XAF",                 // Changed from FCFA
  status: "pending",
  createdAt: "2026-01-21T22:00:00Z",
  expiresAt: "2026-01-21T22:15:00Z",
  operator: null,                  // ← NEW: MTN or ORANGE (on success)
  operatorReference: null,         // ← NEW: Operator reference (on success)
  completedAt: null                // ← Existing but used
}
```

---

## Error Handling

### Validation Errors

#### Phone Format
```
❌ Input: "612345678"
❌ Input: "237123"
❌ Input: "237612345678901"
✅ Input: "237612345678"

Error: "Numéro de téléphone invalide. Format: 237xxxxxxxxx"
```

#### Amount Mismatch
```json
{
  "success": false,
  "message": "Montant incorrect pour le plan starter. Attendu: 500 XAF"
}
```

#### CamPay Specific Errors
```
ER101: Invalid phone number
ER102: Unsupported Carrier (not MTN or Orange)
ER201: Invalid amount (has decimals)
ER301: Insufficient balance (CamPay account)
```

---

## Testing Comparison

### OLD - Pabbly Testing
```
1. Fill credit card form
2. Enter card details
3. See transaction ID
4. Redirected to Pabbly payment page
5. Complete card payment
6. Return to app
```

### NEW - CamPay Testing
```
1. Enter email
2. Enter phone (237xxxxxxxxx)
3. See "Check your phone for payment notification"
4. (In demo mode: check console for CamPay response)
5. (In production: receive push notification on phone)
6. Authorize with PIN
7. Automatically redirected to success page
```

---

## Migration Checklist

- [x] Replace all Pabbly imports with CamPay
- [x] Update POST /api/payment/initiate endpoint
- [x] Replace POST /api/webhook/pabbly with GET /api/payment/callback
- [x] Add phone number field to PaymentForm
- [x] Add phone validation (237xxxxxxxxx format)
- [x] Update environment variables
- [x] Add jsonwebtoken dependency
- [x] Update transaction schema
- [x] Update frontend API calls
- [x] Update error messages
- [x] Update documentation
- [ ] Test with real CamPay account
- [ ] Deploy to production
- [ ] Monitor webhook deliveries

---

## Backwards Compatibility

⚠️ **NOT BACKWARDS COMPATIBLE**

- Old Pabbly transactions will not work with new system
- Database migration required if upgrading from Pabbly
- User data (email) carries over but phone numbers need to be collected
- Old payment records should be archived separately

---

## Performance Considerations

### Pabbly
- Redirect to external payment processor
- User leaves your app
- Session may be lost

### CamPay
- Push notification on phone
- User stays in app during authorization
- Better UX for mobile-first apps
- Faster transaction confirmation (no redirect)

---

Last Updated: 2026-01-21  
Migration: Complete ✅
