const ActivityLog = require('../models/ActivityLog');

const activityLogController = {
    getAllLogsForAdmin: async (req, res) => {
        try {
            const {
                page = 1,
                limit = 10,
                role,
                action,
                module,
                status,
                user_id,
                from_date,
                to_date
            } = req.query;

            const data = await ActivityLog.getAllLogs({
                page: Number(page),
                limit: Number(limit),
                role: role || null,
                action: action || null,
                module: module || null,
                status: status || null,
                userId: user_id || null,
                fromDate: from_date || null,
                toDate: to_date || null
            });

            return res.json(data);
        } catch (error) {
            console.error('getAllLogsForAdmin error FULL:', error);
            return res.status(500).json({ message: error.message });
        }
    },

    getMyLogsForSeller: async (req, res) => {
        try {
            const {
                page = 1,
                limit = 10,
                action,
                module,
                status,
                from_date,
                to_date
            } = req.query;

            const data = await ActivityLog.getSellerLogs({
                sellerId: req.user.id,
                page: Number(page),
                limit: Number(limit),
                action: action || null,
                module: module || null,
                status: status || null,
                fromDate: from_date || null,
                toDate: to_date || null
            });

            return res.json(data);
        } catch (error) {
            console.error('getMyLogsForSeller error FULL:', error);
            return res.status(500).json({ message: error.message });
        }
    },

    getLogDetail: async (req, res) => {
        try {
            const { id } = req.params;
            const log = await ActivityLog.getLogById(id);

            if (!log) {
                return res.status(404).json({ message: 'Không tìm thấy log' });
            }

            if (req.user.role === 'seller' && Number(log.user_id) !== Number(req.user.id)) {
                return res.status(403).json({ message: 'Bạn không có quyền xem log này' });
            }

            return res.json(log);
        } catch (error) {
            console.error('getLogDetail error FULL:', error);
            return res.status(500).json({ message: error.message });
        }
    }
};

module.exports = activityLogController;