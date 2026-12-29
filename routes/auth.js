const express = require('express');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Register
router.post('/register', [
  body('fullName').isString().notEmpty().withMessage('নাম প্রয়োজন'),
  body('email').isString().isEmail().withMessage('বৈধ ইমেইল প্রয়োজন'),
  body('phone').isString().notEmpty().withMessage('ফোন নম্বর প্রয়োজন'),
  body('password').isString().isLength({ min: 6 }).withMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে'),
  body('nid').isString().notEmpty().withMessage('জাতীয় পরিচয়পত্র নম্বর প্রয়োজন')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, email, phone, password, nid } = req.body;

    // Check if user exists
    let user = await User.findOne({ $or: [{ email: email.toLowerCase() }, { nid }] });
    if (user) {
      return res.status(400).json({ error: 'ব্যবহারকারী ইতিমধ্যে বিদ্যমান' });
    }

    // Create user
    user = new User({ fullName, email, phone, password, nid });
    await user.save();

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'নিবন্ধন সফল',
      token,
      user: { id: user._id, fullName, email }
    });
  } catch (error) {
    res.status(500).json({ error: 'নিবন্ধন ব্যর্থ' });
  }
});

// Login
router.post('/login', [
  body('email').isString().isEmail(),
  body('password').isString().notEmpty()
], async (req, res) => {
  try {
    if (!validationResult(req).isEmpty()) {
      return res.status(400).json({ error: 'অবৈধ ইমেইল বা পাসওয়ার্ড' });
    }

    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !await user.comparePassword(password)) {
      return res.status(401).json({ error: 'অবৈধ ইমেইল বা পাসওয়ার্ড' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'লগইন সফল',
      token,
      user: { id: user._id, fullName: user.fullName, email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ error: 'লগইন ব্যর্থ' });
  }
});

module.exports = router;
