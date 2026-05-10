const express = require('express');
const router = express.Router();
const partnerController = require('../controllers/partnerController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', partnerController.createPartner);
router.get('/', authMiddleware, partnerController.getPartners);
router.patch('/:id', authMiddleware, partnerController.updatePartner);

module.exports = router;
