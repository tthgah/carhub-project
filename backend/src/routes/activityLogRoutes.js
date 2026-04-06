const express = require('express');
const router = express.Router();
const activityLogController = require('../controllers/activityLogController');
const { protect } = require('../middleware/authMiddleware');

// Admin xem toàn bộ log
router.get(
    '/admin',
    protect,
    activityLogController.getAllLogsForAdmin
);

// Seller xem log của mình
router.get(
    '/seller',
    protect,
    activityLogController.getMyLogsForSeller
);

// Xem chi tiết 1 log
router.get(
    '/:id',
    protect,
    activityLogController.getLogDetail
);

module.exports = router;