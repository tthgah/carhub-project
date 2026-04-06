import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  CarFront,
  ShoppingCart,
  LogOut,
  Menu,
  X,
  PlusCircle,
  LayoutDashboard,
  ReceiptText,
  ChevronRight,
  User,
  ShieldCheck,
} from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const role = user?.role;

  // Giỏ hàng chỉ dành cho Buyer
  const cartCount = role === 'buyer' ? JSON.parse(localStorage.getItem('cart') || '[]').length : 0;

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setIsMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setIsMenuOpen(false);

  // --- LOGIC QUAN TRỌNG ---
  // Nếu là Seller hoặc Admin đang ở trong "vùng quản trị" thì ẩn Navbar này đi 
  // (Vì App.js đã bao hàm logic này, nhưng check thêm ở đây để đảm bảo an toàn layout)
  const isDashboardPage = location.pathname.startsWith('/seller') || location.pathname.startsWith('/admin');
  if ((role === 'seller' || role === 'admin') && isDashboardPage) return null;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#050816]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="h-20 flex items-center justify-between">
            
            {/* 1. LOGO */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_10px_30px_rgba(37,99,235,0.4)] group-hover:scale-105 transition duration-300">
                <CarFront className="text-white" size={22} />
              </div>
              <div className="leading-tight">
                <p className="text-[11px] uppercase tracking-[0.25em] text-blue-300/70 font-semibold italic">premium auto</p>
                <h1 className="text-2xl font-black tracking-tight text-white">
                  Car<span className="text-blue-500">Hub</span>
                </h1>
              </div>
            </Link>

            {/* 2. CỤM NÚT ĐIỀU KHIỂN */}
            <div className="flex items-center gap-3 shrink-0">
              {token ? (
                /* HIỂN THỊ KHI ĐÃ ĐĂNG NHẬP */
                <div className="flex items-center gap-3">
                  
                  {/* Icon Giỏ hàng chỉ hiện cho Người mua */}
                  {role === 'buyer' && (
                    <Link
                      to="/cart"
                      className="group flex items-center gap-3 px-5 h-12 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-blue-600/10 hover:border-blue-500/20 transition-all duration-300 text-slate-200"
                    >
                      <div className="relative">
                        <ShoppingCart size={19} className="group-hover:text-blue-400 transition" />
                        <span className="absolute -top-2 -right-2.5 bg-blue-600 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold text-white border-2 border-[#050816]">
                          {cartCount}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-white hidden sm:block">Giỏ hàng</span>
                    </Link>
                  )}

                  {/* Nút Vào Dashboard cho Seller/Admin (Nếu họ đang ở trang ngoài) */}
                  {(role === 'seller' || role === 'admin') && (
                    <Link
                      to={role === 'seller' ? "/seller/dashboard" : "/admin/dashboard"}
                      className="hidden md:flex items-center gap-2 px-5 h-12 rounded-2xl bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      <LayoutDashboard size={18} />
                      Quản lý
                    </Link>
                  )}

                  {/* Nút Menu Danh mục */}
                  <button
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className={`group flex items-center gap-3 px-5 h-12 rounded-2xl border transition-all duration-300 ${
                      isMenuOpen 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]' 
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-slate-200'
                    }`}
                  >
                    {isMenuOpen ? <X size={20} /> : <Menu size={20} className="group-hover:rotate-90 transition duration-300" />}
                    <span className="text-sm font-semibold hidden sm:block">
                      {role === 'buyer' ? 'Danh mục' : 'Tài khoản'}
                    </span>
                  </button>
                </div>
              ) : (
                /* HIỂN THỊ KHI CHƯA ĐĂNG NHẬP */
                <div className="flex items-center gap-3">
                  <Link 
                    to="/login" 
                    className="px-6 h-12 flex items-center justify-center rounded-2xl text-sm font-bold text-slate-300 hover:text-white hover:bg-white/5 transition"
                  >
                    Đăng nhập
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-6 h-12 flex items-center justify-center rounded-2xl bg-blue-600 hover:bg-blue-700 text-sm font-bold text-white shadow-[0_10px_20px_rgba(37,99,235,0.2)] transition active:scale-95"
                  >
                    Đăng ký ngay
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* DROPDOWN MENU */}
      {isMenuOpen && token && (
        <div className="fixed inset-0 top-0 z-40 bg-black/60 backdrop-blur-xl animate-fade-in" onClick={closeMenu}>
          <div 
            className="absolute top-24 right-4 lg:right-10 w-full max-w-sm rounded-[32px] border border-white/10 bg-[#070b1d]/95 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)] animate-slide-in-right" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-3">
              {/* Menu cho Buyer */}
              {role === 'buyer' && (
                <>
                  <MenuCard to="/inventory" icon={<CarFront size={20}/>} title="Mua xe" sub="Danh sách xe đang bán" onClick={closeMenu} color="blue" />
                  <MenuCard to="/my-orders" icon={<ReceiptText size={20}/>} title="Đơn hàng" sub="Theo dõi trạng thái" onClick={closeMenu} color="emerald" />
                  <MenuCard to="/profile" icon={<User size={20}/>} title="Hồ sơ cá nhân" sub="Cập nhật thông tin" onClick={closeMenu} color="violet" />
                </>
              )}

              {/* Menu cho Seller */}
              {role === 'seller' && (
                <>
                  <MenuCard to="/seller/dashboard" icon={<LayoutDashboard size={20}/>} title="Dashboard" sub="Vào trang quản trị" onClick={closeMenu} color="blue" />
                  <MenuCard to="/seller/post-car" icon={<PlusCircle size={20}/>} title="Đăng tin" sub="Thêm xe mới vào kho" onClick={closeMenu} color="emerald" />
                  <MenuCard to="/profile" icon={<User size={20}/>} title="Hồ sơ" sub="Tài khoản cá nhân" onClick={closeMenu} color="violet" />
                </>
              )}

              {/* Menu cho Admin */}
              {role === 'admin' && (
                <>
                  <MenuCard to="/admin/dashboard" icon={<ShieldCheck size={20}/>} title="Hệ thống" sub="Vào trang quản trị Admin" onClick={closeMenu} color="blue" />
                  <MenuCard to="/profile" icon={<User size={20}/>} title="Hồ sơ" sub="Tài khoản cá nhân" onClick={closeMenu} color="violet" />
                </>
              )}

              {/* Nút Đăng xuất */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-between p-5 rounded-2xl border border-red-500/10 bg-red-500/5 hover:bg-red-500/10 transition group mt-6 active:scale-95"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-500">
                    <LogOut size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-red-500">Đăng xuất</p>
                    <p className="text-xs text-red-400/60 font-medium italic">Thoát phiên làm việc</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-red-900 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const MenuCard = ({ to, icon, title, sub, onClick, color }) => {
  const colorMap = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  };
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center justify-between p-5 rounded-2xl border ${colorMap[color] || 'border-white/5 bg-white/[0.02] text-white'} hover:border-white/20 hover:bg-white/[0.05] transition group active:scale-[0.98]`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white/5`}>
          {icon}
        </div>
        <div>
          <p className="font-bold text-white text-base">{title}</p>
          <p className="text-xs text-slate-500 font-medium tracking-wide">{sub}</p>
        </div>
      </div>
      <ChevronRight size={18} className="text-slate-700 group-hover:text-white group-hover:translate-x-1 transition" />
    </Link>
  );
};

export default Navbar;