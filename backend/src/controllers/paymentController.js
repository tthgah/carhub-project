const db = require('../config/db');
const Order = require('../models/Order');
const { createMomoPayment } = require('../config/momo');

const FIXED_DEPOSIT = 50000000;

const paymentController = {
  // ================= CREATE PAYMENT =================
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

      const allowedMethods = ['momo'];
      if (!allowedMethods.includes(paymentMethod)) {
        return res.status(400).json({ message: 'Phương thức thanh toán không hợp lệ' });
      }

      const carIds = items.map((item) => Number(item.car_id)).filter(Boolean);

      if (!carIds.length) {
        return res.status(400).json({ message: 'Danh sách xe không hợp lệ' });
      }

      const placeholders = carIds.map(() => '?').join(',');

      const [cars] = await db.query(
        `SELECT id, price, brand, model_name FROM Cars WHERE id IN (${placeholders})`,
        carIds
      );

      if (!cars.length || cars.length !== carIds.length) {
        return res.status(400).json({ message: 'Có xe không tồn tại hoặc đã bị xóa' });
      }

      const total_amount = cars.reduce((sum, car) => sum + Number(car.price || 0), 0);

      // Cọc cố định cho cả đơn: 50 triệu, nhưng không vượt quá tổng tiền đơn
      const deposit_amount = Math.min(FIXED_DEPOSIT, total_amount);
      const remaining_amount = Math.max(total_amount - deposit_amount, 0);

      const normalizedItems = cars.map((car) => ({
        car_id: car.id,
        price: Number(car.price || 0),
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
        paymentMethod: 'momo',
        paymentType: 'deposit_fixed_50m_per_order',
        order_status: 'pending_payment',
      });

      console.log(`>>> Đã tạo đơn hàng ID: ${orderId} - Phương thức: momo`);

      const momoResult = await createMomoPayment(deposit_amount, orderId, {
        buyer_id,
        full_name,
        phone_number,
      });

      return res.json({
        success: true,
        paymentMethod: 'momo',
        orderId,
        amount: deposit_amount,
        payUrl: momoResult.payUrl,
        deeplink: momoResult.deeplink || null,
<<<<<<< HEAD
qrCodeUrl: momoResult.qrCodeUrl || null,
=======
        qrCodeUrl: momoResult.qrCodeUrl || null,
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
        requestId: momoResult.requestId || null,
        momoOrderId: momoResult.orderId || null,
        message: 'Tạo link thanh toán MoMo thành công',
      });
    } catch (error) {
      console.error('createPayment Controller Error:', error);
      return res.status(500).json({
        success: false,
        message: 'Lỗi hệ thống khi tạo thanh toán',
        error: error.message,
      });
    }
  },

  // ================= MOMO IPN =================
  // MoMo sẽ gọi vào đây để báo kết quả thanh toán
<<<<<<< HEAD

momoIpn: async (req, res) => {
  try {

    console.log('=== MOMO IPN HIT ===');
    console.log('IPN BODY:', req.body);
    
=======
momoIpn: async (req, res) => {
  try {
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
    const {
      orderId: momoOrderId,
      resultCode,
      transId,
      requestId,
      message,
      extraData,
    } = req.body;

    let internalOrderId = null;

    if (extraData) {
      try {
        const decoded = JSON.parse(Buffer.from(extraData, 'base64').toString('utf8'));
        internalOrderId = decoded.internalOrderId;
      } catch (e) {
        console.error('Không decode được extraData:', e.message);
      }
    }

    if (!internalOrderId) {
      return res.status(400).json({ message: 'Không xác định được orderId nội bộ' });
    }

    const order = await Order.getById(internalOrderId);

    if (!order) {
      return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
    }

    const paymentStatus = Number(resultCode) === 0 ? 'paid' : 'failed';
    const transactionId = transId || requestId || `MOMO_${Date.now()}_${internalOrderId}`;

    await Order.updatePaymentStatus(internalOrderId, transactionId, paymentStatus);

    console.log('MoMo IPN:', {
      momoOrderId,
      internalOrderId,
      resultCode,
      paymentStatus,
      transactionId,
      message,
    });

    return res.status(200).json({
      success: true,
      message: 'Đã nhận IPN từ MoMo',
    });
  } catch (error) {
    console.error('momoIpn Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Không thể xử lý IPN từ MoMo',
    });
  }
},
<<<<<<< HEAD

  // ================= MOMO RETURN =================
  // Redirect người dùng quay về từ MoMo
  momoReturn: async (req, res) => {
=======
  // ================= MOMO RETURN =================
  // Redirect người dùng quay về từ MoMo
  momoReturn: async (req, res) => {
    try {
      const { orderId, resultCode } = req.query;

      if (!orderId) {
        return res.status(400).json({ message: 'Thiếu orderId' });
      }

      const order = await Order.getById(orderId);

      if (!order) {
        return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
      }

      return res.json({
        success: Number(resultCode) === 0,
        orderId: order.id,
        paymentStatus: order.paymentStatus,
        orderStatus: order.order_status,
        resultCode: Number(resultCode),
        message:
          Number(resultCode) === 0
            ? 'Thanh toán thành công, chờ người bán xác nhận'
            : 'Thanh toán thất bại hoặc bị hủy',
      });
    } catch (error) {
      console.error('momoReturn Error:', error);
      return res.status(500).json({
        success: false,
        message: 'Không thể xử lý dữ liệu trả về từ MoMo',
      });
    }
  },

  // ================= CHECK STATUS =================
  checkStatus: async (req, res) => {
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
    try {
      const { orderId, resultCode } = req.query;

      if (!orderId) {
        return res.status(400).json({ message: 'Thiếu orderId' });
      }

      const order = await Order.getById(orderId);

      if (!order) {
        return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
      }

<<<<<<< HEAD
      return res.json({
        success: Number(resultCode) === 0,
        orderId: order.id,
        paymentStatus: order.paymentStatus,
        orderStatus: order.order_status,
        resultCode: Number(resultCode),
        message:
          Number(resultCode) === 0
            ? 'Thanh toán thành công, chờ người bán xác nhận'
            : 'Thanh toán thất bại hoặc bị hủy',
      });
    } catch (error) {
      console.error('momoReturn Error:', error);
      return res.status(500).json({
        success: false,
        message: 'Không thể xử lý dữ liệu trả về từ MoMo',
      });
    }
  },

  // ================= CHECK STATUS =================
  checkStatus: async (req, res) => {
    try {
      const order = await Order.getById(req.params.orderId);
if (!order) {
        return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
      }

=======
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
      if (Number(order.buyer_id) !== Number(req.user.id)) {
        return res.status(403).json({ message: 'Bạn không có quyền xem đơn hàng này' });
      }

      return res.json({
        success: true,
        orderId: order.id,
        paymentStatus: order.paymentStatus,
        orderStatus: order.order_status,
        totalAmount: order.total_amount,
        depositAmount: order.deposit_amount,
        remainingAmount: order.remaining_amount,
        transactionId: order.transactionId || null,
        paymentDate: order.paymentDate || null,
      });
    } catch (error) {
      console.error('checkStatus Error:', error);
      return res.status(500).json({
        success: false,
        message: 'Không thể kiểm tra trạng thái đơn hàng',
      });
    }
  },
};

module.exports = paymentController;