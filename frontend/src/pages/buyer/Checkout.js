import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';
import cartService from '../../services/cartService';
import CustomButton from '../../components/ui/CustomButton';
import {
  Wallet,
  User,
  Phone,
  MapPin,
  ShieldCheck,
  CreditCard,
  BadgeCheck,
  Info,
  ExternalLink
} from 'lucide-react';

const FIXED_DEPOSIT = 50000000;

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Lấy thông tin user từ localStorage để tự động điền
  const user = useMemo(() => JSON.parse(localStorage.getItem('user') || '{}'), []);

  const [formData, setFormData] = useState({
    // Tự động lấy dữ liệu từ hồ sơ cá nhân
    full_name: user.name || '',
    phone_number: user.phone || '',
    address: user.address || '',
    paymentMethod: 'zalopay',
  });

  useEffect(() => {
    const cart = cartService.getCart();
    setCartItems(cart || []);

    if (!cart || cart.length === 0) {
      navigate('/cart');
    }
  }, [navigate]);

  const handleChangePayment = (method) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  const totalCarPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + Number(item.price || 0), 0);
  }, [cartItems]);

  const depositAmount = cartItems.length > 0 ? Math.min(FIXED_DEPOSIT, totalCarPrice) : 0;
  const remainingAmount = totalCarPrice - depositAmount;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount || 0);
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    // Vẫn kiểm tra nếu thông tin hồ sơ bị thiếu
    if (!formData.full_name || !formData.phone_number || !formData.address) {
      alert('Thông tin hồ sơ của bạn chưa đầy đủ (Họ tên, SĐT hoặc Địa chỉ). Vui lòng cập nhật tại trang Cá nhân trước khi đặt cọc.');
      navigate('/profile');
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        items: cartItems.map((item) => ({ car_id: item.id })),
        full_name: formData.full_name,
        phone_number: formData.phone_number,
        address: formData.address,
        paymentMethod: formData.paymentMethod,
        // Trạng thái đơn hàng khởi tạo sẽ là 'pending_approval' như bạn mong muốn
        status: 'pending_approval' 
      };

      const res = await API.post('/payment/create', payload);
      const data = res.data;

      if (data.payUrl) {
        window.location.href = data.payUrl;
      } else {
        const gateway = data.paymentMethod === 'momo' ? 'fake-momo-gateway' : 'fake-zalopay-gateway';
        navigate(`/${gateway}?orderId=${data.orderId}&amount=${depositAmount}`);
      }
    } catch (error) {
      console.error('Lỗi thanh toán:', error);
      alert(error?.response?.data?.message || 'Có lỗi xảy ra khi tạo thanh toán');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 md:py-12">
        {/* Step Progress Bar */}
        <div className="mb-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
                <ShieldCheck size={14} /> Bảo mật giao dịch 100%
              </div>
              <h1 className="text-4xl font-black tracking-tighter uppercase">Xác nhận đặt cọc</h1>
            </div>

            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
              <Step number="1" label="Giỏ hàng" done />
              <div className="w-6 h-px bg-white/10" />
              <Step number="2" label="Thanh toán" active />
              <div className="w-6 h-px bg-white/10" />
              <Step number="3" label="Hoàn tất" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_0.8fr] gap-10">
          <div className="space-y-8">
            {/* THÔNG TIN NGƯỜI ĐẶT - LẤY TỪ PROFILE */}
            <div className="bg-[#111111] rounded-[40px] border border-white/5 p-8 lg:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                 <User size={120} />
              </div>
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <User size={24} />
                  </div>
                  <h2 className="text-2xl font-black uppercase">Thông tin nhận xe</h2>
                </div>
                <button 
                  onClick={() => navigate('/profile')}
                  className="text-blue-500 text-sm font-bold flex items-center gap-1 hover:underline"
                >
                  Chỉnh sửa hồ sơ <ExternalLink size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoBox label="Họ và tên khách hàng" value={formData.full_name} icon={<User size={18} />} />
                <InfoBox label="Số điện thoại liên hệ" value={formData.phone_number} icon={<Phone size={18} />} />
                <div className="md:col-span-2">
                  <InfoBox label="Địa chỉ bàn giao xe dự kiến" value={formData.address || "Chưa cập nhật địa chỉ trong hồ sơ"} icon={<MapPin size={18} />} isWarning={!formData.address} />
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                <Info size={18} className="text-blue-400 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Hệ thống tự động sử dụng thông tin từ hồ sơ cá nhân của bạn để đảm bảo tính pháp lý. Vui lòng kiểm tra kỹ trước khi tiến hành thanh toán.
                </p>
              </div>
            </div>

            {/* PHƯƠNG THỨC THANH TOÁN */}
            <div className="bg-[#111111] rounded-[40px] border border-white/5 p-8 lg:p-10 shadow-2xl">
               <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <CreditCard size={24} />
                  </div>
                  <h2 className="text-2xl font-black uppercase">Phương thức đặt cọc</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <PaymentCard 
                    id="zalopay" 
                    label="Ví ZaloPay" 
                    selected={formData.paymentMethod === 'zalopay'} 
                    onSelect={() => handleChangePayment('zalopay')}
                    icon="ZP"
                  />
                  <PaymentCard 
                    id="momo" 
                    label="Ví MoMo" 
                    selected={formData.paymentMethod === 'momo'} 
                    onSelect={() => handleChangePayment('momo')}
                    icon="MM"
                  />
                </div>
            </div>
          </div>

          {/* TÓM TẮT ĐƠN HÀNG */}
          <aside className="space-y-6">
            <div className="bg-[#111111] rounded-[40px] border border-blue-500/10 p-8 lg:p-10 sticky top-24 shadow-2xl">
              <h3 className="text-xl font-black uppercase mb-8 pb-4 border-b border-white/5">Chi tiết cọc xe</h3>
              
              <div className="space-y-6 mb-8 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <img src={item.images?.split(',')[0]} className="w-24 h-16 object-cover rounded-xl border border-white/10" alt={item.model_name} />
                    <div>
                      <p className="font-bold text-sm group-hover:text-blue-400 transition-colors">{item.brand} {item.model_name}</p>
                      <p className="text-blue-500 font-black text-sm mt-1">{formatCurrency(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-white/5 pt-6">
                <div className="flex justify-between text-gray-500 font-bold text-xs uppercase tracking-widest">
                  <span>Tổng giá trị xe</span>
                  {/* Đã đổi màu vàng */}
                  <span className="text-yellow-500">{formatCurrency(totalCarPrice)}</span>
                </div>
                <div className="flex justify-between items-center bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20">
                  <span className="text-blue-400 font-black uppercase text-sm">Tiền cọc giữ xe</span>
                  <span className="text-2xl font-black text-white">{formatCurrency(depositAmount)}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-bold text-xs">
                  <span>Số tiền cần thanh toán sau</span>
                  {/* Đã đổi màu vàng */}
                  <span className="text-yellow-500">{formatCurrency(remainingAmount)}</span>
                </div>
              </div>

              <CustomButton
                onClick={handleSubmitOrder}
                disabled={submitting}
                className="w-full h-16 mt-8 text-lg font-black uppercase rounded-2xl shadow-xl shadow-blue-500/20"
              >
                {submitting ? 'Đang xử lý...' : `Thanh toán qua ${formData.paymentMethod.toUpperCase()}`}
              </CustomButton>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

// Component phụ hiển thị thông tin tĩnh
const InfoBox = ({ label, value, icon, isWarning }) => (
  <div className={`p-5 rounded-3xl border transition-all ${isWarning ? 'border-amber-500/20 bg-amber-500/5' : 'border-white/5 bg-white/[0.02]'}`}>
    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-3 flex items-center gap-2">
      {icon} {label}
    </p>
    <p className={`text-lg font-bold ${isWarning ? 'text-amber-500' : 'text-white'}`}>{value}</p>
  </div>
);

// Component chọn phương thức thanh toán
const PaymentCard = ({ id, label, selected, onSelect, icon }) => (
  <div 
    onClick={onSelect}
    className={`p-6 rounded-[32px] border-2 cursor-pointer transition-all flex items-center gap-4 ${selected ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10' : 'border-white/5 bg-white/[0.03] hover:bg-white/5'}`}
  >
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm ${selected ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-400'}`}>
      {icon}
    </div>
    <span className={`font-black uppercase tracking-widest ${selected ? 'text-white' : 'text-gray-500'}`}>{label}</span>
    {selected && <BadgeCheck className="ml-auto text-blue-500" size={20} />}
  </div>
);

// Component bước tiến trình
const Step = ({ number, label, active, done }) => (
  <div className={`flex items-center gap-2 px-3 py-1 rounded-xl ${active ? 'bg-blue-600/20 text-blue-400' : 'text-gray-600'}`}>
    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${active ? 'bg-blue-600 text-white' : done ? 'bg-emerald-500 text-white' : 'bg-white/10'}`}>
      {done ? '✓' : number}
    </span>
    <span className="text-[11px] font-black uppercase tracking-widest">{label}</span>
  </div>
);

export default Checkout;