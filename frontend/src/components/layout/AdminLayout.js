import React from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Car,
  ClipboardList,
  DollarSign,
  User,
  LogOut,
  ChevronRight,
} from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      {/* --- SIDEBAR CỐ ĐỊNH --- */}
      <aside className="w-72 bg-[#050816]/50 backdrop-blur-xl border-r border-white/5 flex flex-col p-8 sticky top-0 h-screen shrink-0">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
            <ShieldCheck className="text-white" size={22} />
          </div>
          <div>
            <h2 className="text-lg font-black leading-none">CarHub</h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-bold mt-1.5">
              Admin Panel
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarNavItem
            icon={<LayoutDashboard size={20} />}
            label="Tổng quan"
            to="/admin/dashboard"
            active={location.pathname === '/admin/dashboard'}
          />

          <SidebarNavItem
            icon={<Users size={20} />}
            label="Quản lý người dùng"
            to="/admin/users"
            active={location.pathname === '/admin/users'}
          />

          <SidebarNavItem
            icon={<Car size={20} />}
            label="Quản lý bài đăng xe"
            to="/admin/all-cars"
            active={location.pathname === '/admin/all-cars'}
          />

          <SidebarNavItem
            icon={<ClipboardList size={20} />}
            label="Quản lý đơn hàng"
            to="/admin/all-orders"
            active={location.pathname === '/admin/all-orders'}
          />

          <SidebarNavItem
            icon={<DollarSign size={20} />}
            label="Quản lý doanh thu"
            to="/admin/revenue"
            active={location.pathname === '/admin/revenue'}
          />
        </nav>

        <div className="pt-6 border-t border-white/5 space-y-2">
          <SidebarNavItem
            icon={<User size={20} />}
            label="Hồ sơ cá nhân"
            to="/profile"
            active={location.pathname === '/profile'}
          />

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-all font-bold group"
          >
            <LogOut
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-sm">Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* --- NỘI DUNG BÊN PHẢI --- */}
      <main className="flex-1 p-12 overflow-y-auto bg-[#0a0a0a]">
        <Outlet />
      </main>
    </div>
  );
};

const SidebarNavItem = ({ icon, label, to, active }) => (
  <Link
    to={to}
    className={`flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group ${
      active
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 font-bold'
        : 'text-gray-500 hover:bg-white/5 hover:text-white'
    }`}
  >
    <div className="flex items-center gap-4">
      {icon}
      <span className="text-sm">{label}</span>
    </div>

    <ChevronRight
      size={14}
      className={`opacity-0 group-hover:opacity-100 transition-all ${
        active ? 'opacity-100' : ''
      }`}
    />
  </Link>
);

export default AdminLayout;