import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';

// --- LAYOUT COMPONENTS ---
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/shared/ProtectedRoute';

// --- COMMON PAGES ---
import Home from './pages/common/Home';
import CarDetail from './pages/common/CarDetail';
import Login from './pages/common/Login';
import Register from './pages/common/Register';
import NotFound from './pages/common/NotFound';
import Profile from './pages/common/Profile';
import ForgotPassword from './pages/common/ForgotPassword';
import ResetPassword from './pages/common/ResetPassword';

// --- BUYER PAGES ---
import Inventory from './pages/buyer/Inventory';
import Cart from './pages/buyer/Cart';
import Checkout from './pages/buyer/Checkout';
import MyOrders from './pages/buyer/MyOrders';
import FakeZaloPayGateway from './pages/buyer/FakeZaloPayGateway';
import PaymentResult from "./pages/buyer/PaymentResult";
import FakeMomoGateway from './pages/buyer/FakeMomoGateway';

// --- SELLER PAGES ---
import SellerDashboard from './pages/seller/Dashboard';
import PostCar from './pages/seller/PostCar';
import ManageCars from './pages/seller/ManageCars';
import OrderRequests from './pages/seller/OrderRequests';
import EditCar from './pages/seller/EditCar';
import ViewRequests from './pages/seller/ViewRequests';
import SellerLayout from './components/layout/SellerLayout';
import SellerLogs from "./pages/seller/SellerLogs";

// --- ADMIN PAGES ---
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ApproveCars from './pages/admin/ApproveCars';
import AllOrders from './pages/admin/AllOrders';
import Revenue from './pages/admin/Revenue';
import AllCars from './pages/admin/AllCars';
import AdminLayout from './components/layout/AdminLayout';
import AdminLogs from './pages/admin/AdminLogs';


// --- COMPONENT BẢO VỆ TRANG CHỦ ---
const HomeWrapper = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  // Nếu là Seller hoặc Admin, đá văng khỏi trang chủ người mua ngay lập tức
  if (user?.role === 'seller') return <Navigate to="/seller/dashboard" replace />;
  if (user?.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  
  return <Home />;
};

function AppContent() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // Kiểm tra xem trang hiện tại có phải là trang quản trị không
  const isDashboardPage = location.pathname.startsWith('/seller') || location.pathname.startsWith('/admin');
  
  // Chỉ ẩn Layout chung khi user có quyền quản lý VÀ đang ở trang quản trị
  const shouldHideLayout = (user?.role === 'seller' || user?.role === 'admin') && isDashboardPage;

  return (
    // Thay đổi màu nền linh hoạt: Dashboard dùng màu sáng, Web chính dùng màu tối
    <div className={`flex flex-col min-h-screen ${shouldHideLayout ? 'bg-[#f8f9fa]' : 'bg-[#0a0a0a] text-white'}`}>
      
      {/* Navbar chỉ hiện ở trang công cộng hoặc dành cho Buyer */}
      {!shouldHideLayout && <Navbar />}

      {/* Main content: Dashboard sẽ bỏ container/padding để Sidebar sát mép màn hình */}
      <main className={`${shouldHideLayout ? 'grow' : 'grow container mx-auto px-4 py-8'}`}>
        <Routes>
          {/* --- PUBLIC ROUTES --- */}
          <Route path="/" element={<HomeWrapper />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

{/* --- SELLER ROUTES --- */}
<Route element={<ProtectedRoute allowedRoles={['seller']} />}>
  <Route element={<SellerLayout />}> 
    {/* Tất cả các trang bên dưới sẽ tự động có Sidebar của SellerLayout */}
    <Route path="/seller/dashboard" element={<SellerDashboard />} />
    <Route path="/seller/manage-cars" element={<ManageCars />} />
    <Route path="/seller/post-car" element={<PostCar />} />
    <Route path="/seller/edit-car/:id" element={<EditCar />} />
    <Route path="/seller/orders" element={<OrderRequests />} />
    <Route path="/seller/view-requests" element={<ViewRequests />} />
    <Route path="/seller/logs" element={<SellerLogs />} />
  </Route>
</Route>
          {/* --- ADMIN ROUTES (Cô lập hoàn toàn) --- */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<ManageUsers />} />
              <Route path="/admin/all-cars" element={<AllCars />} />
              <Route path="/admin/approve-cars" element={<ApproveCars />} />
              <Route path="/admin/all-orders" element={<AllOrders />} />
              <Route path="/admin/revenue" element={<Revenue />} />
              <Route path="/admin/logs" element={<AdminLogs />} />
            </Route>
          </Route>

          {/* --- PROFILE & BUYER FEATURES --- */}
          <Route element={<ProtectedRoute allowedRoles={['buyer', 'seller', 'admin']} />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/fake-zalopay-gateway" element={<FakeZaloPayGateway />} />
            <Route path="/fake-momo-gateway" element={<FakeMomoGateway />} />
            <Route path="/payment-result" element={<PaymentResult />} />
          </Route>

          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" />} />
        </Routes>
      </main>

      {/* Footer cũng ẩn đi đối với quản trị viên */}
      {!shouldHideLayout && <Footer />}
    </div>
  );
}

function App() {
  const googleClientId = "235420707733-hhvqgvqjfchn9fr1u2p9vmju8cfqnrcc.apps.googleusercontent.com";

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <Router>
        <AppContent />
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;