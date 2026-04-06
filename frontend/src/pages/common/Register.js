import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../../services/authService';
import CustomButton from '../../components/ui/CustomButton';
import { GoogleLogin } from '@react-oauth/google';
import { UserCheck, Eye, EyeOff, ShieldCheck, Mail, User } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'buyer'
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const carImageBackground =
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000';

    const passwordChecks = useMemo(() => {
        const password = formData.password;
        return {
            minLength: password.length >= 8,
            upperCase: /[A-Z]/.test(password),
            lowerCase: /[a-z]/.test(password),
            number: /\d/.test(password),
            specialChar: /[^A-Za-z0-9]/.test(password)
        };
    }, [formData.password]);

    const isStrongPassword = Object.values(passwordChecks).every(Boolean);

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value
        }));
    };

    const validateForm = () => {
        const trimmedName = formData.name.trim();
        const trimmedEmail = formData.email.trim().toLowerCase();

        if (!trimmedName || trimmedName.length < 2) {
            return 'Họ và tên phải có ít nhất 2 ký tự';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return 'Email không đúng định dạng';
        }

        if (!isStrongPassword) {
            return 'Mật khẩu chưa đủ mạnh. Vui lòng kiểm tra lại các điều kiện bảo mật.';
        }

        if (formData.password !== formData.confirmPassword) {
            return 'Mật khẩu xác nhận không khớp';
        }

        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            const submitData = {
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                role: formData.role
            };

            await authService.register(submitData);

            setSuccess('Đăng ký thành công! Đang chuyển sang trang đăng nhập...');
            setTimeout(() => navigate('/login'), 1200);
        } catch (err) {
            setError(err.response?.data?.message || 'Đăng ký thất bại, vui lòng thử lại');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await authService.googleLogin(credentialResponse.credential);
            navigate('/');
        } catch (err) {
            setError('Đăng ký bằng Google thất bại');
        } finally {
            setLoading(false);
        }
    };

    const renderCheck = (label, ok) => (
        <div className={`text-sm flex items-center gap-2 ${ok ? 'text-green-400' : 'text-gray-500'}`}>
            <ShieldCheck size={16} />
            <span>{label}</span>
        </div>
    );

    return (
        <div className="min-h-[90vh] flex items-center justify-center bg-[#0a0a0a] py-10 px-4">
            <div className="flex w-full max-w-6xl h-[720px] bg-[#111111] border border-gray-800 rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.7)] overflow-hidden">
                <div
                    className="hidden lg:flex flex-col justify-end w-1/2 relative p-16"
                    style={{
                        backgroundImage: `url(${carImageBackground})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent"></div>

                    <div className="relative z-10">
                        <h2 className="text-6xl font-black text-white leading-[1.1] tracking-tighter mb-4 uppercase italic">
                            CarHub
                            <br />
                            Community
                        </h2>
                        <div className="w-16 h-1.5 bg-blue-500 mb-6 rounded-full"></div>
                        <p className="text-white text-xl font-light leading-relaxed max-w-sm opacity-90">
                            Gia nhập cộng đồng để trải nghiệm không gian mua bán xe sang hàng đầu Việt Nam.
                        </p>
                    </div>
                </div>

                <div className="w-full lg:w-1/2 p-10 xl:p-14 flex flex-col justify-start bg-[#111111] overflow-y-auto">
    
    <div className="mb-8 text-center lg:text-left pt-2">
        <h2 className="text-4xl leading-tight font-extrabold text-white tracking-tight uppercase">
            ĐĂNG KÍ
        </h2>
    </div>
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-sm mb-6 text-center">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl text-sm mb-6 text-center">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                            <input
                                type="text"
                                placeholder="Họ và tên của bạn"
                                required
                                maxLength={60}
                                className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-3.5 pl-14 pr-6 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-gray-700"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                            />
                        </div>

                        <div className="relative">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                            <input
                                type="email"
                                placeholder="Địa chỉ Email"
                                required
                                className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-3.5 pl-14 pr-6 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-gray-700"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Mật khẩu"
                                    required
                                    className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-3.5 px-6 pr-14 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-gray-700"
                                    value={formData.password}
                                    onChange={(e) => handleChange('password', e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Xác nhận mật khẩu"
                                    required
                                    className="w-full bg-[#0d0d0d] border border-gray-800 rounded-2xl py-3.5 px-6 pr-14 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-gray-700"
                                    value={formData.confirmPassword}
                                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="bg-[#0d0d0d] border border-gray-800 rounded-2xl p-4 space-y-2">
                            <p className="text-sm font-bold text-white mb-2">Yêu cầu mật khẩu</p>
                            {renderCheck('Ít nhất 8 ký tự', passwordChecks.minLength)}
                            {renderCheck('Có chữ in hoa', passwordChecks.upperCase)}
                            {renderCheck('Có chữ thường', passwordChecks.lowerCase)}
                            {renderCheck('Có chữ số', passwordChecks.number)}
                            {renderCheck('Có ký tự đặc biệt', passwordChecks.specialChar)}
                        </div>

                        <div className="flex gap-4">
                            <label className="flex-1">
                                <input
                                    type="radio"
                                    name="role"
                                    value="buyer"
                                    checked={formData.role === 'buyer'}
                                    className="hidden peer"
                                    onChange={(e) => handleChange('role', e.target.value)}
                                />
                                <div className="text-center p-3 border border-gray-800 rounded-2xl peer-checked:border-blue-500 peer-checked:bg-blue-500/10 cursor-pointer transition text-gray-500 font-bold peer-checked:text-blue-500">
                                    Người mua
                                </div>
                            </label>

                            <label className="flex-1">
                                <input
                                    type="radio"
                                    name="role"
                                    value="seller"
                                    checked={formData.role === 'seller'}
                                    className="hidden peer"
                                    onChange={(e) => handleChange('role', e.target.value)}
                                />
                                <div className="text-center p-3 border border-gray-800 rounded-2xl peer-checked:border-blue-500 peer-checked:bg-blue-500/10 cursor-pointer transition text-gray-500 font-bold peer-checked:text-blue-500">
                                    Người bán
                                </div>
                            </label>
                        </div>

                        <CustomButton
                            type="submit"
                            disabled={loading}
                            className="w-full h-14 text-lg rounded-2xl font-bold shadow-xl shadow-blue-600/20 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                            icon={UserCheck}
                        >
                            {loading ? 'Đang xử lý...' : 'Đăng ký tài khoản'}
                        </CustomButton>
                    </form>

                    <div className="mt-6">
                        <div className="relative flex items-center justify-center mb-6">
                            <div className="w-full border-t border-gray-800"></div>
                            <span className="absolute bg-[#111111] px-4 text-xs text-gray-600 uppercase tracking-widest font-bold">
                                Hoặc
                            </span>
                        </div>

                        <div className="flex justify-center">
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={() => setError('Đăng ký Google thất bại')}
                                theme="filled_black"
                                shape="pill"
                                width="320"
                            />
                        </div>
                    </div>

                    <p className="text-center mt-8 text-gray-500">
                        Đã có tài khoản?{' '}
                        <Link to="/login" className="text-blue-500 font-bold hover:underline ml-1">
                            Đăng nhập ngay
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;