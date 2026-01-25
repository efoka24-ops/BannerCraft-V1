# 🚀 BannerCraft Deployment Guide

## Quick Start Checklist

- [ ] Backend dependencies installed (`npm install` in `/backend`)
- [ ] Environment variables configured (`.env.local`)
- [ ] Backend server running (`npm run dev`)
- [ ] Frontend connecting to backend API
- [ ] Payment form displays correctly
- [ ] Webhook endpoint responding
- [ ] Payment status checks working

---

## Development Environment

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Expected output:
```
╔══════════════════════════════════════╗
║   BannerCraft Backend Server         ║
╠══════════════════════════════════════╣
║   Status: 🟢 RUNNING                 ║
║   Port: 3000                         ║
╚══════════════════════════════════════╝
```

### 2. Frontend Setup

In a new terminal:
```bash
npm run dev
```

Frontend will run on `http://localhost:3001` (or next available port)

### 3. Verify Communication

Test that frontend can reach backend:
```bash
curl http://localhost:3000/health
```

---

## Production Deployment

### Option 1: Vercel (Recommended for Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd path/to/frontend
vercel deploy
```

### Option 2: Heroku (For Backend)

```bash
# Install Heroku CLI
npm i -g heroku

# Login
heroku login

# Create app
heroku create bannercraft-backend

# Set environment variables
heroku config:set PABBLY_TOKEN=your_token
heroku config:set FRONTEND_URL=https://your-frontend.vercel.app

# Deploy
git push heroku main
```

### Option 3: Railway.app (Full Stack)

1. Push code to GitHub
2. Connect repository to Railway
3. Set environment variables
4. Deploy automatically

---

## Environment Variables for Production

### Frontend (.env)

```env
VITE_API_URL=https://bannercraft-api.herokuapp.com
```

### Backend (.env)

```env
# Server
PORT=3000
NODE_ENV=production

# URLs
FRONTEND_URL=https://bannercraft.vercel.app
VITE_API_URL=https://bannercraft-api.herokuapp.com

# Pabbly (from your credentials)
PABBLY_APP_ID=your_app_id
PABBLY_USERNAME=your_username
PABBLY_PASSWORD=your_password
PABBLY_TOKEN=your_token
PABBLY_WEBHOOK_KEY=your_webhook_key
PABBLY_WEBHOOK_URL=https://bannercraft-api.herokuapp.com/api/webhook/pabbly

# Database (when ready)
DATABASE_URL=your_database_url

# Email (for confirmations)
SENDGRID_API_KEY=your_sendgrid_key
```

---

## Database Migration (Optional)

Replace in-memory storage with PostgreSQL:

### 1. Install Database Client

```bash
npm install pg
```

### 2. Update payment.js

```javascript
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Replace Map with database queries
const createTransaction = async (data) => {
  const result = await pool.query(
    'INSERT INTO transactions (transaction_id, amount, currency, plan_id, email, user_id, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
    [data.transactionId, data.amount, data.currency, data.planId, data.email, data.userId, 'pending']
  );
  return result.rows[0];
};
```

---

## SSL Certificate

### Using Let's Encrypt (Free)

```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com
```

---

## Monitoring & Logging

### Application Monitoring

```javascript
// Add to server.js
const fs = require('fs');
const logStream = fs.createWriteStream('logs/server.log', { flags: 'a' });

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  logStream.write(`${timestamp} ${req.method} ${req.path}\n`);
  next();
});
```

### Payment Logging

```javascript
// In payment.js routes
console.log(`[${new Date().toISOString()}] Payment initiated:`, {
  transactionId: req.body.transactionId,
  amount: req.body.amount,
  planId: req.body.planId,
});
```

---

## Performance Optimization

### 1. Enable Compression

```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Add Caching

```javascript
app.get('/api/payment/subscription/:userId', (req, res) => {
  res.set('Cache-Control', 'public, max-age=300');
  // Route logic...
});
```

### 3. Connection Pooling

```javascript
const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
```

---

## Backup & Recovery

### Database Backup

```bash
# PostgreSQL backup
pg_dump -h localhost -U user -d bannercraft > backup.sql

# Restore
psql -h localhost -U user -d bannercraft < backup.sql
```

### Automated Backups (Cron Job)

```bash
# Add to crontab
0 2 * * * pg_dump -h localhost -U user -d bannercraft > /backups/bannercraft_$(date +\%Y\%m\%d).sql
```

---

## Monitoring Checklist

- [ ] Server health checks passing
- [ ] Payment initiation working
- [ ] Webhook receiving events
- [ ] Subscription updates processing
- [ ] Confirmation emails sending
- [ ] Error logs being written
- [ ] Performance metrics being collected
- [ ] Backups running daily

---

## Rollback Plan

If deployment fails:

```bash
# Revert to last working version
git revert HEAD
git push heroku main

# Or use environment-specific branches
git push heroku production
```

---

## Post-Deployment Testing

### 1. Test Payment Flow

```bash
# From browser: http://localhost:3001
# 1. Click "Upgrade" button
# 2. Select a plan
# 3. Enter email
# 4. Click "Proceed to payment"
# 5. Should redirect to payment page
```

### 2. Test Webhook

```bash
curl -X POST https://your-backend.com/api/webhook/pabbly \
  -H "Content-Type: application/json" \
  -H "X-Pabbly-Token: your_webhook_key" \
  -d '{"event":"payment.success","data":{"transactionId":"txn_123"}}'
```

### 3. Test Status Check

```bash
curl https://your-backend.com/api/payment/status/txn_123
```

---

## Troubleshooting Production Issues

### 502 Bad Gateway

```bash
# Check backend is running
curl https://your-backend.com/health

# Check logs
heroku logs --tail
```

### CORS Errors

```bash
# Update FRONTEND_URL in production environment
# Redeploy
heroku config:set FRONTEND_URL=https://new-frontend-url.com
git push heroku main
```

### Payment Not Processing

1. Verify Pabbly credentials are correct
2. Check webhook is being called
3. Review payment.js error logs
4. Test with test payment first

---

## Performance Benchmarks

Expected response times:

- Health check: < 50ms
- Payment initiation: 500-1000ms (includes Pabbly call)
- Status check: 200-300ms
- Webhook processing: < 500ms

---

## Security Audit Checklist

- [ ] All credentials in environment variables
- [ ] HTTPS enabled in production
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SQL injection protection
- [ ] XSS protection
- [ ] CSRF protection
- [ ] Secrets not in logs
- [ ] HTTPS redirects enabled

---

## Support & Escalation

For production issues:
1. Check application logs
2. Verify environment variables
3. Test with curl
4. Contact Pabbly support if payment-related
5. Check database connectivity

---

**Created**: 2024-01-15  
**Status**: Ready for Production  
**Last Updated**: 2024-01-15
