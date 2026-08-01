const Contact = require('../models/Contact');

const submitContact = async (req, res) => {
  try {
    const { fullName, email, phone, country, message } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ success: false, message: 'Full name and email are required.' });
    }

    const contact = await Contact.create({ fullName, email, phone, country, message });
    res.status(201).json({ success: true, message: 'Message received! We will contact you shortly.', data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
};

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { submitContact, getContacts };
