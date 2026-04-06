import API from './api';

const authService = {
    // Đăng ký tài khoản truyền thống
    register: async (userData) => {
        const response = await API.post('/auth/register', userData);
        return response.data;
    },

    // Đăng nhập truyền thống
    login: async (credentials) => {
        const response = await API.post('/auth/login', credentials);
        // Lưu ý: Đối với Seller/Admin, chúng ta không lưu token ngay tại đây 
        // mà đợi sau khi verify OTP thành công ở bước sau.
        // Tuy nhiên, nếu là Buyer thì vẫn lưu bình thường.
        if (response.data.user && response.data.user.role === 'buyer' && response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    // --- CẬP NHẬT MỚI: HÀM GỬI MÃ OTP QUA EMAIL ---
    sendOTP: async (email) => {
        const response = await API.post('/auth/send-otp', { email });
        return response.data;
    },

    // --- CẬP NHẬT MỚI: HÀM XÁC THỰC MÃ OTP ---
    verifyOTP: async (data) => {
        // data bao gồm { email, otp }
        const response = await API.post('/auth/verify-otp', data);
        
        // Nếu OTP đúng, Backend sẽ trả về Token chính thức
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    // ĐĂNG NHẬP / ĐĂNG KÝ BẰNG GOOGLE
    googleLogin: async (credential) => {
        const response = await API.post('/auth/google-login', { token: credential });
        
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    // Quên mật khẩu
    forgotPassword: async (data) => {
        const res = await API.post('/auth/forgot-password', data);
        return res.data;
    },

    // Đặt lại mật khẩu
    resetPassword: async (data) => {
        const res = await API.post('/auth/reset-password', data);
        return res.data;
    },

    // Đăng xuất
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    }
};

export default authService;