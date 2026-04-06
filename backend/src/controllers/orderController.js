const Car = require('../models/Car');
const Order = require('../models/Order');
const logActivity = require('../utils/activityLogger');

const orderController = {
    createOrder: async (req, res) => {
        try {
            const orderData = { ...req.body, buyer_id: req.user.id };
            const orderId = await Order.create(orderData);

            // Lấy lại đơn hàng vừa tạo để lấy seller_id / car_id nếu model có hỗ trợ
            let createdOrder = null;
            if (orderId) {
                createdOrder = await Order.getById(orderId);
            }

            // Lấy thông tin xe nếu có car_id
            let car = null;
            const carId = createdOrder?.car_id || req.body.car_id || null;
            if (carId) {
                car = await Car.getById(carId);
            }

            // Log cho seller: có yêu cầu giao dịch mới
            const sellerId = createdOrder?.seller_id || car?.seller_id || null;

            if (sellerId) {
                await logActivity({
                    userId: sellerId,
                    role: 'seller',
                    action: 'new_transaction_request',
                    module: 'transaction',
                    targetId: orderId || null,
                    targetType: 'order',
                    description: `Có yêu cầu giao dịch mới cho xe: ${car?.name || car?.title || 'Không rõ tên xe'}`,
                    req,
                    metadata: {
                        order_id: orderId || null,
                        car_id: carId,
                        car_name: car?.name || car?.title || null,
                        buyer_id: req.user.id,
                        payment_method: req.body.paymentMethod || null,
                        amount: createdOrder?.total_price || createdOrder?.amount || req.body.amount || null
                    }
                });
            }

            res.status(201).json({
                message: 'Đơn hàng đã được tạo',
                orderId,
                paymentMethod: req.body.paymentMethod
            });
        } catch (error) {
            console.error('Lỗi tạo đơn hàng:', error);
            res.status(500).json({ message: error.message });
        }
    },

    getMyOrders: async (req, res) => {
        try {
            const orders = await Order.getByBuyerId(req.user.id);
            res.json(orders);
        } catch (error) {
            console.error('Lỗi lấy đơn mua của user:', error);
            res.status(500).json({ message: error.message });
        }
    },

    getSellerOrders: async (req, res) => {
        try {
            const sellerId = req.user.id;
            const orders = await Order.getBySellerId(sellerId);
            res.json(orders);
        } catch (error) {
            console.error('Lỗi lấy đơn hàng seller:', error);
            res.status(500).json({ message: error.message });
        }
    },

    getAllOrdersForAdmin: async (req, res) => {
        try {
            const orders = await Order.getAll();

            res.json(Array.isArray(orders) ? orders : []);
        } catch (error) {
            console.error('Lỗi lấy tất cả đơn hàng cho admin:', error);
            res.status(500).json({ message: error.message });
        }
    },

    updateOrderStatus: async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;

            console.log('req.params.id =', id);
            console.log('req.body =', req.body);
            console.log('status =', status);

            if (!status) {
                return res.status(400).json({ message: 'Thiếu trạng thái đơn hàng' });
            }

            const oldOrder = await Order.getById(id);

            const result = await Order.updateStatus(id, status);

            if (!result || result.affectedRows === 0) {
                return res.status(404).json({ message: 'Không tìm thấy đơn hàng để cập nhật' });
            }

            const updatedOrder = await Order.getById(id);

            // Log người cập nhật trạng thái đơn
            await logActivity({
                userId: req.user.id,
                role: req.user.role || 'admin',
                action: 'update_order_status',
                module: 'transaction',
                targetId: Number(id),
                targetType: 'order',
                description: `Cập nhật trạng thái đơn hàng thành ${status}`,
                req,
                metadata: {
                    old_status: oldOrder?.status || null,
                    new_status: status,
                    buyer_id: updatedOrder?.buyer_id || oldOrder?.buyer_id || null,
                    seller_id: updatedOrder?.seller_id || oldOrder?.seller_id || null,
                    car_id: updatedOrder?.car_id || oldOrder?.car_id || null
                }
            });

            res.json({
                message: 'Cập nhật trạng thái đơn hàng thành công',
                order: updatedOrder
            });
        } catch (error) {
            console.error('Lỗi cập nhật trạng thái đơn hàng:', error);
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = orderController;