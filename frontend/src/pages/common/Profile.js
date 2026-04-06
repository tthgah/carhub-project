import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../../services/userService';
import cartService from '../../services/cartService';
import API from '../../services/api';
import { 
  LogOut, User, Phone, Lock, CreditCard, 
  Heart, ShoppingBag, MapPin, ChevronRight, CheckCircle2, 
  RefreshCcw, Save
} from 'lucide-react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(amount) || 0);
};

const Profile = () => {
  const navigate = useNavigate();
  const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const role = savedUser.role; // Lấy vai trò (buyer, seller, admin)

  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({ 
    name: savedUser.name || '', 
    email: savedUser.email || '', 
    phone: savedUser.phone || '' 
  });
  
  const [loadingInfo, setLoadingInfo] = useState(false);
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState(savedUser.address || '');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('zalopay');

  // Cấu hình các Tab hiển thị dựa theo vai trò
  const menuConfig = {
    buyer: [
      { id: 'profile', label: 'Hồ sơ cá nhân', icon: User },
      { id: 'orders', label: 'Đơn hàng của tôi', icon: ShoppingBag },
      { id: 'address', label: 'Địa chỉ nhận xe', icon: MapPin },
      { id: 'payments', label: 'Thanh toán', icon: CreditCard },
      { id: 'wishlist', label: 'Giỏ hàng', icon: Heart },
    ],
    seller: [
      { id: 'profile', label: 'Hồ sơ người bán', icon: User },
      { id: 'address', label: 'Địa chỉ showroom', icon: MapPin },
    ],
    admin: [
      { id: 'profile', label: 'Hồ sơ quản trị', icon: User },
    ]
  };

  const tabsToDisplay = menuConfig[role] || menuConfig['buyer'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profile, ordersRes] = await Promise.all([
          userService.getProfile(),
          role === 'buyer' ? API.get('/orders/my-orders') : Promise.resolve({data: []})
        ]);
        const freshData = { 
          name: profile.name || '', 
          email: profile.email || '', 
          phone: profile.phone || '',
          address: profile.address || ''
        };
        setProfileData(freshData);
        setAddress(freshData.address);
        localStorage.setItem('user', JSON.stringify({ ...savedUser, ...freshData }));
        setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
        setCartItems(cartService.getCart() || []);
      } catch (error) {
        console.error('Lỗi load profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (address.length > 3) {
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${address}&countrycodes=vn&limit=5`);
          const data = await response.json();
          setSuggestions(data.map(item => item.display_name));
        } catch (err) { console.error(err); }
      } else { setSuggestions([]); }
    }, 500); 
    return () => clearTimeout(delayDebounceFn);
  }, [address]);

  const handleUpdateProfile = async (e) => {
    if (e) e.preventDefault();
    setLoadingInfo(true);
    try {
      const payload = { name: profileData.name, phone: profileData.phone, address: address };
      await userService.updateProfile(payload);
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({ ...currentUser, ...payload }));
      alert("Cập nhật thông tin thành công!");
    } catch (error) {
      alert("Lỗi cập nhật thông tin");
    } finally {
      setLoadingInfo(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await userService.changePassword(passwordData);
      alert("Đổi mật khẩu thành công!");
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      alert("Lỗi đổi mật khẩu");
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-8 animate-fade-in">
            <form onSubmit={handleUpdateProfile} className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-8 text-blue-500">
                <User size={22} />
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Thông tin cá nhân</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Họ và Tên</label>
                  <input type="text" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl py-3.5 px-4 text-white font-bold outline-none focus:border-blue-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Số điện thoại</label>
                  {/* FIX: Đã thêm onChange để nhập được số */}
                  <input type="text" value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl py-3.5 px-4 text-white font-bold outline-none focus:border-blue-500 transition-all" />
                </div>
              </div>
              <div className="flex justify-end mt-8">
                <button type="submit" disabled={loadingInfo} className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase text-xs tracking-widest transition-all active:scale-95 shadow-lg shadow-blue-900/20">
                  {loadingInfo ? <RefreshCcw className="animate-spin" size={16}/> : <Save size={16}/>} Lưu thông tin
                </button>
              </div>
            </form>

            <form onSubmit={handleChangePassword} className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6 text-blue-500">
                <Lock size={20}/><h3 className="text-xl font-bold text-white uppercase tracking-tighter">Bảo mật tài khoản</h3>
              </div>
              <div className="space-y-6">
                <input type="password" placeholder="Mật khẩu hiện tại" value={passwordData.currentPassword} onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})} className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl p-3.5 text-white outline-none focus:border-blue-500 font-medium" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="password" placeholder="Mật khẩu mới" value={passwordData.newPassword} onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl p-3.5 text-white outline-none focus:border-blue-500 font-medium" />
                  <input type="password" placeholder="Xác nhận mật khẩu mới" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl p-3.5 text-white outline-none focus:border-blue-500 font-medium" />
                </div>
                <button type="submit" className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase text-xs tracking-widest ml-auto block transition active:scale-95 shadow-lg shadow-blue-900/20">Cập nhật mật khẩu</button>
              </div>
            </form>
          </div>
        );

      case 'address':
        return (
          <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl animate-fade-in min-h-[450px]">
            <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tighter">Địa chỉ</h3>
            <div className="relative">
              <div className="relative mt-2">
                <MapPin className="absolute left-4 top-4 text-gray-500" size={18}/>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl p-3.5 pl-12 text-white h-14 outline-none focus:border-blue-500 font-medium" placeholder="Nhập địa chỉ của bạn..." />
              </div>
              {suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-2 bg-[#1a1a1a] border border-gray-800 rounded-xl shadow-2xl max-h-60 overflow-y-auto">
                  {suggestions.map((addr, index) => (
                    <button key={index} onClick={() => { setAddress(addr); setSuggestions([]); }} className="w-full text-left px-5 py-4 text-xs text-gray-400 hover:bg-blue-600 hover:text-white border-b border-gray-800 last:border-0 transition-colors font-medium">{addr}</button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={handleUpdateProfile} className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black uppercase text-xs tracking-widest mt-8 transition active:scale-95 shadow-lg shadow-blue-900/20">LƯU ĐỊA CHỈ VÀO HỆ THỐNG</button>
          </div>
        );
      
      case 'orders':
        return (
          <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl animate-fade-in">
            <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tighter">Lịch sử giao dịch</h3>
            <div className="space-y-4">
              {orders.length === 0 ? <p className="text-gray-500">Chưa có đơn hàng nào.</p> : orders.map((order) => (
                <div key={order.id} onClick={() => navigate('/my-orders')} className="p-5 border border-gray-800 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 hover:border-blue-500/50 transition-all cursor-pointer bg-black/20 group">
                  <div className="flex gap-4 items-center w-full">
                    <img src={order.items?.[0]?.images?.split(',')?.[0]} className="w-24 h-16 object-cover rounded-xl border border-gray-700" alt="" />
                    <div><p className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors uppercase">{order.items?.[0]?.brand} {order.items?.[0]?.model_name}</p><p className="text-sm text-blue-500 font-black">Đã cọc: {formatCurrency(order.deposit_amount)}</p></div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-end">
                     <span className={`font-black text-xs uppercase tracking-widest ${order.paymentStatus === 'paid' ? 'text-emerald-500' : 'text-yellow-500'}`}>{order.paymentStatus === 'paid' ? 'Đã thanh toán' : 'Chờ xử lý'}</span>
                     <ChevronRight size={20} className="text-gray-700 group-hover:text-blue-500 transition-colors"/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl animate-fade-in">
            <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tighter">Ví liên kết</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
              {/* Layout ví như cũ nhưng bỏ in nghiêng */}
              <div onClick={() => setSelectedPayment('momo')} className={`p-6 border-2 rounded-2xl flex items-center justify-between cursor-pointer transition ${selectedPayment === 'momo' ? 'border-pink-500 bg-pink-500/5' : 'border-gray-800'}`}>
                <div className="flex items-center gap-4"><div className="w-12 h-12 bg-[#A50064] rounded-xl flex items-center justify-center font-black">M</div><p className="font-black uppercase text-sm">Ví MoMo</p></div>
                {selectedPayment === 'momo' ? <CheckCircle2 className="text-pink-500" size={24}/> : <div className="w-6 h-6 rounded-full border-2 border-gray-800"></div>}
              </div>
              <div onClick={() => setSelectedPayment('zalopay')} className={`p-6 border-2 rounded-2xl flex items-center justify-between cursor-pointer transition ${selectedPayment === 'zalopay' ? 'border-blue-500 bg-blue-500/5' : 'border-gray-800'}`}>
                <div className="flex items-center gap-4"><div className="w-12 h-12 bg-[#008FE5] rounded-xl flex items-center justify-center font-black">Z</div><p className="font-black uppercase text-sm">Ví ZaloPay</p></div>
                {selectedPayment === 'zalopay' ? <CheckCircle2 className="text-blue-500" size={24}/> : <div className="w-6 h-6 rounded-full border-2 border-gray-800"></div>}
              </div>
            </div>
          </div>
        );
      
      case 'wishlist':
        return (
          <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl animate-fade-in">
            <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tighter">Giỏ hàng</h3>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between group border-b border-gray-800 pb-4 last:border-0 text-white">
                  <div className="flex gap-5 items-center">
                    <img src={item.images?.split(',')[0]} className="w-28 h-16 object-cover rounded-xl border border-gray-800" alt="" />
                    <div><p className="font-bold uppercase">{item.brand} {item.model_name}</p><p className="text-blue-500 font-black">{formatCurrency(item.price)}</p></div>
                  </div>
                </div>
              ))}
              <button onClick={() => navigate('/cart')} className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black uppercase text-xs tracking-widest shadow-lg shadow-blue-900/20">Tiến hành đặt cọc ngay</button>
            </div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 flex flex-col lg:flex-row gap-8 min-h-[80vh]">
      <div className="w-full lg:w-1/4 flex flex-col gap-6 relative">
        <div className="bg-[#111111] border border-gray-800 rounded-[40px] p-8 flex flex-col items-center shadow-xl sticky top-24">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-4xl font-black mb-5 shadow-lg border-4 border-[#0a0a0a]">
            {profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h2 className="text-xl font-black text-white mb-1 uppercase tracking-tighter">{profileData.name || 'Người dùng'}</h2>
          <p className="text-blue-500 text-[10px] font-bold tracking-widest uppercase">{profileData.phone || 'Chưa có SĐT'}</p>
          
          <div className="w-full space-y-2 border-t border-white/5 pt-8 mt-8 pb-20">
            {tabsToDisplay.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all font-black text-[10px] uppercase tracking-[0.15em] ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}>
                <div className="flex items-center gap-3"><tab.icon size={16} /> {tab.label}</div>
                {activeTab === tab.id && <ChevronRight size={14} />}
              </button>
            ))}
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <button onClick={() => { localStorage.clear(); window.location.href='/login'; }} className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-500 hover:bg-red-500/10 transition font-black uppercase text-[10px] tracking-widest active:scale-95"><LogOut size={16} /> Đăng xuất</button>
          </div>
        </div>
      </div>
      
      <div className="flex-1">{renderTabContent()}</div>
    </div>
  );
};

export default Profile;