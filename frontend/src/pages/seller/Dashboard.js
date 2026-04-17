import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Car,
  Clock3,
  PlusCircle,
  ClipboardList,
  Users,
  TrendingUp,
  BarChart3,
  ScrollText,
  LogIn,
  LogOut,
  FilePenLine,
  CarFront,
  Activity,
  Eye,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [stats, setStats] = useState({
    activeCars: 0,
    pendingCars: 0,
    viewingRequests: 0,
    transactionRequests: 0,
    totalRevenue: 0,
    chartData: [],
  });

  const [recentLogs, setRecentLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [logsLoading, setLogsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await API.get('/cars/seller/stats');

        setStats({
          activeCars: res.data?.activeCars || 0,
          pendingCars: res.data?.pendingCars || 0,
          viewingRequests: res.data?.viewingRequests || 0,
          transactionRequests: res.data?.transactionRequests || 0,
          totalRevenue: res.data?.totalRevenue || 0,
          chartData: res.data?.chartData || [
            { name: 'Tháng 1', value: 400000000 },
            { name: 'Tháng 2', value: 300000000 },
            { name: 'Tháng 3', value: 2000000000 },
            { name: 'Tháng 4', value: res.data?.totalRevenue || 3200000000 },
          ],
        });
      } catch (err) {
        console.error('Lỗi lấy thống kê seller:', err);
      } finally {
        setLoading(false);
      }
    };

    const fetchRecentLogs = async () => {
      try {
        setLogsLoading(true);
        const res = await API.get('/logs/seller?page=1&limit=5');
        setRecentLogs(res.data?.logs || []);
      } catch (err) {
        console.error('Lỗi lấy log seller:', err);
        setRecentLogs([]);
      } finally {
        setLogsLoading(false);
      }
    };

    fetchStats();
    fetchRecentLogs();
  }, []);

  const formatCurrency = (value) =>
    `${new Intl.NumberFormat('vi-VN').format(value || 0)}đ`;

  const formatDateTime = (dateString) => {
    if (!dateString) return '--';
    return new Date(dateString).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getActionLabel = (action) => {
    const map = {
      login: 'Đăng nhập',
      logout: 'Đăng xuất',
      create_car_post: 'Đăng bài xe',
      update_car_post: 'Cập nhật bài xe',
      delete_car_post: 'Xoá bài xe',
      approve_car_post: 'Duyệt bài xe',
      new_appointment: 'Lịch hẹn mới',
      update_appointment_status: 'Cập nhật lịch hẹn',
      new_transaction_request: 'Yêu cầu giao dịch mới',
      update_order_status: 'Cập nhật đơn hàng',
    };

    return map[action] || action || 'Hoạt động';
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'login':
        return <LogIn size={16} className="text-emerald-400" />;
      case 'logout':
        return <LogOut size={16} className="text-rose-400" />;
      case 'create_car_post':
      case 'update_car_post':
      case 'delete_car_post':
      case 'approve_car_post':
        return <CarFront size={16} className="text-blue-400" />;
      case 'new_appointment':
      case 'update_appointment_status':
        return <Clock3 size={16} className="text-amber-400" />;
      case 'new_transaction_request':
      case 'update_order_status':
        return <FilePenLine size={16} className="text-purple-400" />;
      default:
        return <Activity size={16} className="text-gray-400" />;
    }
  };

  const getActionBadgeClass = (action) => {
    switch (action) {
      case 'login':
        return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20';
      case 'logout':
        return 'bg-rose-500/15 text-rose-400 border border-rose-500/20';
      case 'create_car_post':
      case 'update_car_post':
      case 'delete_car_post':
      case 'approve_car_post':
        return 'bg-blue-500/15 text-blue-400 border border-blue-500/20';
      case 'new_appointment':
      case 'update_appointment_status':
        return 'bg-amber-500/15 text-amber-400 border border-amber-500/20';
      case 'new_transaction_request':
      case 'update_order_status':
        return 'bg-purple-500/15 text-purple-400 border border-purple-500/20';
      default:
        return 'bg-white/10 text-gray-300 border border-white/10';
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
            Chào mừng, {user.name}
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Hệ thống quản trị showroom của bạn.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/seller/logs')}
            className="flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white px-6 py-4 rounded-2xl font-bold border border-white/10 transition-all active:scale-95"
          >
            <ScrollText size={20} />
            Nhật ký hoạt động
          </button>

          <button
            onClick={() => navigate('/seller/post-car')}
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-[0_10px_30px_rgba(37,99,235,0.3)] transition-all active:scale-95"
          >
            <PlusCircle size={20} />
            Đăng tin bán xe mới
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        <StatCard
          title="Xe đang bán"
          value={stats.activeCars}
          icon={<Car className="text-blue-500" />}
          trend="Hoạt động"
          onClick={() => navigate('/seller/manage-cars?status=active')}
        />

        <StatCard
          title="Chờ phê duyệt"
          value={stats.pendingCars}
          icon={<Clock3 className="text-amber-500" />}
          trend="Đang xử lý"
          highlight
          onClick={() => navigate('/seller/manage-cars?status=pending')}
        />

        <StatCard
          title="Hẹn xem xe"
          value={stats.viewingRequests}
          icon={<Users className="text-purple-500" />}
          trend="Lịch hẹn"
          onClick={() => navigate('/seller/view-requests?status=pending')}
        />

        <StatCard
          title="Yêu cầu giao dịch"
          value={stats.transactionRequests}
          icon={<ClipboardList className="text-emerald-500" />}
          trend="Đơn hàng"
          onClick={() => navigate('/seller/orders?status=pending')}
        />
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-[1.4fr_1fr] gap-8">
        <div className="bg-[#111111] p-10 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
              <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-4">
                Phân tích doanh thu
              </h3>
              <div className="flex items-baseline gap-4 flex-wrap">
                <p className="text-5xl font-black text-white tracking-tighter break-all">
                  {formatCurrency(stats.totalRevenue)}
                </p>
                <div className="px-3 py-1 bg-emerald-500/10 rounded-xl text-emerald-500 text-sm font-black flex items-center gap-1 border border-emerald-500/20">
                  <TrendingUp size={16} /> +12.8%
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-3">
                <BarChart3 size={20} className="text-blue-500" />
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                  Hiệu suất tháng này
                </span>
              </div>
            </div>
          </div>

          <div className="h-[400px] w-full mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#ffffff05"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 700 }}
                  dy={10}
                />

                <YAxis hide />

                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111',
                    border: '1px solid #ffffff10',
                    borderRadius: '15px',
                  }}
                  itemStyle={{ color: '#2563eb', fontWeight: 'bold' }}
                  formatter={(value) => formatCurrency(Number(value))}
                />

                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111111] p-8 rounded-[35px] border border-white/5 shadow-2xl">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-3">
                Nhật ký hoạt động
              </h3>
              <p className="text-white text-2xl font-black tracking-tight">
                Hoạt động gần đây
              </p>
              <p className="text-gray-500 mt-2 text-sm font-medium">
                Theo dõi nhanh các thay đổi mới nhất của showroom.
              </p>
            </div>

            <button
              onClick={() => navigate('/seller/logs')}
              className="shrink-0 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-all"
            >
              Xem tất cả
            </button>
          </div>

          <div className="space-y-4">
            {logsLoading ? (
              <div className="space-y-3">
                {[...Array(4)].map((_, index) => (
                  <div
                    key={index}
                    className="h-20 rounded-2xl bg-white/5 animate-pulse"
                  />
                ))}
              </div>
            ) : recentLogs.length > 0 ? (
              recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-5 rounded-2xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.05] transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="mt-1 p-3 rounded-2xl bg-white/5 border border-white/5 shrink-0">
                        {getActionIcon(log.action)}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span
                            className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider ${getActionBadgeClass(
                              log.action
                            )}`}
                          >
                            {getActionLabel(log.action)}
                          </span>

                          <span className="text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider bg-white/5 text-gray-400 border border-white/5">
                            {log.module || 'system'}
                          </span>
                        </div>

                        <p className="text-white font-bold leading-relaxed break-words">
                          {log.description || 'Không có mô tả'}
                        </p>

                        <p className="text-gray-500 text-xs font-medium mt-2">
                          {formatDateTime(log.created_at)}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate('/seller/logs')}
                      className="shrink-0 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 transition-all"
                      title="Xem nhật ký"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
                <ScrollText size={24} className="text-gray-500 mx-auto mb-3" />
                <p className="text-white font-bold">Chưa có dữ liệu log</p>
                <p className="text-gray-500 text-sm mt-2">
                  Khi có hoạt động mới, log sẽ hiển thị ở đây.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, highlight, onClick }) => (
  <button
    onClick={onClick}
    className="w-full text-left p-8 bg-[#111111] rounded-[35px] border border-white/5 shadow-2xl hover:border-blue-500/30 transition-all duration-500 group relative overflow-hidden active:scale-[0.99]"
  >
    <div className="flex justify-between items-start mb-6 relative z-10">
      <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-blue-500/20 transition-colors">
        {icon}
      </div>
      <span
        className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider ${
          highlight
            ? 'bg-amber-500/20 text-amber-400'
            : 'bg-blue-500/20 text-blue-400'
        }`}
      >
        {trend}
      </span>
    </div>

    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 relative z-10">
      {title}
    </p>

    <h4 className="text-4xl font-black text-white tracking-tighter leading-none relative z-10 break-words">
      {value}
    </h4>

    <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 shadow-2xl" />
  </button>
);

export default Dashboard;