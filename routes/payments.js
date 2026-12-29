const express = require('express');
const Stripe = require('stripe');
const Payment = require('../models/Payment');
const Certificate = require('../models/Certificate');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

const CERTIFICATE_PRICES = {
  'জন্ম': 500,
  'মৃত্যু': 500,
  'বিবাহ': 600,
  'শিক্ষাগত': 400,
  'চরিত্র': 300
};

// key না থাকলে অনলাইন পেমেন্ট বন্ধ থাকে
router.use((req, res, next) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(503).json({ error: 'অনলাইন পেমেন্ট এখনো চালু হয়নি' });
  }
  req.stripe = Stripe(process.env.STRIPE_SECRET_KEY);
  next();
});

const findOwnCertificate = (req) =>
  Certificate.findOne({ _id: String(req.body.certificateId), userId: req.user.id });

// Create payment intent
router.post('/create-payment-intent', verifyToken, async (req, res) => {
  try {
    const certificate = await findOwnCertificate(req);

    if (!certificate) {
      return res.status(404).json({ error: 'সনদ পাওয়া যায় না' });
    }
    if (certificate.paymentStatus === 'সম্পন্ন') {
      return res.status(400).json({ error: 'পেমেন্ট ইতিমধ্যে সম্পন্ন' });
    }

    const paymentIntent = await req.stripe.paymentIntents.create({
      amount: CERTIFICATE_PRICES[certificate.certificateType] * 100,
      currency: 'bdt',
      metadata: { certificateId: certificate.id }
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: 'পেমেন্ট তৈরি ব্যর্থ' });
  }
});

// Confirm payment
router.post('/confirm-payment', verifyToken, async (req, res) => {
  try {
    const certificate = await findOwnCertificate(req);

    if (!certificate) {
      return res.status(404).json({ error: 'সনদ পাওয়া যায় না' });
    }

    // ব্রাউজারের কথায় নয়, Stripe থেকে যাচাই করা হয়
    const intent = await req.stripe.paymentIntents.retrieve(String(req.body.paymentId));
    const amount = CERTIFICATE_PRICES[certificate.certificateType];
    const isPaid =
      intent.status === 'succeeded' &&
      intent.currency === 'bdt' &&
      intent.amount_received === amount * 100 &&
      intent.metadata.certificateId === certificate.id;

    if (!isPaid) {
      return res.status(400).json({ error: 'পেমেন্ট যাচাই করা যায়নি' });
    }

    const payment = new Payment({
      userId: req.user.id,
      certificateId: certificate._id,
      amount,
      paymentMethod: 'স্ট্রাইপ',
      transactionId: intent.id,
      status: 'সফল',
      completedAt: new Date()
    });

    await payment.save();

    // সনদ অনুমোদন শুধু প্রশাসক করেন; পেমেন্টে স্ট্যাটাস বদলায় না
    certificate.paymentStatus = 'সম্পন্ন';
    certificate.paymentAmount = amount;
    certificate.paymentId = intent.id;
    await certificate.save();

    res.json({ message: 'পেমেন্ট সফল', payment });
  } catch (error) {
    res.status(500).json({ error: 'পেমেন্ট সংরক্ষণ ব্যর্থ' });
  }
});

module.exports = router;
