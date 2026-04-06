const db = require('../config/db');
const Order = require('../models/Order');
const { createMomoPayment } = require('../config/momo');

const FIXED_DEPOSIT = 50000000;

const paymentController = {
  createPayment: async (req, res) => {
    try {
      const {
        items,
        full_name,
        phone_number,
        address,
        paymentMethod,
      } = req.body;

      const buyer_id = req.user?.id;

      if (!buyer_id) {
        return res.status(401).json({ message: 'Bạn chưa đăng nhập' });
      }

      if (
        !Array.isArray(items) ||
        items.length === 0 ||
        !full_name ||
        !phone_number ||
        !address ||
        !paymentMethod
      ) {
        return res.status(400).json({ message: 'Thiếu thông tin thanh toán' });
      }

      const allowedMethods = ['zalopay', 'momo'];
      if (!allowedMethods.includes(paymentMethod)) {
        return res.status(400).json({ message: 'Phương thức thanh toán không hợp lệ' });
      }

      const carIds = items.map((item) => Number(item.car_id)).filter(Boolean);
      const placeholders = carIds.map(() => '?').join(',');

      const [cars] = await db.query(
        `SELECT id, price, brand, model_name FROM Cars WHERE id IN (${placeholders})`,
        carIds
      );

      if (!cars.length || cars.length !== carIds.length) {
        return res.status(400).json({ message: 'Có xe không tồn tại hoặc đã bị xóa' });
      }

      const total_amount = cars.reduce((sum, car) => sum + Number(car.price || 0), 0);
      const deposit_amount = Math.min(FIXED_DEPOSIT, total_amount);
      const remaining_amount = total_amount - deposit_amount;

      const normalizedItems = cars.map((car) => ({
        car_id: car.id,
        price: car.price,
        brand: car.brand,
        model_name: car.model_name,
      }));

      const orderId = await Order.create({
        buyer_id,
        items: normalizedItems,
        total_amount,
        deposit_amount,
        remaining_amount,
        full_name,
        phone_number,
        address,
        paymentMethod,
        paymentType: 'deposit_fixed_50m',
        order_status: paymentMethod === 'cash' ? 'processing' : 'pending',
      });

      console.log(`>>> Đã tạo đơn hàng ID: ${orderId} - Phương thức: ${paymentMethod}`);

      if (paymentMethod === 'cash') {
        return res.json({
          success: true,
          paymentMethod: 'cash',
          orderId,
          message: 'Đã tạo đơn hàng thành công.',
        });
      }

      if (paymentMethod === 'zalopay') {
        const payUrl = `http://localhost:3000/fake-zalopay-gateway?orderId=${orderId}&amount=${deposit_amount}`;

        return res.json({
          success: true,
          paymentMethod: 'zalopay',
          orderId,
          payUrl,
        });
      }

      if (paymentMethod === 'momo') {
        const momoResult = await createMomoPayment(deposit_amount, orderId, {
          buyer_id,
        });

        return res.json({
          success: true,
          paymentMethod: 'momo',
          orderId,
          payUrl: momoResult.payUrl,
          qrCodeUrl: momoResult.qrCodeUrl,
          requestId: momoResult.requestId,
          fakeOrderCode: momoResult.orderId,
        });
      }

      return res.status(400).json({ message: 'Phương thức chưa được hỗ trợ' });
    } catch (error) {
      console.error('createPayment Controller Error:', error);
      return res.status(500).json({ message: 'Lỗi hệ thống khi tạo thanh toán' });
    }
  },

  updateFakePaymentResult: async (req, res) => {
    try {
      const { orderId, status } = req.body;

      if (!orderId || !status) {
        return res.status(400).json({ message: 'Thiếu orderId hoặc status' });
      }

      const validStatuses = ['success', 'failed'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: 'Status không hợp lệ' });
      }

      const paymentStatus = status === 'success' ? 'paid' : 'failed';
      const transactionId = `FAKE_TXN_${Date.now()}_${orderId}`;

      await Order.updatePaymentStatus(orderId, transactionId, paymentStatus);

      return res.json({
        success: true,
        orderId,
        paymentStatus,
      });
    } catch (error) {
      console.error('updateFakePaymentResult Error:', error);
      return res.status(500).json({ message: 'Không thể cập nhật trạng thái thanh toán' });
    }
  },

  checkStatus: async (req, res) => {
    try {
      const order = await Order.getById(req.params.orderId);

      if (!order) {
        return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
      }

      if (order.buyer_id !== req.user.id) {
        return res.status(403).json({ message: 'Bạn không có quyền xem đơn hàng này' });
      }

      return res.json({
        success: true,
        orderId: order.id,
        paymentStatus: order.paymentStatus,
        orderStatus: order.order_status,
      });
    } catch (error) {
      console.error('checkStatus Error:', error);
      return res.status(500).json({ message: 'Không thể kiểm tra trạng thái đơn hàng' });
    }
  },
};

module.exports = paymentController;