/**
 * BannerCraft Backend Server
 * Handles payments, webhooks, and user management
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const paymentRoutes = require('./routes/payment');

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3001';

// ============================================
// Middleware
// ============================================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// CORS configuration
app.use(cors({
  origin: [FRONTEND_URL, 'http://localhost:3001', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Pabbly-Token'],
}));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// ============================================
// Routes
// ============================================

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Payment routes
app.use('/api/payment', paymentRoutes);

// Test webhook
app.post('/api/webhook/test', (req, res) => {
  console.log('✅ Test webhook received:', req.body);
  res.json({ success: true, message: 'Test webhook processed' });
});

// ============================================
// Error Handling
// ============================================

app.use((err, req, res, next) => {
  console.error('❌ Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// ============================================
// Start Server
// ============================================

app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║   BannerCraft Backend Server         ║
╠══════════════════════════════════════╣
║   Status: 🟢 RUNNING                 ║
║   Port: ${PORT}                            ║
║   Frontend: ${FRONTEND_URL}      ║
║   Environment: ${process.env.NODE_ENV || 'development'}    ║
╚══════════════════════════════════════╝
  `);

  console.log('📍 Endpoints:');
  console.log('  - GET  /health');
  console.log('  - POST /api/payment/initiate');
  console.log('  - POST /api/webhook/pabbly');
  console.log('  - GET  /api/payment/status/:transactionId');
  console.log('  - GET  /api/payment/subscription/:userId');
  console.log('');
  console.log('🔐 Pabbly Credentials:');
  console.log('  - Token: ' + (process.env.PABBLY_TOKEN ? '✓ Configured' : '✗ Not configured'));
  console.log('  - Webhook Key: ' + (process.env.PABBLY_WEBHOOK_KEY ? '✓ Configured' : '✗ Not configured'));
  console.log('');
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('📴 SIGTERM received, shutting down gracefully');
  process.exit(0);
});

module.exports = app;
