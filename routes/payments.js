const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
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

// Create payment intent
router.post('/create-payment-intent', verifyToken, async (req, res) => {
  try {
    const { certificateId } = req.body;
    const certificate = await Certificate.findById(certificateId);

    if (!certificate) {
      return res.status(404).json({ error: 'সনদ পাওয়া যায় না' });
    }

    const amount = CERTIFICATE_PRICES[certificate.certificateType];

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: 'usd',
      metadata: { certificateId: certificateId.toString() }
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: 'পেমেন্ট তৈরি ব্যর্থ' });
  }
});

// Confirm payment
router.post('/confirm-payment', verifyToken, async (req, res) => {
  try {
    const { certificateId, paymentId, paymentMethod } = req.body;
    const certificate = await Certificate.findById(certificateId);
    const amount = CERTIFICATE_PRICES[certificate.certificateType];

    const payment = new Payment({
      userId: req.user.id,
      certificateId,
      amount,
      paymentMethod,
      transactionId: paymentId,
      status: 'সফল'
    });

    await payment.save();
    certificate.paymentStatus = 'সম্পন্ন';
    certificate.status = 'অনুমোদিত';
    await certificate.save();

    res.json({ message: 'পেমেন্ট সফল', payment });
  } catch (error) {
    res.status(500).json({ error: 'পেমেন্ট সংরক্ষণ ব্যর্থ' });
  }
});

module.exports = router;
