const Consultation = require('../models/Consultation');

const bookConsultation = async (req, res) => {
  try {
    const { fullName, email, phone, country, immigrationType, notes } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ success: false, message: 'Full name and email are required.' });
    }

    const consultation = await Consultation.create({ fullName, email, phone, country, immigrationType, notes });
    res.status(201).json({ success: true, message: 'Consultation booked! Our experts will reach you soon.', data: consultation });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
};

const getConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find().sort({ createdAt: -1 });
    res.json({ success: true, data: consultations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { bookConsultation, getConsultations };
