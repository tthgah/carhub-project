const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// ================= CREATE PAYMENT =================
// Tạo đơn + tạo link thanh toán MoMo
router.post('/create', protect, paymentController.createPayment);

// ================= MOMO RETURN =================
// Redirect từ MoMo về frontend/backend
// Không cần protect vì MoMo gọi
router.get('/momo/return', paymentController.momoReturn);

// ================= MOMO IPN =================
// MoMo gọi server để báo kết quả thanh toán
// KHÔNG dùng protect
router.post('/momo/ipn', paymentController.momoIpn);

// ================= CHECK STATUS =================
router.get('/status/:orderId', protect, paymentController.checkStatus);


module.exports = router;