const connectDB = require('./_db');
const Contact   = require('../server/models/Contact');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  await connectDB();

  if (req.method === 'POST') {
    const { fullName, email, phone, country, message } = req.body;
    if (!fullName || !email) {
      return res.status(400).json({ success: false, message: 'Full name and email are required.' });
    }
    const doc = await Contact.create({ fullName, email, phone, country, message });
    return res.status(201).json({ success: true, message: 'Message received! We will contact you soon.', id: doc._id });
  }

  if (req.method === 'GET') {
    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(100);
    return res.status(200).json({ success: true, data: contacts });
  }

  res.status(405).json({ success: false, message: 'Method not allowed.' });
};
