const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Không có token, bạn cần đăng nhập'
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: 'Người dùng không tồn tại'
            });
        }

        req.user = user;
        return next();

    } catch (error) {
        console.error('AUTH ERROR:', error.message);
        return res.status(401).json({
            message: 'Token không hợp lệ, quyền truy cập bị từ chối'
        });
    }
};

module.exports = { protect };