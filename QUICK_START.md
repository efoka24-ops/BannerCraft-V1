# 🚀 QUICK START - BannerCraft Payment System

Get the payment system running in 5 minutes!

## Prerequisites

- Node.js 16+ installed
- npm 8+ installed
- Two terminal windows open

---

## Step 1: Backend Setup (Terminal 1)

```bash
cd backend
npm install
npm run dev
```

**Expected Output:**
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

✅ **Backend is ready!**

---

## Step 2: Test Backend (Terminal 2)

While backend is running, test it:

```bash
# From project root (or any directory)
curl http://localhost:3000/health
```

**Expected Response:**
```json
{"status":"OK","timestamp":"2024-01-15T10:30:00.000Z"}
```

✅ **Backend is responding!**

---

## Step 3: Run Test Suite (Terminal 2)

```bash
cd backend
node test-payment.js
```

**Expected Output:**
```
╔═══════════════════════════════════════════════════╗
║  BannerCraft Payment Integration Test Suite      ║
╚═══════════════════════════════════════════════════╝

📍 Testing API at: http://localhost:3000

Running tests...

✅ Health Check
✅ Payment Initiation
✅ Payment Status Check
✅ Webhook Handler
✅ Invalid Email Validation
✅ Missing Fields Validation
✅ CORS Configuration

═══════════════════════════════════════════════════
Test Results Summary
═══════════════════════════════════════════════════

✅ Passed:  7
❌ Failed:  0
📊 Total:   7
📈 Success: 100%

🎉 All tests passed! Payment integration is working correctly.
```

✅ **All tests pass!**

---

## Step 4: Frontend Setup (New Terminal 3)

```bash
# From project root
npm run dev
```

**Expected Output:**
```
  VITE v5.4.21  ready in 123 ms

  ➜  Local:   http://localhost:3001/
  ➜  press h to show help
```

✅ **Frontend is running!**

---

## Step 5: Test Payment Flow (Browser)

1. **Open Browser**: Go to `http://localhost:3001`

2. **Navigate to Pricing**:
   - Click "Pricing" in navigation
   - You should see 4 plans

3. **Test Free Plan** (no payment):
   - Click "Choisir ce plan" on Free plan
   - Should see success (no payment dialog)

4. **Test Paid Plan** (with payment):
   - Click "Choisir ce plan" on Starter plan
   - Payment dialog should appear
   - Enter email: `test@example.com`
   - Click "Procéder au paiement"
   - Should show success message with transaction ID

5. **Check Browser Console** (F12):
   - Should see success logs
   - No errors

✅ **Payment system works!**

---

## Troubleshooting

### Problem: Backend won't start

**Error**: `Port 3000 already in use`

**Solution**:
```bash
# Option 1: Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Use different port
# Edit backend/.env.local
PORT=3001
```

---

### Problem: Frontend can't reach backend

**Error**: CORS error or "Cannot POST /api/payment/initiate"

**Solution**:
```bash
# 1. Verify backend is running
curl http://localhost:3000/health

# 2. Check VITE_API_URL in frontend
echo $VITE_API_URL
# Should be: http://localhost:3000

# 3. Restart both services
```

---

### Problem: Test suite fails

**Error**: Tests don't pass

**Solution**:
```bash
# 1. Make sure backend is running
cd backend
npm run dev

# 2. In new terminal, run tests
node test-payment.js

# 3. If still failing, check logs
# Look for error messages in backend terminal
```

---

### Problem: Payment form doesn't appear

**Error**: Click "Upgrade" but nothing happens

**Solution**:
```bash
# 1. Check browser console (F12)
# Look for error messages

# 2. Verify imports in Pricing.tsx
import { PaymentForm } from '@/components/payment';

# 3. Verify backend is running
curl http://localhost:3000/health

# 4. Check frontend is using correct API URL
# Should be http://localhost:3000
```

---

## System Status Checklist

Copy this checklist and verify each item:

```
🟢 SYSTEM STATUS CHECKLIST

Backend:
[ ] Node.js installed (node --version)
[ ] npm installed (npm --version)
[ ] backend/node_modules exists
[ ] backend/.env.local configured
[ ] npm run dev starts without errors
[ ] curl http://localhost:3000/health returns OK

Testing:
[ ] node test-payment.js runs
[ ] All 7 tests pass
[ ] No CORS errors
[ ] No 404 errors

Frontend:
[ ] npm run dev starts
[ ] http://localhost:3001 accessible
[ ] Pricing page loads
[ ] 4 plans visible
[ ] "Choisir ce plan" buttons work

Payment:
[ ] Free plan selection works
[ ] PaymentForm appears for paid plans
[ ] Email validation works
[ ] "Procéder au paiement" button enabled
[ ] Success message shows after payment

Logs:
[ ] No errors in backend terminal
[ ] No errors in browser console (F12)
[ ] No CORS warnings
[ ] No TypeScript errors
```

---

## Next Steps

### After Testing Locally ✅

1. **Integrate PaymentForm properly** (if not done):
   - Follow `INTEGRATION_GUIDE_PAYMENTFORM.md`
   - Update your Pricing.tsx page

2. **Add User Feedback** (optional):
   - Add toast notifications
   - Show loading spinners
   - Display error messages

3. **Set Up Database** (recommended):
   - Install PostgreSQL or use Supabase
   - Create transactions table
   - Create subscriptions table
   - Update payment.js to use database

4. **Send Emails** (recommended):
   - Sign up for SendGrid
   - Add email confirmation
   - Send payment receipt

5. **Go to Production** (when ready):
   - See `DEPLOYMENT_GUIDE.md`
   - Deploy backend (Heroku/Railway)
   - Deploy frontend (Vercel)
   - Set up SSL certificates

