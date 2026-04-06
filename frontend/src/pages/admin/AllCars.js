import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';
import {
  Car,
  Search,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Filter,
} from 'lucide-react';

const AllCars = () => {
  const navigate = useNavigate();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await API.get('/cars/admin/all');

      const carsData = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.cars)
        ? res.data.cars
        : Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setCars(carsData);
    } catch (err) {
      console.error('Lỗi lấy danh sách tất cả xe:', err);
      setError('Không thể tải danh sách xe trong hệ thống.');
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const formatCurrency = (value) =>
    `${new Intl.NumberFormat('vi-VN').format(value || 0)}đ`;

  const formatDate = (date) => {
    if (!date) return '---';
    return new Date(date).toLocaleDateString('vi-VN');
  };

  const normalizeStatus = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'confirmed':
      case 'approved':
        return 'approved';
      case 'pending':
        return 'pending';
      case 'rejected':
        return 'rejected';
      case 'hidden':
        return 'hidden';
      case 'sold':
        return 'sold';
      default:
        return 'unknown';
    }
  };

  const getStatusMeta = (status) => {
    const normalized = normalizeStatus(status);

    switch (normalized) {
      case 'approved':
        return {
          text: 'Đã duyệt',
          className:
            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
        };
      case 'pending':
        return {
          text: 'Chờ duyệt',
          className:
            'bg-amber-500/10 text-amber-400 border border-amber-500/20',
        };
      case 'rejected':
        return {
          text: 'Từ chối',
          className: 'bg-red-500/10 text-red-400 border border-red-500/20',
        };
      case 'hidden':
        return {
          text: 'Đã ẩn',
          className:
            'bg-gray-500/10 text-gray-300 border border-gray-500/20',
        };
      case 'sold':
        return {
          text: 'Đã bán',
          className:
            'bg-blue-500/10 text-blue-400 border border-blue-500/20',
        };
      default:
        return {
          text: status || 'Không xác định',
          className: 'bg-white/5 text-gray-300 border border-white/10',
        };
    }
  };

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const fullName =
        `${car.brand || ''} ${car.model_name || ''}`.toLowerCase();
      const sellerName = `${car.seller_name || ''}`.toLowerCase();
      const keyword = search.trim().toLowerCase();

      const matchSearch =
        !keyword ||
        fullName.includes(keyword) ||
        sellerName.includes(keyword) ||
        String(car.id).includes(keyword);

      const normalized = normalizeStatus(car.status);
      const matchStatus =
        statusFilter === 'all' || normalized === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [cars, search, statusFilter]);

  const handleUpdateStatus = async (carId, nextStatus) => {
  try {
    setActionLoadingId(carId);

    await API.put(`/cars/approve/${carId}`, {
      status: nextStatus,
    });

    setCars((prev) =>
      prev.map((car) =>
        car.id === carId ? { ...car, status: nextStatus } : car
      )
    );
  } catch (err) {
    console.error(`Lỗi cập nhật trạng thái xe #${carId}:`, err);
    alert('Không thể cập nhật trạng thái bài đăng.');
  } finally {
    setActionLoadingId(null);
  }
};

  const confirmAndUpdateStatus = (carId, nextStatus, message) => {
    if (actionLoadingId === carId) return;

    const confirmed = window.confirm(message);
    if (!confirmed) return;

    handleUpdateStatus(carId, nextStatus);
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-white">
            Tất cả xe trong hệ thống
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Kiểm soát, duyệt và theo dõi toàn bộ bài đăng xe từ seller.
          </p>
        </div>

        <button
          onClick={fetchCars}
          className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_10px_30px_rgba(37,99,235,0.25)] transition-all active:scale-95"
        >
          <RefreshCw size={18} />
          Làm mới dữ liệu
        </button>
      </div>

      <div className="bg-[#111111] border border-white/5 rounded-[30px] p-5 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Tìm theo mã xe, tên xe, người bán..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 rounded-2xl pl-11 pr-4 py-3 outline-none focus:border-blue-500/40"
            />
          </div>

          <div className="relative">
            <Filter
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none bg-white/5 border border-white/10 text-white rounded-2xl pl-11 pr-4 py-3 outline-none focus:border-blue-500/40"
            >
              <option value="all" className="bg-[#111111]">
                Tất cả trạng thái
              </option>
              <option value="pending" className="bg-[#111111]">
                Chờ duyệt
              </option>
              <option value="approved" className="bg-[#111111]">
                Đã duyệt
              </option>
              <option value="rejected" className="bg-[#111111]">
                Từ chối
              </option>
              <option value="hidden" className="bg-[#111111]">
                Đã ẩn
              </option>
              <option value="sold" className="bg-[#111111]">
                Đã bán
              </option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-5 py-4 rounded-2xl">
          {error}
        </div>
      )}

      <div className="bg-[#111111] border border-white/5 rounded-[36px] overflow-hidden shadow-2xl">
        {filteredCars.length === 0 ? (
          <div className="px-8 py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Car size={28} className="text-gray-500" />
            </div>
            <h3 className="text-white text-lg font-bold">
              Không có bài đăng phù hợp
            </h3>
            <p className="text-gray-500 mt-2">
              Hãy thử đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1180px] text-left">
              <thead className="bg-[#0c1220] text-gray-500 text-xs uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-5">Tên xe</th>
                  <th className="px-6 py-5">Người bán</th>
                  <th className="px-6 py-5">Giá</th>
                  <th className="px-6 py-5">Trạng thái</th>
                  <th className="px-6 py-5">Ngày đăng</th>
                  <th className="px-6 py-5 text-right">Hành động</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5 text-sm">
                {filteredCars.map((car) => {
                  const status = getStatusMeta(car.status);
                  const normalized = normalizeStatus(car.status);
                  const isActing = actionLoadingId === car.id;

                  return (
                    <tr
                      key={car.id}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="px-6 py-5">
                        <div className="text-white font-semibold text-[15px]">
                          {car.brand} {car.model_name}
                        </div>
                        <div className="text-gray-500 text-xs mt-1">
                          {car.year ? `Năm ${car.year}` : 'Chưa có năm sản xuất'}
                        </div>
                      </td>

                      <td className="px-6 py-5 text-white whitespace-nowrap">
                        {car.seller_name || `Seller #${car.seller_id}`}
                      </td>

                      <td className="px-6 py-5 font-bold text-white whitespace-nowrap">
                        {formatCurrency(car.price)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center rounded-xl px-3 py-1 text-xs font-bold ${status.className}`}
                        >
                          {status.text}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-gray-500 whitespace-nowrap">
                        {formatDate(car.created_at)}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2 flex-wrap">
                          {normalized === 'approved' && (
                            <button
                              onClick={() => navigate(`/car/${car.id}`)}
                              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition"
                              title="Xem trang sản phẩm"
                            >
                              <Eye size={16} />
                            </button>
                          )}

                          {normalized === 'pending' && (
                            <>
                              <button
                                onClick={() =>
                                  confirmAndUpdateStatus(
                                    car.id,
                                    'approved',
                                    'Bạn có chắc muốn duyệt bài đăng này?'
                                  )
                                }
                                disabled={isActing}
                                className="px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Duyệt bài"
                              >
                                <CheckCircle2 size={16} />
                              </button>

                              <button
                                onClick={() =>
                                  confirmAndUpdateStatus(
                                    car.id,
                                    'rejected',
                                    'Bạn có chắc muốn từ chối bài đăng này?'
                                  )
                                }
                                disabled={isActing}
                                className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Từ chối bài"
                              >
                                <XCircle size={16} />
                              </button>
                            </>
                          )}

                          {normalized === 'approved' && (
                            <button
                              onClick={() =>
                                confirmAndUpdateStatus(
                                  car.id,
                                  'hidden',
                                  'Bạn có chắc muốn ẩn bài đăng này?'
                                )
                              }
                              disabled={isActing}
                              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Ẩn bài"
                            >
                              <EyeOff size={16} />
                            </button>
                          )}

                          {normalized === 'hidden' && (
                            <button
                              onClick={() =>
                                confirmAndUpdateStatus(
                                  car.id,
                                  'approved',
                                  'Bạn có chắc muốn hiện lại bài đăng này?'
                                )
                              }
                              disabled={isActing}
                              className="px-3 py-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Hiện lại bài"
                            >
                              <Eye size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllCars;