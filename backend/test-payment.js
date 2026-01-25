#!/usr/bin/env node

/**
 * BannerCraft Payment Integration Test Suite
 * Run with: node test-payment.js
 */

const http = require('http');

// Configuration
const API_URL = 'http://localhost:3000';
const TESTS = [];
let passedTests = 0;
let failedTests = 0;

// Color output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  bold: '\x1b[1m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function httpRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            body: data ? JSON.parse(data) : null,
            headers: res.headers,
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            body: data,
            headers: res.headers,
          });
        }
      });
    });

    req.on('error', (e) => {
      reject(e);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

// Test functions
async function testHealthCheck() {
  try {
    const response = await httpRequest('GET', '/health');

    if (response.status === 200 && response.body.status === 'OK') {
      log('✅ Health Check', 'green');
      passedTests++;
      return true;
    } else {
      log('❌ Health Check - Expected status 200, got ' + response.status, 'red');
      failedTests++;
      return false;
    }
  } catch (error) {
    log(`❌ Health Check - ${error.message}`, 'red');
    failedTests++;
    return false;
  }
}

async function testPaymentInitiation() {
  try {
    const response = await httpRequest('POST', '/api/payment/initiate', {
      planId: 'starter',
      email: 'test@example.com',
      userId: 'user123',
      amount: 500,
      currency: 'FCFA',
    });

    if (response.status === 200 && response.body.success) {
      log('✅ Payment Initiation', 'green');
      passedTests++;
      return response.body.transactionId;
    } else {
      log(
        `❌ Payment Initiation - ${response.body?.message || 'Unknown error'}`,
        'red'
      );
      failedTests++;
      return null;
    }
  } catch (error) {
    log(`❌ Payment Initiation - ${error.message}`, 'red');
    failedTests++;
    return null;
  }
}

async function testPaymentStatus(transactionId) {
  if (!transactionId) {
    log('⏭️  Skipping Payment Status (no transactionId)', 'yellow');
    return;
  }

  try {
    const response = await httpRequest('GET', `/api/payment/status/${transactionId}`);

    if (response.status === 200 && response.body.success) {
      log('✅ Payment Status Check', 'green');
      passedTests++;
      return true;
    } else {
      log(`❌ Payment Status - ${response.body?.message || 'Unknown error'}`, 'red');
      failedTests++;
      return false;
    }
  } catch (error) {
    log(`❌ Payment Status - ${error.message}`, 'red');
    failedTests++;
    return false;
  }
}

async function testWebhook() {
  try {
    const response = await httpRequest('POST', '/api/webhook/pabbly', {
      event: 'payment.success',
      data: {
        transactionId: 'txn_test_' + Date.now(),
        amount: 500,
        currency: 'FCFA',
        planId: 'starter',
      },
    });

    if (response.status === 200) {
      log('✅ Webhook Handler', 'green');
      passedTests++;
      return true;
    } else {
      log(`❌ Webhook Handler - Status ${response.status}`, 'red');
      failedTests++;
      return false;
    }
  } catch (error) {
    log(`❌ Webhook Handler - ${error.message}`, 'red');
    failedTests++;
    return false;
  }
}

async function testInvalidEmail() {
  try {
    const response = await httpRequest('POST', '/api/payment/initiate', {
      planId: 'starter',
      email: 'invalid-email',
      amount: 500,
      currency: 'FCFA',
    });

    if (response.status !== 200 || !response.body.success) {
      log('✅ Invalid Email Validation', 'green');
      passedTests++;
      return true;
    } else {
      log('❌ Invalid Email Validation - Should have failed', 'red');
      failedTests++;
      return false;
    }
  } catch (error) {
    log(`❌ Invalid Email Validation - ${error.message}`, 'red');
    failedTests++;
    return false;
  }
}

async function testMissingFields() {
  try {
    const response = await httpRequest('POST', '/api/payment/initiate', {
      planId: 'starter',
      // missing email
    });

    if (response.status !== 200 || !response.body.success) {
      log('✅ Missing Fields Validation', 'green');
      passedTests++;
      return true;
    } else {
      log('❌ Missing Fields Validation - Should have failed', 'red');
      failedTests++;
      return false;
    }
  } catch (error) {
    log(`❌ Missing Fields Validation - ${error.message}`, 'red');
    failedTests++;
    return false;
  }
}

async function testCORS() {
  try {
    const response = await httpRequest('GET', '/health');

    if (response.headers['access-control-allow-origin']) {
      log('✅ CORS Configuration', 'green');
      passedTests++;
      return true;
    } else {
      log('⚠️  CORS Configuration - Header not found (might be OK)', 'yellow');
      return true;
    }
  } catch (error) {
    log(`❌ CORS Configuration - ${error.message}`, 'red');
    failedTests++;
    return false;
  }
}

// Main test runner
async function runAllTests() {
  log('\n╔═══════════════════════════════════════════════════════╗', 'bold');
  log('║  BannerCraft Payment Integration Test Suite          ║', 'bold');
  log('╚═══════════════════════════════════════════════════════╝\n', 'bold');

  log(`📍 Testing API at: ${API_URL}\n`, 'blue');

  // Run tests in sequence
  log('Running tests...\n', 'blue');

  await testHealthCheck();
  const transactionId = await testPaymentInitiation();
  await testPaymentStatus(transactionId);
  await testWebhook();
  await testInvalidEmail();
  await testMissingFields();
  await testCORS();

  // Summary
  log('\n' + '═'.repeat(57), 'bold');
  log('Test Results Summary', 'bold');
  log('═'.repeat(57), 'bold');

  const total = passedTests + failedTests;
  const percentage = total > 0 ? Math.round((passedTests / total) * 100) : 0;

  log(`\n✅ Passed:  ${passedTests}`, 'green');
  log(`❌ Failed:  ${failedTests}`, failedTests > 0 ? 'red' : 'green');
  log(`📊 Total:   ${total}`);
  log(`📈 Success: ${percentage}%\n`);

  if (failedTests === 0) {
    log('🎉 All tests passed! Payment integration is working correctly.', 'green');
  } else {
    log(`⚠️  ${failedTests} test(s) failed. Please check the errors above.`, 'yellow');
  }

  log('\n' + '═'.repeat(57) + '\n', 'bold');

  // Exit code
  process.exit(failedTests > 0 ? 1 : 0);
}

// Check if backend is running
async function checkBackendRunning() {
  try {
    await httpRequest('GET', '/health');
    return true;
  } catch (error) {
    return false;
  }
}

// Start tests
async function main() {
  const isRunning = await checkBackendRunning();

  if (!isRunning) {
    log('\n❌ Backend server is not running!', 'red');
    log('\nTo start the backend, run:', 'yellow');
    log('  cd backend');
    log('  npm run dev\n', 'yellow');
    process.exit(1);
  }

  await runAllTests();
}

main().catch((error) => {
  log(`\n❌ Fatal error: ${error.message}`, 'red');
  process.exit(1);
});
