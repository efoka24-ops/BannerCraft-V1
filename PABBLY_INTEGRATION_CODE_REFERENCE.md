// ============================================
// PABBLY PAYMENT INTEGRATION GUIDE
// ============================================

// ============================================
// 1. FRONTEND PAYMENT SERVICE
// ============================================

// File: services/paymentService.ts
// Purpose: Handle payment requests to backend

import type { Plan } from '@/types/pricing';

export interface PaymentRequest {
  planId: Plan;
  email: string;
  userId?: string;
  amount: number;
  currency: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  paymentUrl?: string;
  message: string;
  status?: 'pending' | 'completed' | 'failed';
  data?: any;
}

// Usage in components:
// import { initiatePayment } from '@/services/paymentService';
// 
// const handlePayment = async (planId: Plan, email: string) => {
//   const response = await initiatePayment(planId, email);
//   if (response.success) {
//     window.location.href = response.paymentUrl;
//   }
// };

// ============================================
// 2. PAYMENT FORM COMPONENT
// ============================================

// File: components/payment/PaymentForm.tsx
// Purpose: Display payment form and handle submissions

// Features:
// - Email validation
// - Plan price/operations display
// - Loading states
// - Error handling
// - Success feedback

// Usage:
// import { PaymentForm } from '@/components/payment';
//
// <PaymentForm
//   planId="starter"
//   onSuccess={(txnId) => console.log('Success:', txnId)}
//   onError={(err) => console.log('Error:', err)}
//   onClose={() => setShowForm(false)}
// />

// ============================================
// 3. PAYMENT STATUS COMPONENT
// ============================================

// File: components/payment/PaymentStatus.tsx
// Purpose: Display and monitor payment status

// Features:
// - Real-time status polling
// - Transaction details display
// - Auto-refresh capability
// - Status-specific UI

// Usage:
// import { PaymentStatus } from '@/components/payment';
//
// <PaymentStatus
//   transactionId="txn_abc123"
//   onStatusChange={(status) => {
//     if (status === 'completed') {
//       updateUserPlan();
//     }
//   }}
//   autoRefresh={true}
// />

// ============================================
// 4. BACKEND SERVER
// ============================================

// File: backend/server.js
// Purpose: Express server with CORS and middleware setup

// Key features:
// - CORS configuration for frontend
// - Request logging
// - Error handling
// - Health check endpoint

// Start with:
// cd backend
// npm install
// npm run dev

// ============================================
// 5. PAYMENT API ROUTES
// ============================================

// File: backend/routes/payment.js
// Purpose: Handle payment processing and webhooks

// ENDPOINT 1: POST /api/payment/initiate
// Initiates a payment transaction
// Request: { planId, email, userId, amount, currency }
// Response: { success, transactionId, paymentUrl }
// 
// Flow:
// 1. Validate request data
// 2. Check amount matches plan
// 3. Create transaction record
// 4. Send to Pabbly webhook
// 5. Return payment URL

// ENDPOINT 2: POST /api/webhook/pabbly
// Receives payment confirmation from Pabbly
// Request: { event, data } + X-Pabbly-Token header
// Response: { success, message }
//
// Flow:
// 1. Validate Pabbly signature
// 2. Check if payment completed
// 3. Update transaction status
// 4. Update user subscription
// 5. Send confirmation email
// 6. Notify frontend via WebSocket/SSE

// ENDPOINT 3: GET /api/payment/status/:transactionId
// Check payment status
// Request: URL parameter transactionId
// Response: { success, status, data }
// Status can be: pending, completed, failed

// ENDPOINT 4: GET /api/payment/subscription/:userId
// Get user's current subscription
// Request: URL parameter userId
// Response: { success, subscription }
// Includes: plan, operations limit, renewal date

// ============================================
// 6. PABBLY CREDENTIALS
// ============================================

// All credentials are in backend/.env.local:
//
// PABBLY_APP_ID=jWVQGPbDWRs59QPg0ulYWY2SJvDAcFvdXZJCAYbb_cCPnPl64yrA5aQAjoQVxevKnZYY78ytlHBUYSzatxayMQ
// PABBLY_USERNAME=yNHtOacjRUjBAH8j0idZANCPrfJUyizMOmZsUB0K7QarVOOuU9To-YlHCXMRccRUoopRl2vSBPMdPgkVb8vIMg
// PABBLY_PASSWORD=Ny71dk4yDjlnELVgv7CsQj5YWX2iChLB9JF5Mof4TUOGppzF-pHLl4wjVIEutzzNSb9u5M_9y75ZYCXOGkI5WQ
// PABBLY_TOKEN=1b03a44cb993fc41432c8f447fc4e761072016b7
// PABBLY_WEBHOOK_KEY=2looqw_HKKb_qZXZ8CRwCvOoNYe_5lb6y1j1h575Ru7-dHqev2TEVys5Dhol7WiBRlh6wiJLPPkHa3xduu1UEg

// ============================================
// 7. PAYMENT FLOW DIAGRAM
// ============================================

