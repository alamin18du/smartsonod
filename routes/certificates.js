const express = require('express');
const Certificate = require('../models/Certificate');
const User = require('../models/User');
const FEES = require('../fees');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Apply for certificate
router.post('/apply', verifyToken, async (req, res) => {
  try {
    const { certificateType, data } = req.body;

    const certificate = new Certificate({
      userId: req.user.id,
      certificateType,
      data,
      paymentAmount: FEES[certificateType],
      certificateNumber: 'CERT-' + Date.now()
    });

    await certificate.save();

    res.status(201).json({
      message: 'আবেদন সফল',
      certificate
    });
  } catch (error) {
    res.status(500).json({ error: 'আবেদন ব্যর্থ' });
  }
});

// Get user certificates
router.get('/my-certificates', verifyToken, async (req, res) => {
  try {
    const certificates = await Certificate.find({ userId: req.user.id });
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ error: 'ডেটা আনতে ব্যর্থ' });
  }
});

// Get certificate by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id).populate('userId', 'fullName email');
    if (!certificate) {
      return res.status(404).json({ error: 'সনদ পাওয়া যায় না' });
    }

    // শুধু আবেদনকারী নিজে বা প্রশাসক দেখতে পারবেন
    const ownerId = String(certificate.userId?._id);
    if (ownerId !== req.user.id) {
      const viewer = await User.findById(req.user.id);
      if (viewer?.role !== 'admin') {
        return res.status(404).json({ error: 'সনদ পাওয়া যায় না' });
      }
    }
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ error: 'ত্রুটি' });
  }
});

module.exports = router;
