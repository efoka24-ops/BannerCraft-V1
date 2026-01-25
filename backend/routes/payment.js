/**
 * Backend Payment Routes - CamPay Integration
 * This handles payment processing and webhooks from CamPay
 * CamPay is a mobile money payment gateway for MTN & Orange in Cameroon
 */

const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// CamPay credentials (from .env)
const CAMPAY_API_BASE = process.env.CAMPAY_API_BASE || 'https://demo.campay.net/api';
const CAMPAY_USERNAME = process.env.CAMPAY_USERNAME;
const CAMPAY_PASSWORD = process.env.CAMPAY_PASSWORD;
const CAMPAY_WEBHOOK_KEY = process.env.CAMPAY_WEBHOOK_KEY;
const CAMPAY_CALLBACK_URL = process.env.CAMPAY_CALLBACK_URL || 'http://localhost:3000/api/payment/callback';

// Store transactions in memory (replace with database in production)
const transactions = new Map();
const userSubscriptions = new Map();

// Helper: Get operations for a plan
const getOperationsForPlan = (plan) => {
  const operations = {
    free: 2,
    starter: 3,
    pro: 4,
    unlimited: 999999,
  };
  return operations[plan] || 2;
};

// Helper: Get CamPay access token
async function getCamPayToken() {
  try {
    const response = await fetch(`${CAMPAY_API_BASE}/token/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: CAMPAY_USERNAME,
        password: CAMPAY_PASSWORD,
      }),
    });

    if (!response.ok) {
      throw new Error(`CamPay token error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.token;
  } catch (error) {
    console.error('❌ CamPay token error:', error);
    throw error;
  }
}

// Helper: Validate CamPay JWT signature
const validateCamPaySignature = (signature, payload) => {
  try {
    if (!CAMPAY_WEBHOOK_KEY) {
      console.warn('⚠️ CAMPAY_WEBHOOK_KEY not configured');
      return true; // Allow for development
    }

    jwt.verify(signature, CAMPAY_WEBHOOK_KEY);
    return true;
  } catch (error) {
    console.warn('⚠️ Invalid CamPay signature:', error.message);
    return false;
  }
};

// ============================================
// ENDPOINT 1: Initiate Payment
// ============================================
// POST /api/payment/initiate
// Body: { planId, email, phone, userId, amount }
// Response: { success, message, transactionId, reference }

router.post('/initiate', async (req, res) => {
  try {
    const { planId, email, phone, userId, amount } = req.body;

    // 1. Validate request
    if (!planId || !email || !phone || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: planId, email, phone, amount',
      });
    }

    // Validate phone format (should start with 237 for Cameroon)
    if (!phone.match(/^237\d{8,9}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number. Must start with 237 and have 8-9 digits after.',
      });
    }

    if (planId === 'free') {
      return res.status(400).json({
        success: false,
        message: 'Le plan gratuit ne nécessite pas de paiement',
      });
    }

    // 2. Validate amount matches plan
    const expectedAmounts = {
      starter: 500,
      pro: 1500,
      unlimited: 5000,
    };

    if (expectedAmounts[planId] !== amount) {
      return res.status(400).json({
        success: false,
        message: `Montant incorrect pour le plan ${planId}. Attendu: ${expectedAmounts[planId]} XAF`,
      });
    }

    // 3. Create transaction record
    const transactionId = `txn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const transaction = {
      transactionId,
      campayReference: null,
      userId: userId || `user-${Date.now()}`,
      email,
      phone,
      planId,
      amount,
      currency: 'XAF',
      status: 'pending',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 min expiry
    };

    transactions.set(transactionId, transaction);
    console.log('✅ Transaction created:', transactionId);

    // 4. Get CamPay token
    let accessToken;
    try {
      accessToken = await getCamPayToken();
    } catch (error) {
      console.error('❌ Failed to get CamPay token:', error);
      return res.status(500).json({
        success: false,
        message: 'Service de paiement temporairement indisponible',
      });
    }

    // 5. Create payment with CamPay
    const paymentPayload = {
      amount: String(amount), // CamPay requires amount as string
      currency: 'XAF',
      from: phone,
      description: `BannerCraft - Plan ${planId}`,
      external_reference: transactionId,
      external_user: userId || 'anonymous',
    };

    const paymentResponse = await fetch(`${CAMPAY_API_BASE}/collect/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${accessToken}`,
      },
      body: JSON.stringify(paymentPayload),
    });

    if (!paymentResponse.ok) {
      const errorData = await paymentResponse.json();
      console.error('❌ CamPay payment request failed:', errorData);
      return res.status(400).json({
        success: false,
        message: errorData.message || 'Erreur lors de la demande de paiement',
      });
    }

    const paymentData = await paymentResponse.json();
    transaction.campayReference = paymentData.reference;
    transactions.set(transactionId, transaction);

    console.log('✅ CamPay payment initiated:', paymentData.reference);

    res.json({
      success: true,
      message: 'Demande de paiement initiée. Veuillez autoriser le paiement sur votre téléphone.',
      transactionId,
      reference: paymentData.reference,
    });
  } catch (error) {
    console.error('❌ Payment initiation error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'initiation du paiement',
    });
  }
});

// ============================================
// ENDPOINT 2: Webhook/Callback - Payment Confirmation
// ============================================
// GET /api/payment/callback
// Called by: CamPay when payment is SUCCESSFUL or FAILED

router.get('/callback', async (req, res) => {
  try {
    console.log('🔔 CamPay callback received:', req.query);

    // CamPay sends: status, reference, amount, currency, operator, code, operator_reference, 
    // signature, endpoint, external_reference, external_user, extra_first_name, extra_last_name, 
    // extra_email, phone_number

    const {
      status,
      reference, // CamPay reference
      amount,
      currency,
      operator,
      code,
      operator_reference,
      signature,
      endpoint,
      external_reference, // Our transaction ID
      external_user,
      extra_email,
      phone_number,
    } = req.query;

    // 1. Validate signature
    if (!validateCamPaySignature(signature, req.query)) {
      console.warn('⚠️ Invalid CamPay signature');
      // In production, reject unsigned requests
      // return res.status(401).json({ error: 'Invalid signature' });
    }

    // 2. Validate required fields
    if (!status || !reference || !external_reference) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields in callback',
      });
    }

    // 3. Get transaction
    const transaction = transactions.get(external_reference);
    if (!transaction) {
      console.warn('⚠️ Transaction not found:', external_reference);
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    // 4. Check amount matches
    if (amount && parseInt(amount) !== transaction.amount) {
      return res.status(400).json({
        success: false,
        message: 'Amount mismatch',
      });
    }

    // 5. Handle different statuses
    if (status === 'SUCCESSFUL') {
      // ✅ Payment successful
      transaction.status = 'completed';
      transaction.campayReference = reference;
      transaction.operator = operator; // MTN or ORANGE
      transaction.operatorReference = operator_reference;
      transaction.completedAt = new Date().toISOString();

      // Update user subscription
      const subscription = {
        userId: transaction.userId,
        email: transaction.email || extra_email,
        phone: phone_number,
        plan: transaction.planId,
        operationsLimit: getOperationsForPlan(transaction.planId),
        operationsUsed: 0,
        isPremiumTemplates: transaction.planId !== 'free',
        isHighResExport: transaction.planId !== 'free' && transaction.planId !== 'starter',
        isWatermarkRemoved: transaction.planId === 'pro' || transaction.planId === 'unlimited',
        startedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };

      userSubscriptions.set(transaction.userId, subscription);
      console.log('✅ Subscription updated for:', transaction.userId);

      // Send confirmation email
      await sendConfirmationEmail(transaction.email, transaction.planId, transaction.amount);

      // Redirect to success page
      return res.redirect(
        `${process.env.FRONTEND_URL || 'http://localhost:3001'}/pricing?payment=success&transactionId=${external_reference}`
      );
    } else if (status === 'PENDING') {
      transaction.status = 'pending';
      return res.redirect(
        `${process.env.FRONTEND_URL || 'http://localhost:3001'}/pricing?payment=pending&transactionId=${external_reference}`
      );
    } else if (status === 'FAILED') {
      transaction.status = 'failed';
      transaction.failedAt = new Date().toISOString();
      console.warn('⚠️ Payment failed:', external_reference);

      return res.redirect(
        `${process.env.FRONTEND_URL || 'http://localhost:3001'}/pricing?payment=failed&transactionId=${external_reference}`
      );
    } else {
      return res.status(400).json({
        success: false,
        message: 'Unknown payment status',
      });
    }
  } catch (error) {
    console.error('❌ Callback processing error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du traitement du callback',
    });
  }
});

// ============================================
// ENDPOINT 3: Check Transaction Status
// ============================================
// GET /api/payment/status/:transactionId

router.get('/status/:transactionId', (req, res) => {
  try {
    const { transactionId } = req.params;
    const transaction = transactions.get(transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    res.json({
      success: true,
      transaction,
    });
  } catch (error) {
    console.error('❌ Status check error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la vérification du statut',
    });
  }
});

// ============================================
// ENDPOINT 4: Get User Subscription
// ============================================
// GET /api/payment/subscription/:userId

router.get('/subscription/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const subscription = userSubscriptions.get(userId);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found',
      });
    }

    res.json({
      success: true,
      subscription,
    });
  } catch (error) {
    console.error('❌ Subscription fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de l\'abonnement',
    });
  }
});

// ============================================
// Helper Functions
// ============================================

// ============================================
// Helper Functions
// ============================================

async function sendConfirmationEmail(email, planId, amount) {
  try {
    // Send confirmation email using your email service
    // Example with SendGrid (replace with your service)
    console.log(`📧 Sending confirmation email to: ${email} for plan ${planId} (${amount} XAF)`);

    // In production, implement with SendGrid/Mailgun/etc
    // await sendgrid.mail.send({
    //   to: email,
    //   from: 'noreply@bannercraft.com',
    //   subject: '✅ Paiement confirmé - BannerCraft',
    //   html: `
    //     <h1>Merci pour votre paiement!</h1>
    //     <p>Votre plan ${planId} a été activé.</p>
    //     <p>Montant: ${amount} XAF</p>
    //     <p><a href="https://bannercraft.com/editor">Commencer</a></p>
    //   `
    // });
  } catch (error) {
    console.error('❌ Email sending error:', error);
  }
}

module.exports = router;
