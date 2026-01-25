# 🚀 CamPay Integration - Quick Start

## ✅ What Changed?

| Component | Old (Pabbly) | New (CamPay) |
|-----------|--------------|-------------|
| **Payment Gateway** | Pabbly | CamPay (Cameroon) |
| **Payment Method** | Credit/Debit Card | Mobile Money (MTN/Orange) |
| **User Phone** | Not needed | Required (237xxxxxxxxx) |
| **Currency** | FCFA | XAF |
| **Webhook** | POST to /webhook/pabbly | GET to /api/payment/callback |

---

## 🎯 Quick Start (5 minutes)

### 1️⃣ Install Dependencies
```bash
cd backend
npm install
```

### 2️⃣ Update Environment
Edit `backend/.env.local`:
```bash
CAMPAY_API_BASE=https://demo.campay.net/api
CAMPAY_USERNAME=b-8OfojjDf35sqwli92G2t_EU4s7Oxxbp0wEWvX_ITTUUsIkSLiQWo7c_jG0ok8E59EM8A5OXVQ-Y1FeTtsTRnw
CAMPAY_PASSWORD=hFOs7Ibg0yyN0fsDq8CFvI2QRZHmGgUMObyetKli0N07uZ8eq9d3Gr2GfjsQjvP9m5YtmQk7asBefJdNgwBzTg
CAMPAY_WEBHOOK_KEY=your-webhook-key
CAMPAY_CALLBACK_URL=http://localhost:3000/api/payment/callback
```

### 3️⃣ Start Backend
```bash
cd backend
npm run dev
```

### 4️⃣ Start Frontend  
```bash
npm run dev
```

### 5️⃣ Test Payment
1. Go to http://localhost:3001/pricing
2. Click "Choisir ce plan" on any paid plan
3. Enter:
   - Email: `test@example.com`
   - Phone: `237612345678` (must start with 237!)
4. Click "Payer"
5. Check console for payment result

---

## 📱 Phone Number Format

**REQUIRED:** 237 + 8-9 digits (Cameroon only)

```
✅ VALID:
- 237612345678 (MTN)
- 237698765432 (Orange)
- 237123456789 (9 digits)

❌ INVALID:
- 612345678     (missing 237)
- 23761234      (too short)
- 237612345678901 (too long)
- 256612345678  (different country)
```

---

## 🔄 Payment Flow

```
User fills form (email + phone)
        ↓
POST /api/payment/initiate
        ↓
Backend gets CamPay token
        ↓
Backend calls CamPay /collect/
        ↓
CamPay sends notification to user's phone
        ↓
User enters PIN to authorize
        ↓
CamPay sends callback to GET /api/payment/callback
        ↓
Backend updates user plan
        ↓
Redirects to /pricing?payment=success
        ↓
User sees success message
```

---

## 🐛 Common Issues

### Error: "Invalid phone number"
**Solution:** Phone must start with 237 and have 8-9 digits after
```
❌ 61234567890  
✅ 237612345678
```

### Error: "Unsupported Carrier"
**Solution:** Only MTN and Orange are supported
```
❌ Vodafone, Camtel
✅ MTN (637-699), Orange (679-699)
```

### Backend not starting
**Solution:** Check .env.local exists and has CAMPAY_ variables
```bash
cat backend/.env.local
```

### No payment notification on phone
**Solution:** In demo mode, notifications may not be sent. Check console logs.

---

## 📚 Full Documentation

Read these for complete details:

1. **CAMPAY_INTEGRATION_GUIDE.md** - Full integration guide with API details
2. **CAMPAY_MIGRATION_SUMMARY.md** - Detailed list of all changes

---

## 🔍 File Changes Summary

### Backend
- ✅ `backend/routes/payment.js` - CamPay endpoints
- ✅ `backend/.env.local` - CamPay credentials
- ✅ `backend/package.json` - Added jsonwebtoken

### Frontend
- ✅ `services/paymentService.ts` - CamPay API client
- ✅ `components/payment/PaymentForm.tsx` - Added phone input
- ✅ `pages/Pricing.tsx` - Handle payment callback

### Documentation
- ✅ `docs/CAMPAY_INTEGRATION_GUIDE.md` - Complete guide
- ✅ `docs/CAMPAY_MIGRATION_SUMMARY.md` - Changes summary

---

## ✨ New Features

- 📱 **Mobile Money Payment** - MTN & Orange support
- 📍 **Cameroon Support** - Native XAF currency
- 🔐 **JWT Security** - Signed webhooks with JWT
- ✅ **Auto Plan Update** - Subscription auto-updates on success
- 🔄 **Smart Redirects** - Automatic redirect based on payment status

---

## 🎓 Next Steps

### Immediate
- [ ] Test payment flow with test phone
- [ ] Verify backend logs show CamPay calls
- [ ] Check phone validation works

### Soon
- [ ] Register real CamPay account
- [ ] Get production credentials
- [ ] Update .env.local for production
- [ ] Deploy to production

### Later
- [ ] Add database persistence
- [ ] Add email confirmations
- [ ] Add SMS notifications
- [ ] Add payment history

---

## 💬 Need Help?

1. Check **CAMPAY_INTEGRATION_GUIDE.md** for troubleshooting
2. Review backend logs: `console.log()` messages
3. Check CamPay docs: https://demo.campay.net/api
4. Verify phone format: Must be 237xxxxxxxxx

---

## 🎉 Ready to Go!

All set for CamPay payments! Follow the Quick Start steps above and you're good to go.

**Happy coding!** 🚀
