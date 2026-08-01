const express = require('express');
const router = express.Router();
const { bookConsultation, getConsultations } = require('../controllers/consultationController');

router.post('/', bookConsultation);
router.get('/', getConsultations);

module.exports = router;
