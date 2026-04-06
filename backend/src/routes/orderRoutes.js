const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
// const { isAdmin } = require('../middleware/roleMiddleware'); // nếu bạn có

router.post('/', protect, orderController.createOrder);
router.get('/my-orders', protect, orderController.getMyOrders);
router.get('/seller/all', protect, orderController.getSellerOrders);
router.get('/admin/all', protect, orderController.getAllOrdersForAdmin); 
router.put('/:id/status', protect, orderController.updateOrderStatus);

module.exports = router;