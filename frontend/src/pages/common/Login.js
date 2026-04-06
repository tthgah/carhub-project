import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import authService from '../../services/authService';
import CustomButton from '../../components/ui/CustomButton';
import { Mail, Lock, LogIn, Eye, EyeOff, ShieldCheck, KeyRound, ArrowLeft } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [show, setShow] = useState(false);
    const [isOtpStep, setIsOtpStep] = useState(false); // Trạng thái form OTP
    const [loginAttempts, setLoginAttempts] = useState(0); // Đếm số lần nhập sai
    const [tempUser, setTempUser] = useState(null); // Lưu tạm user sau bước 1
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const carImageBackground = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000";

    // Kiểm tra số lần nhập sai
    useEffect(() => {
        if (loginAttempts >= 5) {
            alert('Bạn đã nhập sai mật khẩu quá 5 lần. Vui lòng đặt lại mật khẩu để tiếp tục.');
            navigate('/forgot-password');
        }
    }, [loginAttempts, navigate]);

    const handleNavigationByRole = (user) => {
        if (user.role === 'seller') navigate('/seller/dashboard');
        else if (user.role === 'admin') navigate('/admin/dashboard');
        else {
            const redirectTo = location.state?.from || '/';
            navigate(redirectTo);
        }
    };

    // BƯỚC 1: Đăng nhập Email/Password
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await authService.login(formData);
            
            // Nếu là Seller hoặc Admin -> Chuyển sang bước OTP
            if (response.user.role === 'seller' || response.user.role === 'admin') {
                setTempUser(response); // Lưu tạm token và info
                await authService.sendOTP(formData.email); // Gọi API gửi mã OTP
                setIsOtpStep(true);
                setLoading(false);
            } else {
                // Nếu là Buyer -> Vào thẳng
                handleNavigationByRole(response.user);
            }
        } catch (err) {
            setLoading(false);
            setLoginAttempts(prev => prev + 1);
            setError(err.response?.data?.message || 'Đăng nhập thất bại');
        }
    };

    // BƯỚC 2: Xác thực mã OTP
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const isValid = await authService.verifyOTP({ 
                email: formData.email, 
                otp: otp 
            });

            if (isValid) {
                // Đăng nhập thành công sau khi khớp OTP
                handleNavigationByRole(tempUser.user);
            }
        } catch (err) {
            setLoading(false);
            setError('Mã OTP không chính xác hoặc đã hết hạn');
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const response = await authService.googleLogin(credentialResponse.credential);
            if (response.user) {
                handleNavigationByRole(response.user);
            }
        } catch (err) {
            setError('Đăng nhập bằng Google thất bại. Vui lòng thử lại.');
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center bg-[#0a0a0a] py-10 px-4">
            <div className="flex w-full max-w-6xl h-[680px] bg-[#111111] border border-gray-800 rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.7)] overflow-hidden">
                
                {/* --- BÊN TRÁI: ẢNH NỀN --- */}
                <div className="hidden lg:flex flex-col justify-end w-1/2 relative p-16"
                    style={{ backgroundImage: `url(${carImageBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent"></div>
                    <div className="relative z-10">
                        <h2 className="text-6xl font-black text-white leading-[1.1] tracking-tighter mb-4 uppercase italic">
                            CarHub<br />Premium
                        </h2>
                        <div className="w-16 h-1.5 bg-blue-500 mb-6 rounded-full"></div>
                        <p className="text-white text-xl font-light leading-relaxed max-w-sm opacity-90">
                            Bảo mật đa tầng cho trải nghiệm giao dịch an toàn tuyệt đối.
                        </p>
                    </div>
                </div>

                {/* --- BÊN PHẢI: FORM --- */}
                <div className="w-full lg:w-1/2 p-10 xl:p-16 flex flex-col justify-center bg-[#111111]">
                    
                    {!isOtpStep ? (
                        /* --- GIAO DIỆN ĐĂNG NHẬP CHÍNH --- */
                        <div className="animate-in fade-in duration-500">
                            <div className="mb-10 text-center lg:text-left">
                                <h2 className="text-4xl font-extrabold mb-3 text-white tracking-tight uppercase">
                                    Chào mừng trở lại
                                </h2>
                                <p className="text-gray-500 text-lg font-medium">
                                    Đăng nhập để tiếp tục hành trình của bạn
                                </p>
                            </div>

                            {error && (
                                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-sm mb-6 text-center animate-shake">
                                    {error} (Lần thử: {loginAttempts}/5)
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="relative">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                                    <input
                                        type="email"
                                        placeholder="Email của bạn"
                                        required
                                        className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-4 pl-14 pr-6 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-gray-700"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="relative">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                                    <input
                                        type={show ? 'text' : 'password'}
                                        placeholder="Mật khẩu"
                                        required
                                        className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-4 pl-14 pr-14 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-gray-700"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors"
                                        onClick={() => setShow(!show)}
                                    >
                                        {show ? <EyeOff size={22} /> : <Eye size={22} />}
                                    </button>
                                </div>

                                <div className="text-right text-sm">
                                    <Link to="/forgot-password" size="sm" className="text-gray-600 hover:text-blue-500 font-medium transition-colors">
                                        Quên mật khẩu?
                                    </Link>
                                </div>

                                <CustomButton 
                                    type="submit" 
                                    className="w-full h-14 text-lg rounded-2xl font-bold shadow-xl shadow-blue-600/20 active:scale-95 transition-all" 
                                    icon={LogIn}
                                    disabled={loading}
                                >
                                    {loading ? 'Đang kiểm tra...' : 'Đăng nhập hệ thống'}
                                </CustomButton>
                            </form>

                            <div className="mt-8">
                                <div className="relative flex items-center justify-center mb-6">
                                    <div className="w-full border-t border-gray-800"></div>
                                    <span className="absolute bg-[#111111] px-4 text-xs text-gray-600 uppercase tracking-widest font-bold">Hoặc</span>
                                </div>
                                <div className="flex justify-center">
                                    <GoogleLogin
                                        onSuccess={handleGoogleSuccess}
                                        onError={() => setError('Đăng nhập Google thất bại')}
                                        theme="filled_black" shape="pill" width="320"
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* --- GIAO DIỆN NHẬP OTP XÁC THỰC --- */
                        <div className="animate-in slide-in-from-right duration-500">
                            <button onClick={() => setIsOtpStep(false)} className="flex items-center gap-2 text-gray-500 hover:text-white mb-8 transition-colors">
                                <ArrowLeft size={20}/> Quay lại
                            </button>
                            
                            <div className="mb-10">
                                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                                    <ShieldCheck size={32} />
                                </div>
                                <h2 className="text-4xl font-extrabold mb-3 text-white tracking-tight uppercase">
                                    Xác thực mã OTP
                                </h2>
                                <p className="text-gray-500 text-lg font-medium leading-relaxed">
                                    Mã xác thực đã được gửi đến <br/>
                                    <span className="text-blue-400">{formData.email}</span>
                                </p>
                            </div>

                            {error && (
                                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-sm mb-6 text-center animate-shake">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleVerifyOtp} className="space-y-6">
                                <div className="relative">
                                    <KeyRound className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Nhập mã 6 chữ số"
                                        maxLength="6"
                                        required
                                        className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-5 pl-14 pr-6 text-white text-2xl tracking-[0.5em] font-black outline-none focus:border-blue-500 transition-all placeholder:text-sm placeholder:tracking-normal placeholder:text-gray-700"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                    />
                                </div>

                                <CustomButton 
                                    type="submit" 
                                    className="w-full h-14 text-lg rounded-2xl font-bold shadow-xl shadow-blue-600/20 active:scale-95 transition-all" 
                                    disabled={loading}
                                >
                                    {loading ? 'Đang xác thực...' : 'Xác nhận truy cập'}
                                </CustomButton>
                            </form>
                            
                            <p className="text-center mt-8 text-gray-500 text-sm">
                                Không nhận được mã? <button onClick={() => authService.sendOTP(formData.email)} className="text-blue-500 font-bold hover:underline">Gửi lại ngay</button>
                            </p>
                        </div>
                    )}

                    <p className="text-center mt-10 text-gray-500">
                        Chưa có tài khoản?{' '}
                        <Link to="/register" className="text-blue-500 font-bold hover:underline ml-1 transition-all">
                            Đăng ký ngay
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;