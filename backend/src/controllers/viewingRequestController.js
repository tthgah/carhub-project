const ViewingRequest = require('../models/viewingRequest');
const Car = require('../models/Car');
const logActivity = require('../utils/activityLogger');

const viewingRequestController = {
  createRequest: async (req, res) => {
    try {
      const { car_id, full_name, phone_number, preferred_time, message } = req.body;

      const car = await Car.getById(car_id);
      if (!car) {
        return res.status(404).json({ message: 'Không tìm thấy xe' });
      }

      const newRequest = await ViewingRequest.create({
        car_id,
        seller_id: car.seller_id,
        buyer_id: req.user?.id || null,
        full_name,
        phone_number,
        preferred_time,
        message
      });

      // Log cho seller: có lịch hẹn xem xe mới
      await logActivity({
        userId: car.seller_id,
        role: 'seller',
        action: 'new_appointment',
        module: 'appointment',
        targetId: newRequest?.id || null,
        targetType: 'appointment',
        description: `Có lịch hẹn xem xe mới cho: ${car.name || car.title || 'Không rõ tên xe'}`,
        req,
        metadata: {
          car_id: car_id,
          car_name: car.name || car.title || null,
          buyer_id: req.user?.id || null,
          full_name,
          phone_number,
          preferred_time
        }
      });

      res.status(201).json({ message: 'Gửi yêu cầu xem xe thành công' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getSellerRequests: async (req, res) => {
    try {
      const requests = await ViewingRequest.getBySellerId(req.user.id);
      res.json(requests);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  updateRequestStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      console.log('params.id =', id);
      console.log('body =', req.body);
      console.log('status =', status);
      console.log('seller id =', req.user.id);

      if (!status) {
        return res.status(400).json({ message: 'Thiếu trạng thái yêu cầu' });
      }

      const requestsBeforeUpdate = await ViewingRequest.getBySellerId(req.user.id);
      const oldRequest = requestsBeforeUpdate.find((item) => Number(item.id) === Number(id));

      const result = await ViewingRequest.updateStatus(id, req.user.id, status);

      console.log('update result =', result);

      if (!result || result.affectedRows === 0) {
        return res.status(404).json({ message: 'Không tìm thấy yêu cầu để cập nhật' });
      }

      const requests = await ViewingRequest.getBySellerId(req.user.id);
      const updated = requests.find((item) => Number(item.id) === Number(id));

      console.log('updated request =', updated);

      // Log khi seller cập nhật trạng thái lịch hẹn
      await logActivity({
        userId: req.user.id,
        role: req.user.role || 'seller',
        action: 'update_appointment_status',
        module: 'appointment',
        targetId: Number(id),
        targetType: 'appointment',
        description: `Cập nhật trạng thái lịch hẹn xem xe thành ${status}`,
        req,
        metadata: {
          old_status: oldRequest?.status || null,
          new_status: status,
          car_id: updated?.car_id || oldRequest?.car_id || null,
          buyer_id: updated?.buyer_id || oldRequest?.buyer_id || null,
          preferred_time: updated?.preferred_time || oldRequest?.preferred_time || null
        }
      });

      res.json({
        message: 'Cập nhật trạng thái yêu cầu thành công',
        request: updated || null
      });
    } catch (error) {
      console.error('Lỗi update viewing request status:', error);
      res.status(500).json({ message: error.message });
    }
  }
};

module.exports = viewingRequestController;