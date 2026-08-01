const connectDB     = require('./_db');
const Consultation  = require('../server/models/Consultation');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  await connectDB();

  if (req.method === 'POST') {
    const { fullName, email, phone, country, immigrationType, notes } = req.body;
    if (!fullName || !email) {
      return res.status(400).json({ success: false, message: 'Full name and email are required.' });
    }
    const doc = await Consultation.create({ fullName, email, phone, country, immigrationType, notes });
    return res.status(201).json({ success: true, message: 'Consultation booked! Our expert will reach you within 24 hours.', id: doc._id });
  }

  if (req.method === 'GET') {
    const consultations = await Consultation.find().sort({ createdAt: -1 }).limit(100);
    return res.status(200).json({ success: true, data: consultations });
  }

  res.status(405).json({ success: false, message: 'Method not allowed.' });
};
