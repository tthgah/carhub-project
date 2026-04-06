// backend/src/routes/paymentRoutes.js

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// 1. Route tạo thanh toán (Dùng cho Frontend gọi lên)
// Cần protect để lấy thông tin user đăng nhập
router.post('/create', protect, paymentController.createPayment);

// 2. Route nhận kết quả từ MoMo (IPN - Instant Payment Notification)
// MoMo sẽ gọi POST vào đây. 
// LƯU Ý: Nếu bạn dùng bodyParser.json() ở server.js, hãy đảm bảo nó không chặn request từ MoMo.
router.post('/callback', paymentController.handlePaymentCallback);

// 3. (Tùy chọn) Route kiểm tra trạng thái đơn hàng thủ công
// Đôi khi Callback bị chậm, người dùng nhấn "Kiểm tra" trên giao diện thì dùng cái này.
// router.get('/status/:orderId', protect, paymentController.checkStatus);

module.exports = router;