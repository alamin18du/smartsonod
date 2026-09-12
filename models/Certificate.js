const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  certificateType: {
    type: String,
    enum: ['জন্ম', 'মৃত্যু', 'বিবাহ', 'শিক্ষাগত', 'চরিত্র'],
    required: true
  },
  status: {
    type: String,
    enum: ['আবেদন', 'অনুমোদিত', 'অনুমোদিত', 'প্রস্তুত', 'সরবরাহ করা হয়েছে', 'বাতিল করা হয়েছে'],
    default: 'আবেদন'
  },
  certificateNumber: { type: String, unique: true },
  issueDate: Date,
  expiryDate: Date,
  data: {
    fullName: String,
    fatherName: String,
    motherName: String,
    dateOfEvent: Date,
    registrationNumber: String,
    registrationDate: Date,
    location: String,
    additionalInfo: String
  },
  documents: [
    {
      name: String,
      url: String,
      uploadDate: { type: Date, default: Date.now }
    }
  ],
  paymentStatus: {
    type: String,
    enum: ['অপেক্ষা', 'সম্পন্ন', 'রিফান্ড করা হয়েছে'],
    default: 'অপেক্ষা'
  },
  paymentAmount: Number,
  paymentId: String,
  notes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvalDate: Date
});

module.exports = mongoose.model('Certificate', certificateSchema);
