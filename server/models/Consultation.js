const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    country: { type: String, trim: true },
    immigrationType: {
      type: String,
      enum: ['Express Entry', 'Family Sponsorship', 'Study Permit', 'Work Permit', 'Business Immigration', 'Other'],
      default: 'Other',
    },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Consultation', consultationSchema);
