import React, { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';
import {
  ScrollText,
  Search,
  Filter,
  LogIn,
  LogOut,
  CarFront,
  Clock3,
  FilePenLine,
  Activity,
  Eye,
  ChevronLeft,
  ChevronRight,
  Shield,
  User,
} from 'lucide-react';

const SellerLogs = () => {
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [filters, setFilters] = useState({
    keyword: '',
    action: '',
    module: '',
  });

  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState(null);

  const fetchLogs = async (page = 1) => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: String(page),
        limit: String(pagination.limit),
      });

      if (filters.action) params.append('action', filters.action);
      if (filters.module) params.append('module', filters.module);

      const res = await API.get(`/logs/seller?${params.toString()}`);
      const data = res.data || {};

      let fetchedLogs = data.logs || [];

      if (filters.keyword.trim()) {
        const keyword = filters.keyword.trim().toLowerCase();
        fetchedLogs = fetchedLogs.filter((log) =>
          [
            log.description,
            log.action,
            log.role,
            log.module,
            JSON.stringify(log.metadata || {}),
          ]
            .join(' ')
            .toLowerCase()
            .includes(keyword)
        );
      }

      setLogs(fetchedLogs);
      setPagination({
        total: data.total || 0,
        page: data.page || page,
        limit: data.limit || 10,
        totalPages: data.totalPages || 1,
      });
    } catch (error) {
      console.error('Lỗi lấy log seller:', error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.action, filters.module]);

  const handleSearch = () => {
    fetchLogs(1);
  };

  const handleResetFilters = () => {
    setFilters({
      keyword: '',
      action: '',
      module: '',
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '--';
    return new Date(dateString).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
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

  const getModuleLabel = (module) => {
    const map = {
      auth: 'Xác thực',
      post: 'Bài đăng',
      appointment: 'Lịch hẹn',
      transaction: 'Giao dịch',
    };

    return map[module] || module || 'Hệ thống';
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

  const filteredCountText = useMemo(() => {
    if (!logs.length) return 'Không có log nào';
    return `Hiển thị ${logs.length} log`;
  }, [logs]);

  if (loading && logs.length === 0) return <Loader />;

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      <header className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
            Nhật ký hoạt động
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Theo dõi toàn bộ hoạt động liên quan đến showroom của bạn.
          </p>
        </div>

        <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#111111] border border-white/5 shadow-2xl">
          <ScrollText size={20} className="text-blue-400" />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-black">
              Tổng quan
            </p>
            <p className="text-white font-bold">{filteredCountText}</p>
          </div>
        </div>
      </header>

      <div className="bg-[#111111] p-6 md:p-8 rounded-[30px] border border-white/5 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <Filter size={18} className="text-blue-400" />
          <h2 className="text-white font-black text-lg tracking-tight">
            Bộ lọc hoạt động
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
              Tìm kiếm
            </label>
            <div className="flex items-center gap-3 px-4 h-14 rounded-2xl bg-black/20 border border-white/10">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Tìm theo mô tả, action, module..."
                value={filters.keyword}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, keyword: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
                className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
              Action
            </label>
            <select
              value={filters.action}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, action: e.target.value }))
              }
              className="w-full h-14 px-4 rounded-2xl bg-black/20 border border-white/10 text-white outline-none"
            >
              <option value="">Tất cả action</option>
              <option value="login">Đăng nhập</option>
              <option value="logout">Đăng xuất</option>
              <option value="create_car_post">Đăng bài xe</option>
              <option value="update_car_post">Cập nhật bài xe</option>
              <option value="delete_car_post">Xoá bài xe</option>
              <option value="new_appointment">Lịch hẹn mới</option>
              <option value="update_appointment_status">Cập nhật lịch hẹn</option>
              <option value="new_transaction_request">Yêu cầu giao dịch mới</option>
              <option value="update_order_status">Cập nhật đơn hàng</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
              Module
            </label>
            <select
              value={filters.module}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, module: e.target.value }))
              }
              className="w-full h-14 px-4 rounded-2xl bg-black/20 border border-white/10 text-white outline-none"
            >
              <option value="">Tất cả module</option>
              <option value="auth">Xác thực</option>
              <option value="post">Bài đăng</option>
              <option value="appointment">Lịch hẹn</option>
              <option value="transaction">Giao dịch</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={handleSearch}
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all"
          >
            Tìm kiếm
          </button>

          <button
            onClick={handleResetFilters}
            className="px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all"
          >
            Đặt lại
          </button>
        </div>
      </div>

      <div className="bg-[#111111] rounded-[30px] border border-white/5 shadow-2xl overflow-hidden">
        <div className="px-6 md:px-8 py-6 border-b border-white/5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-white font-black text-xl tracking-tight">
              Danh sách hoạt động
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Các thay đổi và sự kiện mới nhất của showroom.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="p-8 space-y-4">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="h-20 rounded-2xl bg-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : logs.length > 0 ? (
          <div className="divide-y divide-white/5">
            {logs.map((log) => (
              <div
                key={log.id}
                className="px-6 md:px-8 py-5 hover:bg-white/[0.03] transition-all"
              >
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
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
                          {getModuleLabel(log.module)}
                        </span>
                      </div>

                      <p className="text-white font-bold leading-relaxed break-words">
                        {log.description || 'Không có mô tả'}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-gray-500 font-medium">
                        <span>ID Log: #{log.id}</span>
                        <span>{formatDateTime(log.created_at)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedLog(log)}
                      className="px-4 py-2.5 rounded-xl bg-blue-600/15 hover:bg-blue-600/25 text-blue-400 border border-blue-500/20 font-bold text-sm transition-all flex items-center gap-2"
                    >
                      <Eye size={16} />
                      Chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center">
            <ScrollText size={28} className="text-gray-500 mx-auto mb-4" />
            <p className="text-white font-bold text-lg">Không có log phù hợp</p>
            <p className="text-gray-500 text-sm mt-2">
              Hãy thử thay đổi bộ lọc hoặc tìm kiếm lại.
            </p>
          </div>
        )}

        <div className="px-6 md:px-8 py-5 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 font-medium">
            Trang {pagination.page} / {pagination.totalPages}
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchLogs(Math.max(1, pagination.page - 1))}
              disabled={pagination.page <= 1}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
              Trước
            </button>

            <button
              onClick={() =>
                fetchLogs(Math.min(pagination.totalPages, pagination.page + 1))
              }
              disabled={pagination.page >= pagination.totalPages}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Sau
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-5xl max-h-[90vh] bg-[#111111] border border-white/10 rounded-[30px] shadow-2xl overflow-hidden flex flex-col">
            <div className="px-6 md:px-8 py-5 border-b border-white/5 flex items-center justify-between gap-4 shrink-0">
              <div>
                <h3 className="text-white text-2xl font-black tracking-tight">
                  Chi tiết hoạt động
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Thông tin chi tiết của log showroom.
                </p>
              </div>

              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 shrink-0"
              >
                Đóng
              </button>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <DetailRow
                  icon={<Activity size={16} className="text-blue-400" />}
                  label="Action"
                  value={getActionLabel(selectedLog.action)}
                />

                <DetailRow
                  icon={<Shield size={16} className="text-purple-400" />}
                  label="Vai trò"
                  value={selectedLog.role || 'seller'}
                />

                <DetailRow
                  icon={<User size={16} className="text-emerald-400" />}
                  label="User ID"
                  value={selectedLog.user_id}
                />

                <DetailRow
                  icon={<Clock3 size={16} className="text-rose-400" />}
                  label="Thời gian"
                  value={formatDateTime(selectedLog.created_at)}
                />

                <DetailRow
                  icon={<Activity size={16} className="text-cyan-400" />}
                  label="Module"
                  value={getModuleLabel(selectedLog.module)}
                />

                <DetailRow
                  icon={<Activity size={16} className="text-orange-400" />}
                  label="Target"
                  value={
                    selectedLog.target_type
                      ? `${selectedLog.target_type} #${selectedLog.target_id || ''}`
                      : '--'
                  }
                />

                <div className="xl:col-span-2">
                  <DetailRow
                    icon={<ScrollText size={16} className="text-amber-400" />}
                    label="Mô tả"
                    value={selectedLog.description || '--'}
                    multiline
                  />
                </div>

                <div className="xl:col-span-2">
                  <div className="rounded-2xl bg-black/20 border border-white/5 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <ScrollText size={16} className="text-blue-400" />
                      <p className="text-xs font-black uppercase tracking-widest text-gray-500">
                        Metadata
                      </p>
                    </div>

                    <pre className="w-full max-h-[320px] overflow-auto rounded-2xl bg-black/30 border border-white/10 p-4 text-sm text-gray-300 whitespace-pre-wrap break-words">
                      {JSON.stringify(selectedLog.metadata || {}, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailRow = ({ icon, label, value, multiline = false }) => (
  <div className="rounded-2xl bg-black/20 border border-white/5 p-4 h-full">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <p className="text-xs font-black uppercase tracking-widest text-gray-500">
        {label}
      </p>
    </div>

    <p
      className={`text-white font-bold break-words ${
        multiline ? 'leading-relaxed whitespace-pre-wrap' : ''
      }`}
    >
      {value}
    </p>
  </div>
);

export default SellerLogs;