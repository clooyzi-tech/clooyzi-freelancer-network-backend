const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/login', adminController.loginAdmin);
router.get('/me', authMiddleware, adminController.getMe);

module.exports = router;
