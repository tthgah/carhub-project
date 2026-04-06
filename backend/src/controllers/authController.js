const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const sendEmail = require('../config/mailer');
const { OAuth2Client } = require('google-auth-library');
const logActivity = require('../utils/activityLogger');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Lưu OTP tạm thời trong RAM
const otpStore = new Map();

// ===== HELPERS =====
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

const normalizeEmail = (email = '') => email.trim().toLowerCase();
const normalizeName = (name = '') => name.trim().replace(/\s+/g, ' ');

const sanitizeUser = (user) => ({
    id: user.id,
    name: user.name,
    role: user.role,
    email: user.email
});

const isStrongPassword = (password = '') => strongPasswordRegex.test(password);

const authController = {
    // REGISTER
    register: async (req, res) => {
        try {
            let { name, email, password, role } = req.body;

            name = normalizeName(name);
            email = normalizeEmail(email);
            role = (role || 'buyer').trim().toLowerCase();

            if (!name || name.length < 2) {
                return res.status(400).json({
                    message: 'Họ và tên phải có ít nhất 2 ký tự'
                });
            }

            if (name.length > 60) {
                return res.status(400).json({
                    message: 'Họ và tên không được vượt quá 60 ký tự'
                });
            }

            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    message: 'Email không đúng định dạng'
                });
            }

            if (!isStrongPassword(password)) {
                return res.status(400).json({
                    message: 'Mật khẩu phải có ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt'
                });
            }

            // Chỉ cho phép buyer hoặc seller tự đăng ký
            if (!['buyer', 'seller'].includes(role)) {
                return res.status(400).json({
                    message: 'Vai trò không hợp lệ'
                });
            }

            const userExists = await User.findByEmail(email);
            if (userExists) {
                return res.status(400).json({ message: 'Email đã tồn tại' });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            await User.create({
                name,
                email,
                password: hashedPassword,
                role
            });

            return res.status(201).json({
                success: true,
                message: 'Đăng ký thành công'
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    },

    // LOGIN
    login: async (req, res) => {
        try {
            let { email, password } = req.body;

            email = normalizeEmail(email);

            if (!email || !password) {
                return res.status(400).json({
                    message: 'Email và mật khẩu là bắt buộc'
                });
            }

            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(400).json({
                    message: 'Email hoặc mật khẩu không đúng'
                });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({
                    message: 'Email hoặc mật khẩu không đúng'
                });
            }

            // Seller/Admin: chưa trả token ngay, bắt OTP trước
            if (user.role === 'seller' || user.role === 'admin') {
                return res.json({
                    success: true,
                    requiresOtp: true,
                    user: sanitizeUser(user)
                });
            }

            const token = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            await logActivity({
                userId: user.id,
                role: user.role,
                action: 'login',
                module: 'auth',
                targetId: user.id,
                targetType: 'user',
                description: `${user.name} đăng nhập hệ thống`,
                req,
                metadata: {
                    email: user.email,
                    login_method: 'password'
                }
            });

            return res.json({
                success: true,
                requiresOtp: false,
                token,
                user: sanitizeUser(user)
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    },

    // SEND OTP
    sendOTP: async (req, res) => {
        try {
            let { email } = req.body;
            email = normalizeEmail(email);

            if (!email) {
                return res.status(400).json({ message: 'Email là bắt buộc' });
            }

            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(404).json({ message: 'Không tìm thấy người dùng' });
            }

            if (user.role !== 'seller' && user.role !== 'admin') {
                return res.status(400).json({
                    message: 'Tài khoản này không cần xác thực OTP'
                });
            }

            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const expireAt = Date.now() + 5 * 60 * 1000;

            otpStore.set(email, { otp, expireAt });

            await sendEmail({
                to: email,
                subject: 'Mã OTP đăng nhập CarHub',
                html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                        <h2>Xác thực đăng nhập</h2>
                        <p>Xin chào ${user.name || ''},</p>
                        <p>Mã OTP của bạn là:</p>
                        <h1 style="letter-spacing: 6px;">${otp}</h1>
                        <p>Mã sẽ hết hạn sau <b>5 phút</b>.</p>
                        <p>Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.</p>
                    </div>
                `
            });

            return res.json({
                success: true,
                message: 'Đã gửi OTP về email'
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    },

    // VERIFY OTP
    verifyOTP: async (req, res) => {
        try {
            let { email, otp } = req.body;
            email = normalizeEmail(email);

            if (!email || !otp) {
                return res.status(400).json({
                    message: 'Email và OTP là bắt buộc'
                });
            }

            if (!/^\d{6}$/.test(otp)) {
                return res.status(400).json({
                    message: 'OTP phải gồm đúng 6 chữ số'
                });
            }

            const stored = otpStore.get(email);

            if (!stored) {
                return res.status(400).json({
                    message: 'OTP không tồn tại hoặc đã hết hạn'
                });
            }

            if (Date.now() > stored.expireAt) {
                otpStore.delete(email);
                return res.status(400).json({
                    message: 'OTP đã hết hạn'
                });
            }

            if (stored.otp !== otp) {
                return res.status(400).json({
                    message: 'OTP không chính xác'
                });
            }

            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(404).json({
                    message: 'Không tìm thấy người dùng'
                });
            }

            const token = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            otpStore.delete(email);

            await logActivity({
                userId: user.id,
                role: user.role,
                action: 'login',
                module: 'auth',
                targetId: user.id,
                targetType: 'user',
                description: `${user.name} đăng nhập hệ thống bằng OTP`,
                req,
                metadata: {
                    email: user.email,
                    login_method: 'password+otp'
                }
            });

            return res.json({
                success: true,
                token,
                user: sanitizeUser(user)
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    },

    // GOOGLE LOGIN
    googleLogin: async (req, res) => {
        try {
            const { token } = req.body;

            if (!token) {
                return res.status(400).json({
                    message: 'Google token là bắt buộc'
                });
            }

            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID,
            });

            const payload = ticket.getPayload();
            const email = normalizeEmail(payload.email);
            const name = normalizeName(payload.name || 'Người dùng Google');

            let user = await User.findByEmail(email);

            if (!user) {
                const randomPassword = crypto.randomBytes(16).toString('hex');
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(randomPassword, salt);

                await User.create({
                    name,
                    email,
                    password: hashedPassword,
                    role: 'buyer'
                });

                user = await User.findByEmail(email);
            }

            const systemToken = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            await logActivity({
                userId: user.id,
                role: user.role,
                action: 'login',
                module: 'auth',
                targetId: user.id,
                targetType: 'user',
                description: `${user.name} đăng nhập bằng Google`,
                req,
                metadata: {
                    email: user.email,
                    login_method: 'google'
                }
            });

            return res.json({
                success: true,
                token: systemToken,
                user: sanitizeUser(user)
            });
        } catch (error) {
            console.error('Lỗi Google Auth Backend:', error);
            return res.status(400).json({
                message: 'Xác thực Google không hợp lệ'
            });
        }
    },

    // LOGOUT
    logout: async (req, res) => {
        try {
            await logActivity({
                userId: req.user.id,
                role: req.user.role,
                action: 'logout',
                module: 'auth',
                targetId: req.user.id,
                targetType: 'user',
                description: 'Người dùng đăng xuất khỏi hệ thống',
                req,
                metadata: {
                    user_id: req.user.id
                }
            });

            return res.json({
                success: true,
                message: 'Đăng xuất thành công'
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    },

    // FORGOT PASSWORD
    forgotPassword: async (req, res) => {
        try {
            let { email } = req.body;
            email = normalizeEmail(email);

            if (!email) {
                return res.status(400).json({
                    message: 'Email là bắt buộc'
                });
            }

            const user = await User.findByEmail(email);

            if (!user) {
                return res.status(200).json({
                    message: 'Nếu email tồn tại, liên kết đã được gửi.'
                });
            }

            const rawToken = crypto.randomBytes(32).toString('hex');
            const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
            const expire = Date.now() + 15 * 60 * 1000;

            await User.saveResetToken(email, hashedToken, expire);

            const resetLink = `http://localhost:3000/reset-password/${rawToken}`;

            await sendEmail({
                to: email,
                subject: 'Đặt lại mật khẩu',
                html: `
                    <h2>Đặt lại mật khẩu</h2>
                    <p>Bấm vào link bên dưới:</p>
                    <a href="${resetLink}">${resetLink}</a>
                    <p>Link hết hạn sau 15 phút</p>
                `,
            });

            return res.json({ message: 'Email reset đã được gửi' });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Lỗi server' });
        }
    },

    // RESET PASSWORD
    resetPassword: async (req, res) => {
        try {
            const { token, password } = req.body;

            if (!token || !password) {
                return res.status(400).json({
                    message: 'Token và mật khẩu mới là bắt buộc'
                });
            }

            if (!isStrongPassword(password)) {
                return res.status(400).json({
                    message: 'Mật khẩu mới phải có ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt'
                });
            }

            const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
            const user = await User.findByResetToken(hashedToken);

            if (!user) {
                return res.status(400).json({
                    message: 'Token không hợp lệ hoặc hết hạn'
                });
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            await User.updatePasswordAndClearToken(user.id, hashedPassword);

            return res.json({
                success: true,
                message: 'Đổi mật khẩu thành công'
            });
        } catch (error) {
            return res.status(500).json({ message: 'Lỗi server' });
        }
    }
};

module.exports = authController;