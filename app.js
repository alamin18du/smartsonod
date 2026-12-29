const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const certificateRoutes = require('./routes/certificates');
const paymentRoutes = require('./routes/payments');
const adminRoutes = require('./routes/admin');

const app = express();

// ফ্রন্টএন্ড ও API একই ডোমেইনে; অন্য অরিজিন শুধু CLIENT_URL হলে অনুমোদিত
app.use(cors({ origin: process.env.CLIENT_URL || false }));
app.use(express.json({ limit: '1mb' }));

// সার্ভারলেস ফাংশনে সংযোগটি পুনঃব্যবহার করা হয়
let connection = null;
const connectDatabase = () => {
  if (!connection) {
    connection = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
      .catch((err) => {
        connection = null;
        throw err;
      });
  }
  return connection;
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'SmartSonod সেবা সক্রিয়' });
});

app.use('/api', async (req, res, next) => {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    return res.status(503).json({ error: 'সেবাটি এখনো চালু হয়নি' });
  }
  try {
    await connectDatabase();
    next();
  } catch (err) {
    console.error('MongoDB সংযোগ ব্যর্থ:', err.message);
    res.status(503).json({ error: 'ডেটাবেস সংযোগ ব্যর্থ' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'সার্ভার ত্রুটি' });
});

module.exports = app;
