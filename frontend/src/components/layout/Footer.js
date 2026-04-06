import React from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, CarFront } from 'lucide-react';

const Footer = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // --- LOGIC CÔ LẬP ---
  // Ẩn Footer nếu là Seller/Admin đang ở trong các trang quản trị
  const isDashboardPage = location.pathname.startsWith('/seller') || location.pathname.startsWith('/admin');
  const shouldHideFooter = (user?.role === 'seller' || user?.role === 'admin') && isDashboardPage;

  if (shouldHideFooter) return null;

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Cột 1: Thương hiệu */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                <CarFront className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-black tracking-tighter text-white">
                Car<span className="text-blue-500">Hub</span>
              </h3>
            </div>
            <p className="text-gray-500 leading-relaxed font-medium">
              Nền tảng giao dịch siêu xe hạng sang hàng đầu Việt Nam. Nơi niềm đam mê tốc độ và sự đẳng cấp hội tụ.
            </p>
            <div className="flex space-x-5">
              <SocialIcon Icon={Facebook} hoverColor="hover:text-blue-500" />
              <SocialIcon Icon={Instagram} hoverColor="hover:text-pink-500" />
              <SocialIcon Icon={Twitter} hoverColor="hover:text-blue-400" />
            </div>
          </div>

          {/* Cột 2: Khám phá */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest">Khám phá</h4>
            <ul className="space-y-4">
              <FooterLink href="/inventory" label="Bộ sưu tập xe" />
              <FooterLink href="/register" label="Hợp tác bán hàng" />
              <FooterLink href="/" label="Đặc quyền thành viên" />
              <FooterLink href="/" label="Tin tức & Sự kiện" />
            </ul>
          </div>

          {/* Cột 3: Hỗ trợ */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest">Dịch vụ</h4>
            <ul className="space-y-4">
              <FooterLink href="/" label="Chính sách bảo mật" />
              <FooterLink href="/" label="Điều khoản sử dụng" />
              <FooterLink href="/" label="Quy trình thanh toán" />
              <FooterLink href="/" label="Hệ thống bảo hành" />
            </ul>
          </div>

          {/* Cột 4: Liên hệ */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest">Liên hệ</h4>
            <ul className="space-y-5">
              <li className="flex items-start space-x-4 group text-gray-500 hover:text-gray-300 transition-colors">
                <Phone size={20} className="text-blue-500 shrink-0" />
                <span className="font-medium">+84 123 456 789</span>
              </li>
              <li className="flex items-start space-x-4 group text-gray-500 hover:text-gray-300 transition-colors">
                <Mail size={20} className="text-blue-500 shrink-0" />
                <span className="font-medium">concierge@carhub.com</span>
              </li>
              <li className="flex items-start space-x-4 group text-gray-500 hover:text-gray-300 transition-colors">
                <MapPin size={20} className="text-blue-500 shrink-0" />
                <span className="font-medium text-sm leading-relaxed">
                  Khu công nghệ cao, TP. Thủ Đức,<br />TP. Hồ Chí Minh, Việt Nam
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bản quyền */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs font-bold uppercase tracking-widest">
          <p>© 2026 CarHub Project. All Rights Reserved.</p>
          <p className="text-blue-500/50">Designed for Modern Excellence</p>
        </div>
      </div>
    </footer>
  );
};

// Component phụ cho link
const FooterLink = ({ href, label }) => (
  <li>
    <a href={href} className="text-gray-500 hover:text-blue-500 font-semibold transition-all duration-300 flex items-center group">
      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 mr-0 group-hover:mr-2 transition-all"></span>
      {label}
    </a>
  </li>
);

// Component phụ cho icon mạng xã hội
const SocialIcon = ({ Icon, hoverColor }) => (
  <Icon 
    size={22} 
    className={`text-gray-600 ${hoverColor} cursor-pointer transition-all duration-300 transform hover:scale-110`} 
  />
);

export default Footer;