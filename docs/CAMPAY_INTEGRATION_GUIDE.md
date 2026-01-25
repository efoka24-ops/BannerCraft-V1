# CamPay Integration Guide - BannerCraft

## Overview

BannerCraft now uses **CamPay** for mobile money payments in Cameroon. CamPay supports **MTN** and **Orange** mobile money, with transactions processed in **XAF** (Central African CFA franc).

### Why CamPay?
- 🇨🇲 Native support for Cameroon mobile money (MTN & Orange)
- 💰 Transactions in XAF currency
- 📱 Simple phone-based payment flow
- 🔐 Secure JWT-signed webhooks
- 🚀 Easy integration and testing

---

## Key Differences from Pabbly

| Feature | Pabbly | CamPay |
|---------|--------|--------|
| **Currency** | FCFA | XAF |
| **Payment Method** | Credit/Debit Card | Mobile Money (MTN/Orange) |
| **User Input** | Email only | Email + Phone |
| **Phone Format** | Not required | 237xxxxxxxxx (Cameroon) |
| **Transaction Flow** | Card payment | Mobile money PIN authorization |
| **Webhook** | POST to /api/webhook/pabbly | GET/POST to /api/payment/callback |
| **Signature** | X-Pabbly-Signature header | JWT in signature parameter |

---

## Payment Flow

```
1. User selects paid plan on Pricing page
   ↓
2. Payment Dialog opens with PaymentForm
   ↓
3. User enters email + phone number (237xxxxxxxxx)
   ↓
4. Frontend calls POST /api/payment/initiate
   ↓
5. Backend:
   - Gets CamPay access token
   - Creates transaction record
   - Calls CamPay /collect/ endpoint
   ↓
6. CamPay sends push notification to user's phone
   ↓
7. User authorizes payment with PIN
   ↓
8. CamPay sends callback to GET /api/payment/callback
   ↓
9. Backend updates subscription + redirects user
   ↓
10. User sees success message on Pricing page
```

---

## Setup Instructions

### 1. Environment Variables

Update `.env.local` in the backend folder:

```bash
# CamPay API Configuration
CAMPAY_API_BASE=https://demo.campay.net/api        # Demo or Production
CAMPAY_USERNAME=your-api-username                  # From CamPay dashboard
CAMPAY_PASSWORD=your-api-password                  # From CamPay dashboard
CAMPAY_WEBHOOK_KEY=your-webhook-key                # For JWT verification
CAMPAY_CALLBACK_URL=http://localhost:3000/api/payment/callback
```

### 2. Demo Credentials

For development/testing, use these demo credentials:
```
Username: b-8OfojjDf35sqwli92G2t_EU4s7Oxxbp0wEWvX_ITTUUsIkSLiQWo7c_jG0ok8E59EM8A5OXVQ-Y1FeTtTRnw
Password: hFOs7Ibg0yyN0fsDq8CFvI2QRZHmGgUMObyetKli0N07uZ8eq9d3Gr2GfjsQjvP9m5YtmQk7asBefJdNgwBzTg
API URL: https://demo.campay.net/api
```

### 3. Production Setup

1. Register at https://www.campay.net
2. Create an application
3. Get your credentials from APP KEYS section
4. Update `.env.local` with production credentials
5. Change `CAMPAY_API_BASE` to `https://api.campay.net`
6. Configure webhook callback URL in CamPay dashboard

---

## API Endpoints

### POST /api/payment/initiate

Initiates a payment request with CamPay.

**Request:**
```json
{
  "planId": "starter",
  "email": "user@example.com",
  "phone": "237612345678",
  "userId": "user-123",
  "amount": 500
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Demande de paiement initiée. Veuillez autoriser le paiement sur votre téléphone.",
  "transactionId": "txn-1234567890-abc123",
  "reference": "1234567890-uuid"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid phone number. Ensure the number starts with the country code. e.g 237xxxxxxxxx"
}
```

### GET /api/payment/callback

Webhook endpoint called by CamPay after payment.

**Query Parameters (from CamPay):**
```
status=SUCCESSFUL
reference=1234567890
amount=500
currency=XAF
operator=MTN
code=ABC1234567890
operator_reference=1234567890
signature=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
endpoint=collect
external_reference=txn-1234567890-abc123
external_user=user-123
extra_email=user@example.com
phone_number=237612345678
```

**Response:**
- Status 200: Redirects to `http://localhost:3001/pricing?payment=success&transactionId=...`
- Status 400: JSON error response

---

## Phone Number Validation

CamPay requires valid Cameroon phone numbers in this format:

```
237 + 8-9 digits
Examples:
✅ 237612345678 (MTN)
✅ 237698765432 (Orange)
❌ 612345678    (Missing country code)
❌ 23761234     (Too few digits)
❌ 237612345678912 (Too many digits)
```

The PaymentForm validates this on the client side before submission.

---

## Error Codes

CamPay returns these error codes:

