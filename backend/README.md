# 🚀 BannerCraft Backend Server

Express.js server for BannerCraft payment processing and API management.

## 📋 Quick Start

### 1. Installation

```bash
npm install
```

### 2. Configuration

Create or update `.env.local` with your Pabbly credentials (already configured).

### 3. Start Development Server

```bash
npm run dev
```

Server starts on `http://localhost:3000`

## 📁 File Structure

```
backend/
├── server.js              # Express server setup
├── package.json           # Dependencies
├── .env.local            # Environment variables
├── test-payment.js       # Test suite
└── routes/
    └── payment.js        # Payment API routes
```

## 🔌 API Endpoints

### Health Check
```
GET /health
Response: { status: "OK", timestamp: "2024-01-15T10:30:00.000Z" }
```

### Payment Initiation
```
POST /api/payment/initiate
Content-Type: application/json

Request:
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

### Payment Webhook
```
POST /api/webhook/pabbly
Headers: X-Pabbly-Token: <token>
Content-Type: application/json

Request:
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

### Payment Status
```
GET /api/payment/status/:transactionId

Response:
{
  "success": true,
  "status": "completed",
  "data": { ... }
}
```

### User Subscription
```
GET /api/payment/subscription/:userId

Response:
{
  "success": true,
  "subscription": {
    "userId": "user123",
    "plan": "starter",
    "status": "active",
    "operationsLimit": 3,
    "operationsUsed": 1,
    "renewalDate": "2024-02-15"
  }
}
```

## 🧪 Testing

### Run Test Suite
```bash
node test-payment.js
```

Tests include:
- ✅ Health check
- ✅ Payment initiation
- ✅ Payment status check
- ✅ Webhook handler
- ✅ Email validation
- ✅ Field validation
- ✅ CORS configuration

### Test Manually with cURL

```bash
# Health check
curl http://localhost:3000/health

# Payment initiation
curl -X POST http://localhost:3000/api/payment/initiate \
  -H "Content-Type: application/json" \
  -d '{
    "planId": "starter",
    "email": "test@example.com",
    "amount": 500,
    "currency": "FCFA"
  }'

# Webhook test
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

## 📦 Dependencies

- **express** - Web framework
- **cors** - Cross-origin requests
- **dotenv** - Environment variables
- **axios** - HTTP client
- **nodemon** - Development auto-reload

## 🔐 Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development

# URLs
FRONTEND_URL=http://localhost:3001
VITE_API_URL=http://localhost:3000

# Pabbly Integration
PABBLY_APP_ID=your_app_id
PABBLY_USERNAME=your_username
PABBLY_PASSWORD=your_password
PABBLY_TOKEN=your_token
PABBLY_WEBHOOK_KEY=your_webhook_key
PABBLY_WEBHOOK_URL=http://localhost:3000/api/webhook/pabbly
```

## 🛠️ Scripts

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start

# Testing
node test-payment.js

# Check dependencies
npm list
```

## 🔄 Payment Flow

```
Frontend (React)
    ↓
[User clicks "Upgrade"]
    ↓
[PaymentForm component]
    ↓
[User enters email]
    ↓
paymentService.initiatePayment()
    ↓
POST /api/payment/initiate
    ↓
Backend validates & creates transaction
    ↓
Sends to Pabbly webhook
    ↓
Returns payment URL
    ↓
Frontend redirects to Pabbly
    ↓
User completes payment
    ↓
Pabbly sends webhook
    ↓
POST /api/webhook/pabbly
    ↓
Backend updates subscription
    ↓
Frontend notified
    ↓
UserContext updated
    ↓
✅ User has new plan
```

## 🚨 Troubleshooting

### Server won't start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Change port in .env.local
PORT=3001
```

### CORS errors
```bash
# Verify FRONTEND_URL in .env.local
# Should match your React frontend URL (http://localhost:3001)
# Restart server after changes
npm run dev
```

### Payment endpoint returns 404
```bash
# Verify server is running
curl http://localhost:3000/health

# Check routes/payment.js exists
ls -la routes/payment.js
```

### Pabbly webhook not working
```bash
# Verify credentials in .env.local
# Test webhook manually
curl -X POST http://localhost:3000/api/webhook/pabbly \
  -H "X-Pabbly-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"event":"payment.success"}'
```

## 📊 Monitoring

### View Logs
```bash
# Server logs printed to console when running npm run dev
# Look for:
# - [HH:MM:SS] METHOD /path
# - ✅ indicators for successful requests
# - ❌ indicators for errors
```

### Check Active Transactions
Currently stored in-memory (Map). To view:
1. Check backend logs for transaction creation
2. Use GET /api/payment/status/:transactionId endpoint
3. Migrate to database for persistence

## 🔒 Security

### In Development ✅
- Environment variables configured
- CORS enabled for localhost
- Request validation implemented
- Error messages logged

### For Production ⚠️
- [ ] Move credentials to secrets manager
- [ ] Enable HTTPS
- [ ] Implement rate limiting
- [ ] Add authentication/authorization
- [ ] Migrate to PostgreSQL database
- [ ] Implement email verification
- [ ] Set up logging service
- [ ] Add monitoring/alerting

## 🚀 Deployment

### Vercel (for serverless)
```bash
vercel deploy
```

### Heroku
```bash
heroku create bannercraft-backend
git push heroku main
heroku config:set PABBLY_TOKEN=your_token
```

### Railway.app
```bash
railway link
railway up
```

## 📚 Related Documentation

- [PABBLY_INTEGRATION_SETUP.md](../PABBLY_INTEGRATION_SETUP.md) - Complete integration guide
- [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md) - Deployment instructions
- [PABBLY_INTEGRATION_CODE_REFERENCE.md](../PABBLY_INTEGRATION_CODE_REFERENCE.md) - Code reference

## 💡 Tips

1. **Development**: Always keep backend running in a separate terminal
2. **Testing**: Use `test-payment.js` before deploying
3. **Debugging**: Add console.log() statements in payment.js routes
4. **Errors**: Check `NODE_ENV=development` for detailed error messages
5. **Credentials**: Never commit `.env.local` to git

## 📞 Support

For issues:
1. Check server logs (`npm run dev`)
2. Run test suite (`node test-payment.js`)
3. Test endpoints with curl
4. Verify environment variables
5. Check Pabbly credentials in `.env.local`

---

**Created**: 2024-01-15  
**Status**: ✅ Ready for Testing  
**Next**: Start with `npm run dev` and run `node test-payment.js`
