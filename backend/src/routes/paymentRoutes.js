const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/create', protect, paymentController.createPayment);
router.post('/fake-result', protect, paymentController.updateFakePaymentResult);
router.get('/status/:orderId', protect, paymentController.checkStatus);

module.exports = router;