/*
User Interface (React)
  ↓
[Click "Upgrade" button] → Pricing.tsx
  ↓
[PaymentForm component displayed]
  ↓
[User enters email and clicks "Proceed"]
  ↓
[paymentService.initiatePayment() called]
  ↓
Frontend HTTP Request
┌──────────────────────────────────────┐
│ POST /api/payment/initiate           │
│ Headers: Content-Type: application/json
│ Body: {planId, email, userId, ...}   │
└──────────────────────────────────────┘
  ↓
Backend Processing (payment.js)
┌──────────────────────────────────────┐
│ 1. Validate request data             │
│ 2. Check amount matches plan         │
│ 3. Create transaction record (Map)   │
│ 4. Generate payment link             │
│ 5. Send webhook to Pabbly            │
│ 6. Return transactionId & paymentUrl │
└──────────────────────────────────────┘
  ↓
Frontend Redirect
  ↓
[User redirected to Pabbly payment page]
  ↓
[User completes payment on Pabbly]
  ↓
Pabbly Sends Webhook
┌──────────────────────────────────────┐
│ POST /api/webhook/pabbly             │
│ Headers: X-Pabbly-Token: <key>       │
│ Body: {event, data, signature}       │
└──────────────────────────────────────┘
  ↓
Backend Processing (webhook handler)
┌──────────────────────────────────────┐
│ 1. Validate Pabbly signature         │
│ 2. Verify payment success            │
│ 3. Get transaction from Map          │
│ 4. Update transaction status         │
│ 5. Update user subscription (Map)    │
│ 6. Send confirmation email           │
│ 7. Notify frontend (optional)        │
└──────────────────────────────────────┘
  ↓
Frontend Notification
  ↓
[Update UserContext with new plan]
  ↓
[Display success message]
  ↓
[User now has access to new operations limit]
*/

// ============================================
// 8. INTEGRATION CHECKLIST
// ============================================

/*
FRONTEND:
☐ PaymentForm component created
☐ PaymentStatus component created
☐ paymentService.ts updated with backend URL
☐ Pricing.tsx integrated with PaymentForm
☐ UserContext updated with subscription state
☐ VITE_API_URL environment variable set

BACKEND:
☐ server.js created and running
☐ payment.js routes created
☐ .env.local configured with Pabbly credentials
☐ CORS configured for frontend URL
☐ Webhook endpoint responding
☐ Transaction storage working (Map or DB)
☐ Error handling implemented

TESTING:
☐ Backend server starts without errors
☐ Health check endpoint working
☐ Payment initiation endpoint working
☐ Webhook endpoint receiving requests
☐ Status check endpoint working
☐ Frontend can communicate with backend
☐ Payment form displays correctly
☐ Email validation working
☐ Loading states showing correctly
☐ Error messages displaying

DEPLOYMENT:
☐ Environment variables configured
☐ HTTPS enabled
☐ Database connected (if applicable)
☐ Email service integrated
☐ Monitoring/logging set up
☐ Backup strategy in place
☐ Security audit completed
*/

// ============================================
// 9. COMMON ISSUES & SOLUTIONS
// ============================================

/*
ISSUE: "Cannot POST /api/payment/initiate"
SOLUTION: 
- Verify backend is running (npm run dev)
- Check VITE_API_URL in frontend .env
- Verify port 3000 is not in use

ISSUE: "CORS error in browser console"
SOLUTION:
- Check FRONTEND_URL in backend .env
- Ensure it matches your frontend URL
- Restart backend after changing

ISSUE: "Pabbly webhook not being called"
SOLUTION:
- Verify PABBLY_TOKEN in .env
- Check PABBLY_WEBHOOK_URL matches backend
- Test webhook manually with curl

ISSUE: "Payment status always 'pending'"
SOLUTION:
- Ensure webhook is being received
- Check backend logs for errors
- Verify amount validation logic
- Test with manual webhook call

ISSUE: "Email validation error"
SOLUTION:
- Check email format in PaymentForm
- Add regex validation
- Test with simple email format
*/

// ============================================
// 10. MONITORING & DEBUGGING
// ============================================

// Enable debug logging in payment.js:
// process.env.DEBUG='bannercraft:*'

// Check backend logs:
// npm run dev

// Check browser console:
// F12 → Console tab

// Test endpoints with curl:
// curl -X POST http://localhost:3000/api/payment/initiate \
//   -H "Content-Type: application/json" \
//   -d '{"planId":"starter","email":"test@example.com","amount":500}'

// Monitor Pabbly webhook calls:
// Check PABBLY_WEBHOOK_URL is correct
// Use webhook testing tools like Webhook.cool

// ============================================
// 11. NEXT STEPS
// ============================================

/*
IMMEDIATE (Next 1-2 hours):
1. ✅ Backend server running
2. ✅ Payment routes responding
3. ✅ Frontend components created
4. ✅ Integration documented

SHORT TERM (Next 1-2 days):
1. ☐ Database integration (PostgreSQL/Supabase)
2. ☐ Email service setup (SendGrid)
3. ☐ WebSocket for real-time notifications
4. ☐ Complete end-to-end testing

MEDIUM TERM (Next 1-2 weeks):
1. ☐ Production deployment
2. ☐ SSL certificates
3. ☐ Monitoring/alerting
4. ☐ User analytics
5. ☐ Payment failure recovery

LONG TERM (Next month+):
1. ☐ Subscription management portal
2. ☐ Invoice generation
3. ☐ Refund processing
4. ☐ Advanced analytics
5. ☐ A/B testing pricing
*/

export {};
