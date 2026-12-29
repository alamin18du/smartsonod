const express = require('express');
const Certificate = require('../models/Certificate');
const Payment = require('../models/Payment');
const User = require('../models/User');
const FEES = require('../fees');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all certificates (admin only)
router.get('/certificates', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const certificates = await Certificate.find()
      .populate('userId', 'fullName email phone')
      .sort({ createdAt: -1 });
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ error: 'ডেটা আনতে ব্যর্থ' });
  }
});

// Approve certificate
router.put('/certificate/:id/approve', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { notes } = req.body;
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      {
        status: 'অনুমোদিত',
        approvedBy: req.user.id,
        approvalDate: new Date(),
        notes
      },
      { new: true }
    );

    res.json({ message: 'অনুমোদিত', certificate });
  } catch (error) {
    res.status(500).json({ error: 'অনুমোদন ব্যর্থ' });
  }
});

// Reject certificate
router.put('/certificate/:id/reject', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { notes } = req.body;
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      {
        status: 'বাতিল করা হয়েছে',
        notes
      },
      { new: true }
    );

    res.json({ message: 'বাতিল করা হয়েছে', certificate });
  } catch (error) {
    res.status(500).json({ error: 'বাতিল ব্যর্থ' });
  }
});

// Record fee received at the union parishad office
router.put('/certificate/:id/mark-paid', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const receiptNumber = String(req.body.receiptNumber || '').trim();
    if (!receiptNumber) {
      return res.status(400).json({ error: 'রসিদ নম্বর প্রয়োজন' });
    }

    const certificate = await Certificate.findById(req.params.id);
    if (!certificate) {
      return res.status(404).json({ error: 'সনদ পাওয়া যায় না' });
    }
    if (certificate.status === 'বাতিল করা হয়েছে') {
      return res.status(400).json({ error: 'আবেদনটি বাতিল করা হয়েছে' });
    }
    if (certificate.paymentStatus === 'সম্পন্ন') {
      return res.status(400).json({ error: 'ফি ইতিমধ্যে জমা হয়েছে' });
    }

    const amount = certificate.paymentAmount ?? FEES[certificate.certificateType];
    const payment = await Payment.create({
      userId: certificate.userId,
      certificateId: certificate._id,
      amount,
      paymentMethod: 'পরিষদে জমা',
      receiptNumber,
      receivedBy: req.user.id,
      status: 'সফল',
      completedAt: new Date()
    });

    certificate.paymentStatus = 'সম্পন্ন';
    certificate.paymentAmount = amount;
    certificate.paymentId = payment.id;
    await certificate.save();

    res.json({ message: 'ফি জমা হয়েছে', certificate });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'এই রসিদ নম্বর আগে ব্যবহার করা হয়েছে' });
    }
    res.status(500).json({ error: 'ফি সংরক্ষণ ব্যর্থ' });
  }
});

// Get dashboard stats
router.get('/stats', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCertificates = await Certificate.countDocuments();
    const pendingCertificates = await Certificate.countDocuments({ status: 'আবেদন' });
    const approvedCertificates = await Certificate.countDocuments({ status: 'অনুমোদিত' });

    res.json({
      totalUsers,
      totalCertificates,
      pendingCertificates,
      approvedCertificates
    });
  } catch (error) {
    res.status(500).json({ error: 'পরিসংখ্যান আনতে ব্যর্থ' });
  }
});

module.exports = router;
