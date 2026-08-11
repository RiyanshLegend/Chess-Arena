/**
 * Chess Arena Backend - Payment & Subscription Verification Server
 */
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const Razorpay = require('razorpay');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// =========================================================================
// API KEY CONFIGURATION (SANDBOX / TEST MODE)
// Configure your production keys in a .env file:
// RAZORPAY_KEY_ID=rzp_test_YourTestKeyIdHere
// RAZORPAY_KEY_SECRET=YourTestKeySecretHere
// =========================================================================
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_YOUR_KEY_ID_HERE';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'YOUR_KEY_SECRET_HERE';

// Initialize Razorpay SDK
const razorpay = new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET
});

// Price Matrix in INR (Razorpay expects subunit values: 1 INR = 100 paise)
const PLAN_PRICES = {
    PRO: { amount: 9900, currency: 'INR' },    // ₹99.00
    ELITE: { amount: 24900, currency: 'INR' }  // ₹249.00
};

// In-Memory Database for subscriber records (Replace with MongoDB / Postgres in production)
const userSubscriptions = {
    'usr_chess_101': {
        userId: 'usr_chess_101',
        plan: 'FREE',
        renewalDate: null,
        updatedAt: new Date()
    }
};

/**
 * 1. GET User Subscription Details
 */
app.get('/api/subscription/:userId', (req, res) => {
    const { userId } = req.params;
    const sub = userSubscriptions[userId] || { userId, plan: 'FREE', renewalDate: null };
    res.json(sub);
});

/**
 * 2. POST /api/create-payment-order
 * Creates a legitimate order via Razorpay API server-side
 */
app.post('/api/create-payment-order', async (req, res) => {
    try {
        const { userId, planType } = req.body;

        if (!PLAN_PRICES[planType]) {
            return res.status(400).json({ error: 'Invalid subscription plan type' });
        }

        const plan = PLAN_PRICES[planType];

        const options = {
            amount: plan.amount,
            currency: plan.currency,
            receipt: `rcpt_${userId}_${Date.now()}`,
            notes: {
                userId: userId,
                planType: planType
            }
        };

        const order = await razorpay.orders.create(options);

        // Return order ID and PUBLIC key to frontend
        res.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            razorpayKeyId: RAZORPAY_KEY_ID
        });

    } catch (error) {
        console.error('Razorpay Order Creation Error:', error);
        res.status(500).json({ error: 'Failed to create payment order', details: error.message });
    }
});

/**
 * 3. POST /api/verify-payment
 * Verifies Razorpay HMAC SHA256 signature to guarantee payment authenticity
 */
app.post('/api/verify-payment', (req, res) => {
    try {
        const { userId, planType, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ success: false, message: 'Missing payment signature parameters' });
        }

        // Generate HMAC SHA256 digest using secret key
        const generatedSignature = crypto
            .createHmac('sha256', RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex');

        // Cryptographic verification check
        if (generatedSignature !== razorpay_signature) {
            console.warn(`[ALERT] Invalid Payment Signature for User: ${userId}`);
            return res.status(400).json({ success: false, message: 'Invalid payment signature. Verification failed.' });
        }

        // Calculate 30-day renewal date
        const renewalDate = new Date();
        renewalDate.setDate(renewalDate.getDate() + 30);

        // PERSIST VERIFIED SUBSCRIPTION
        userSubscriptions[userId] = {
            userId,
            plan: planType,
            renewalDate: renewalDate.toISOString(),
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            updatedAt: new Date()
        };

        console.log(`[SUCCESS] Subscription upgraded: User ${userId} -> ${planType}`);

        res.json({
            success: true,
            message: 'Payment verified and subscription activated',
            subscription: userSubscriptions[userId]
        });

    } catch (error) {
        console.error('Payment Verification Server Error:', error);
        res.status(500).json({ success: false, message: 'Server verification error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Chess Arena Payment Server running on port ${PORT}`);
    console.log(`Configured Razorpay Key ID: ${RAZORPAY_KEY_ID}`);
});