---

## File Reference

Quick reference to all documentation:

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **PABBLY_INTEGRATION_SETUP.md** | Complete setup guide | 20 min |
| **DEPLOYMENT_GUIDE.md** | Production deployment | 15 min |
| **PABBLY_INTEGRATION_CODE_REFERENCE.md** | Code examples | 10 min |
| **INTEGRATION_GUIDE_PAYMENTFORM.md** | PaymentForm integration | 10 min |
| **backend/README.md** | Backend server guide | 10 min |
| **IMPLEMENTATION_COMPLETE.md** | Overview & summary | 15 min |

---

## Common Commands

```bash
# Start backend
cd backend && npm run dev

# Run tests
cd backend && node test-payment.js

# Start frontend
npm run dev

# Check health
curl http://localhost:3000/health

# View logs (backend)
# Just check terminal output

# Kill process on port
# Windows: taskkill /PID <id> /F
# Mac/Linux: kill -9 <pid>

# Install dependencies again
npm install
```

---

## Performance Metrics (Expected)

When everything is running correctly:

- **Health Check**: < 50ms
- **Payment Initiation**: 500-1000ms
- **Status Check**: 200-300ms
- **Webhook Processing**: < 500ms
- **Frontend Load**: < 2 seconds

---

## Success Indicators

You know everything is working when:

✅ Backend starts with green "RUNNING" message  
✅ `curl http://localhost:3000/health` returns OK  
✅ Test suite shows "All tests passed!"  
✅ Frontend loads on http://localhost:3001  
✅ Pricing page shows 4 plans  
✅ PaymentForm appears when clicking "Upgrade"  
✅ Browser console has no errors  
✅ Backend terminal shows no errors  

---

## Real Payment Testing

Once everything works locally:

1. **Create Pabbly Test Account** (optional)
   - Go to pabbly.com
   - Sign up for test mode
   - Use test card numbers

2. **Test Full Flow**
   - Start backend
   - Start frontend
   - Select paid plan
   - Complete payment with test card
   - Check webhook was called
   - Verify subscription updated

3. **Monitor Production**
   - Check backend logs
   - Monitor Pabbly dashboard
   - Verify emails sent
   - Check user subscriptions

---

## Support & Debug

### Check Backend Logs
Look for these indicators:

```
🟢 Server running = Everything OK
🔄 POST /api/payment/initiate = Payment initiated
✅ Payment confirmed = Webhook received
❌ Error message = Something went wrong
```

### Check Browser Console (F12)
Look for:
- Network tab: Check requests are 200 OK
- Console: No red error messages
- Application: Check localStorage for userPlan

### Check Pabbly Status
1. Log in to Pabbly
2. Check transaction history
3. Verify webhook deliveries
4. Check payment status

---

## When You're Ready for Production

Read these in order:
1. `DEPLOYMENT_GUIDE.md` - Production setup
2. Review security checklist
3. Set up monitoring/logging
4. Deploy backend
5. Deploy frontend
6. Test in production
7. Monitor transactions

---

## Still Having Issues?

1. **Check all terminals are running:**
   - Terminal 1: Backend (`npm run dev`)
   - Terminal 2: Frontend (`npm run dev`)

2. **Verify all files exist:**
   - `backend/server.js`
   - `backend/routes/payment.js`
   - `services/paymentService.ts`
   - `components/payment/PaymentForm.tsx`
   - `components/payment/PaymentStatus.tsx`

3. **Check environment:**
   - `backend/.env.local` has credentials
   - Node.js 16+ installed
   - npm 8+ installed
   - Port 3000 and 3001 are free

4. **Read the logs:**
   - Backend terminal for errors
   - Browser console (F12) for errors
   - Network tab for failed requests

5. **Try the basics:**
   - Restart both services
   - Clear browser cache
   - Delete node_modules and reinstall
   - Check firewall settings

---

## Quick Video Summary

```
0:00 - Start backend (npm run dev)
0:05 - Test health endpoint (curl)
0:10 - Run test suite (node test-payment.js)
0:20 - Start frontend (npm run dev)
0:25 - Open http://localhost:3001
0:30 - Go to Pricing page
0:35 - Click "Upgrade" on Starter plan
0:40 - PaymentForm appears
0:45 - Enter email and proceed
0:50 - See success message ✅

Total Time: ~50 seconds
```

---

## What's Next?

After getting everything running:

1. **Read Integration Guide** (INTEGRATION_GUIDE_PAYMENTFORM.md)
   - Integrate PaymentForm into your pages
   - Add error handling
   - Add success notifications

2. **Understand the Architecture**
   - Read PABBLY_INTEGRATION_CODE_REFERENCE.md
   - Review code comments
   - Understand payment flow

3. **Prepare for Production**
   - Read DEPLOYMENT_GUIDE.md
   - Set up database
   - Configure email service
   - Set up monitoring

4. **Deploy When Ready**
   - Deploy backend first
   - Deploy frontend second
   - Test in production
   - Monitor transactions

---

## 🎉 You're All Set!

Everything is configured and ready to go. 

**Start with:**
```bash
cd backend && npm run dev
```

Then in another terminal:
```bash
npm run dev
```

Then visit: **http://localhost:3001**

Enjoy your payment system! 🚀

---

**Questions?** Check the documentation files:
- Setup issues → `PABBLY_INTEGRATION_SETUP.md`
- Code issues → `PABBLY_INTEGRATION_CODE_REFERENCE.md`
- Deployment → `DEPLOYMENT_GUIDE.md`
- Integration → `INTEGRATION_GUIDE_PAYMENTFORM.md`

**Happy coding!** ✨