| Code | Description |
|------|-------------|
| ER101 | Invalid phone number (doesn't start with 237 or wrong format) |
| ER102 | Unsupported carrier (only MTN and Orange supported) |
| ER201 | Invalid amount (decimals not allowed, must be integer) |
| ER301 | Insufficient balance (CamPay account balance too low) |

---

## Testing Payments

### Demo Mode Testing

1. Start backend: `npm run dev`
2. Go to Pricing page
3. Click "Choisir ce plan" on any paid plan
4. Enter email: `test@example.com`
5. Enter phone: `237612345678`
6. Click "Payer"
7. Backend will request payment from CamPay demo

### Test Scenarios

Since this is demo mode, CamPay may not actually send notifications. In production:

1. **Successful Payment:**
   - User authorizes payment with PIN
   - CamPay sends callback with status=SUCCESSFUL
   - User plan updates automatically

2. **Failed Payment:**
   - User cancels or enters wrong PIN
   - CamPay sends callback with status=FAILED
   - User sees error message

3. **Pending Payment:**
   - User hasn't responded yet
   - CamPay sends callback with status=PENDING
   - User can check status later

---

## Frontend Components

### PaymentForm.tsx

Now collects:
- Email (for confirmation)
- Phone number (237xxxxxxxxx format)

Shows:
- Plan name and price
- Features included
- Success/error messages
- Loading state during payment

```tsx
<PaymentForm
  planId="starter"
  onSuccess={(transactionId) => {
    // Handle successful payment
    updateUserPlan();
  }}
  onError={(error) => {
    console.error('Payment error:', error);
  }}
  onClose={() => closeDialog()}
/>
```

### Payment Status Handling

The Pricing page automatically handles CamPay callback redirects:

```tsx
// URL parameters after callback:
// /pricing?payment=success&transactionId=txn-123
// /pricing?payment=failed&transactionId=txn-123

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('payment') === 'success') {
    // Update user plan
    setUserPlan(updatedPlan);
  }
}, []);
```

---

## Backend Implementation

### Key Files

1. **backend/routes/payment.js**
   - POST /initiate - Starts CamPay payment
   - GET /callback - Receives CamPay webhook
   - Validates phone number format
   - Manages transaction lifecycle

2. **services/paymentService.ts**
   - `initiatePayment()` - Frontend function to call backend
   - `getPriceForPlan()` - Get price for each plan
   - `checkTransactionStatus()` - Check payment status
   - Validates phone format before sending

3. **backend/.env.local**
   - CamPay API credentials
   - Callback URL configuration

### Transaction Lifecycle

```javascript
// 1. Create transaction (PENDING status)
const transaction = {
  transactionId: 'txn-xxx',
  campayReference: null,
  userId: 'user-123',
  email: 'user@example.com',
  phone: '237612345678',
  planId: 'starter',
  amount: 500,
  currency: 'XAF',
  status: 'pending',
  createdAt: '2026-01-21T22:00:00Z',
  expiresAt: '2026-01-21T22:15:00Z'
};

// 2. After payment authorization (COMPLETED status)
transaction.status = 'completed';
transaction.campayReference = 'campy-ref-123';
transaction.operator = 'MTN';
transaction.operatorReference = '1234567890';
transaction.completedAt = '2026-01-21T22:02:00Z';

// 3. Update user subscription
const subscription = {
  userId: 'user-123',
  email: 'user@example.com',
  phone: '237612345678',
  plan: 'starter',
  operationsLimit: 3,
  operationsUsed: 0,
  isPremiumTemplates: true,
  isHighResExport: true,
  isWatermarkRemoved: false,
  startedAt: '2026-01-21T22:02:00Z',
  expiresAt: '2026-02-20T22:02:00Z'
};
```

---

## Production Checklist

- [ ] Register CamPay account at https://www.campay.net
- [ ] Create application in CamPay dashboard
- [ ] Get production API credentials
- [ ] Update `.env.local` with production credentials
- [ ] Change API URL from demo to production
- [ ] Configure callback URL in CamPay dashboard
- [ ] Set up email service for confirmations (optional but recommended)
- [ ] Deploy backend to production server
- [ ] Deploy frontend to production URL
- [ ] Test end-to-end payment flow
- [ ] Monitor webhook deliveries in CamPay dashboard
- [ ] Set up error logging and monitoring

---

## Troubleshooting

### "Invalid phone number" Error

Phone must start with 237 and have 8-9 digits:
```
✅ 237612345678
❌ 61234567890  (missing 237)
❌ 237123       (too short)
```

### "Unsupported Carrier" Error

Only MTN and Orange are supported. If user has a different carrier, they must use a compatible phone.

### Payment Notification Not Received

1. Check phone number is correct
2. User may have notifications disabled
3. In demo mode, notifications may not be sent

### Transaction Not Found

- Transaction ID may have expired (15 minutes)
- Check transaction exists in backend memory/database
- Verify external_reference matches transactionId

### Webhook Not Received

1. Verify callback URL is configured in CamPay dashboard
2. Check backend is running and accessible
3. Enable CamPay webhook logs in dashboard
4. Verify JWT signature key matches

---

## Security Notes

1. **Phone Validation:** Always validate phone format (237xxxxxxxxx)
2. **Amount Verification:** Always verify amount matches expected plan price
3. **Signature Validation:** CamPay sends JWT signature - validate with webhook key
4. **HTTPS:** Use HTTPS in production
5. **Token Expiry:** CamPay tokens have short expiry - get fresh token for each request
6. **Transaction Records:** Keep transaction logs for reconciliation

---

## Support & Resources

- CamPay Documentation: https://demo.campay.net/api
- CamPay Demo Dashboard: https://demo.campay.net
- CamPay API Status: https://api.campay.net/status

For issues with CamPay integration, check:
1. API credentials are correct
2. Phone number format is valid (237xxxxxxxxx)
3. Amount is integer (no decimals)
4. Backend server is running
5. Callback URL is accessible

---

## Migration from Pabbly

If you previously used Pabbly, the key changes are:

1. **Payment method:** Card → Mobile Money
2. **Phone required:** Yes (wasn't before)
3. **Email still required:** Yes
4. **Currency:** FCFA (display) → XAF (API)
5. **Webhook endpoint:** Different structure
6. **Signature validation:** JWT instead of X-Pabbly-Signature

All transaction records from Pabbly are not compatible with CamPay.

---

Last Updated: 2026-01-21
BannerCraft Team
