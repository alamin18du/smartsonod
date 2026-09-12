const express = require('express');
const Certificate = require('../models/Certificate');
const User = require('../models/User');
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
