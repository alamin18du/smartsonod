const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  certificateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Certificate', required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'BDT' },
  paymentMethod: {
    type: String,
    enum: ['স্ট্রাইপ', 'বিকাশ', 'নগদ', 'রকেট'],
    required: true
  },
  transactionId: { type: String, unique: true },
  status: {
    type: String,
    enum: ['অপেক্ষা', 'সফল', 'ব্যর্থ', 'রিফান্ড করা হয়েছে'],
    default: 'অপেক্ষা'
  },
  paymentDetails: {
    cardLast4: String,
    bankName: String,
    reference: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  completedAt: Date
});

module.exports = mongoose.model('Payment', paymentSchema);
