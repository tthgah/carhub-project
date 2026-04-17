import React, { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import {
  Download,
  RefreshCw,
  Search,
  Filter,
  ClipboardList,
  Eye,
  X,
  User,
  BadgeDollarSign,
  CreditCard,
  Car,
  CalendarDays,
  ShieldCheck,
} from 'lucide-react';
import Loader from '../../components/ui/Loader';

const AllOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      setError('');

      let res;

      try {
        res = await API.get('/admin/orders');
      } catch (e1) {
        try {
          res = await API.get('/orders/admin/all');
        } catch (e2) {
          try {
            res = await API.get('/orders/admin');
          } catch (e3) {
            res = await API.get('/orders');
          }
        }
      }

      const ordersData = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.orders)
        ? res.data.orders
        : Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setOrders(ordersData);
    } catch (err) {
      console.error('Lỗi lấy lịch sử giao dịch:', err);
      setError('Không thể tải lịch sử giao dịch.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const formatCurrency = (value) =>
    `${new Intl.NumberFormat('vi-VN').format(value || 0)}đ`;

  const formatDate = (date) => {
    if (!date) return '---';
    return new Date(date).toLocaleDateString('vi-VN');
  };

  const getMergedOrderStatus = (order) =>
    order.order_status ||
    order.status ||
    order.orderStatus ||
    order.transactionStatus ||
    '';

  const getPaymentStatusLabel = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'paid':
        return {
          text: 'Đã thanh toán',
          className: 'text-green-500',
        };
      case 'pending':
        return {
          text: 'Chờ thanh toán',
          className: 'text-yellow-500',
        };
      case 'failed':
        return {
          text: 'Thanh toán thất bại',
          className: 'text-red-500',
        };
      default:
        return {
          text: 'Chưa xác định',
          className: 'text-gray-400',
        };
    }
  };

const normalizedOrderStatus = (status) => {
  switch ((status || '').toLowerCase()) {
    case 'paid_waiting_seller_confirm':
      return 'pending'; // 👉 Chờ xử lí

    case 'pending':
      return 'pending';

    case 'confirmed':
      return 'completed'; // 👉 Hoàn tất

    case 'approved':
    case 'processing':
      return 'processing';

    case 'completed':
    case 'success':
      return 'completed';

    case 'cancelled':
    case 'canceled':
    case 'rejected':
      return 'cancelled';

    default:
      return 'unknown';
  }
};

  const getOrderStatusLabel = (status) => {
    switch (normalizedOrderStatus(status)) {
      case 'pending':
        return {
          text: 'Chờ xử lý',
          className:
            'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
        };

      case 'processing':
        return {
          text: 'Đang xử lý',
          className:
            'bg-blue-500/10 text-blue-400 border border-blue-500/20',
        };

      case 'completed':
        return {
          text: 'Hoàn tất',
          className:
            'bg-green-500/10 text-green-400 border border-green-500/20',
        };

      case 'cancelled':
        return {
          text: 'Đã hủy',
          className:
            'bg-red-500/10 text-red-400 border border-red-500/20',
        };

      default:
        return {
          text: 'Không rõ',
          className:
            'bg-gray-500/10 text-gray-400 border border-gray-500/20',
        };
    }
  };

  const filteredOrders = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return orders.filter((order) => {
      const mergedStatus = getMergedOrderStatus(order);

      const matchStatus =
        statusFilter === 'all' ||
        normalizedOrderStatus(mergedStatus) === statusFilter;

      const orderId = String(order.id || '').toLowerCase();
      const buyer = `${
        order.buyerName || order.full_name || order.buyer_name || ''
      }`.toLowerCase();
      const seller = `${order.sellerName || order.seller_name || ''}`.toLowerCase();
      const car = `${
        order.carTitle || order.car_name || order.product_name || ''
      }`.toLowerCase();

      const matchSearch =
        !keyword ||
        orderId.includes(keyword) ||
        buyer.includes(keyword) ||
        seller.includes(keyword) ||
        car.includes(keyword);

      return matchSearch && matchStatus;
    });
  }, [orders, search, statusFilter]);

  const exportCSV = () => {
    if (!filteredOrders.length) return;

    const headers = [
      'Mã đơn',
      'Người mua',
      'Người bán',
      'Sản phẩm / Xe',
      'Phương thức thanh toán',
      'Trạng thái thanh toán',
      'Trạng thái giao dịch',
      'Tổng tiền',
      'Ngày tạo',
    ];

    const rows = filteredOrders.map((order) => {
      const paymentStatus = getPaymentStatusLabel(order.paymentStatus);
      const mergedStatus = getMergedOrderStatus(order);
      const orderStatus = getOrderStatusLabel(mergedStatus);

      return [
        `ORD-${order.id}`,
        order.buyerName || order.full_name || order.buyer_name || '---',
        order.sellerName || order.seller_name || '---',
        order.carTitle || order.car_name || order.product_name || '---',
        order.paymentMethod || '---',
        paymentStatus.text,
        orderStatus.text,
        order.total_amount || order.amount || order.price || 0,
        formatDate(order.created_at || order.createdAt),
      ];
    });

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const blob = new Blob(['\ufeff' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'lich-su-giao-dich.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-white">
            Lịch sử giao dịch
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Admin chỉ có quyền xem lịch sử và trạng thái giao dịch của toàn hệ thống.
          </p>
        </div>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={fetchAllOrders}
            className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white px-6 py-4 rounded-2xl font-bold transition-all active:scale-95"
          >
            <RefreshCw size={18} />
            Làm mới
          </button>

          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-2xl font-bold text-sm text-white shadow-[0_10px_30px_rgba(37,99,235,0.25)] transition-all active:scale-95"
          >
            <Download size={18} />
            Xuất báo cáo (CSV)
          </button>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/5 rounded-[30px] p-5 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Tìm theo mã đơn, người mua, người bán, xe..."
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
                Chờ xử lý
              </option>
              <option value="processing" className="bg-[#111111]">
                Đang xử lý
              </option>
              <option value="completed" className="bg-[#111111]">
                Hoàn tất
              </option>
              <option value="cancelled" className="bg-[#111111]">
                Đã hủy
              </option>
            </select>
          </div>
        </div>
      </div>

      {error ? (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-4 rounded-2xl">
          {error}
        </div>
      ) : (
        <div className="bg-[#111111] border border-white/5 rounded-[36px] overflow-hidden shadow-2xl">
          {filteredOrders.length === 0 ? (
            <div className="px-8 py-16 text-center text-gray-500">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                <ClipboardList size={28} className="text-gray-500" />
              </div>
              <h3 className="text-white text-lg font-bold">
                Hiện chưa có giao dịch phù hợp
              </h3>
              <p className="text-gray-500 mt-2">
                Hãy thử đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[1520px]">
                <thead className="bg-[#0c1220] text-gray-500 text-xs uppercase tracking-widest">
                  <tr>
                    <th className="p-5">Mã đơn</th>
                    <th className="p-5">Người mua</th>
                    <th className="p-5">Người bán</th>
                    <th className="p-5">Sản phẩm / Xe</th>
                    <th className="p-5">Thanh toán</th>
                    <th className="p-5">Trạng thái giao dịch</th>
                    <th className="p-5">Tổng tiền</th>
                    <th className="p-5">Ngày tạo</th>
                    <th className="p-5 text-right">Hành động</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-800 text-sm">
                  {filteredOrders.map((order) => {
                    const paymentStatus = getPaymentStatusLabel(order.paymentStatus);
                    const mergedStatus = getMergedOrderStatus(order);
                    const orderStatus = getOrderStatusLabel(mergedStatus);

                    return (
                      <tr key={order.id} className="hover:bg-white/[0.03] transition">
                        <td className="p-5 text-blue-500 font-mono whitespace-nowrap">
                          #ORD-{order.id}
                        </td>

                        <td className="p-5 text-white whitespace-nowrap">
                          {order.buyerName || order.full_name || order.buyer_name || '---'}
                        </td>

                        <td className="p-5 text-white whitespace-nowrap">
                          {order.sellerName || order.seller_name || '---'}
                        </td>

                        <td className="p-5 text-white">
                          {order.carTitle || order.car_name || order.product_name || '---'}
                        </td>

                        <td className="p-5">
                          <div className="flex flex-col">
                            <span className="font-bold text-white uppercase text-[10px]">
                              {order.paymentMethod || '---'}
                            </span>
                            <span className={paymentStatus.className}>
                              {paymentStatus.text}
                            </span>
                          </div>
                        </td>

                        <td className="p-5">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${orderStatus.className}`}
                          >
                            {orderStatus.text}
                          </span>
                        </td>

                        <td className="p-5 font-bold text-white whitespace-nowrap">
                          {formatCurrency(order.total_amount || order.amount || order.price)}
                        </td>

                        <td className="p-5 text-gray-500 whitespace-nowrap">
                          {formatDate(order.created_at || order.createdAt)}
                        </td>

                        <td className="p-5 text-right">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition"
                            title="Xem chi tiết đơn hàng"
                          >
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
          getPaymentStatusLabel={getPaymentStatusLabel}
          getOrderStatusLabel={getOrderStatusLabel}
          getMergedOrderStatus={getMergedOrderStatus}
        />
      )}
    </div>
  );
};

const OrderDetailModal = ({
  order,
  onClose,
  formatCurrency,
  formatDate,
  getPaymentStatusLabel,
  getOrderStatusLabel,
  getMergedOrderStatus,
}) => {
  const paymentStatus = getPaymentStatusLabel(order.paymentStatus);
  const mergedStatus = getMergedOrderStatus(order);
  const orderStatus = getOrderStatusLabel(mergedStatus);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl rounded-[32px] border border-white/10 bg-[#0f0f10] shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden">
        <div className="px-7 py-6 border-b border-white/5 bg-[#0c1220]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-3xl font-black text-white tracking-tight">
                Chi tiết đơn hàng
              </h3>
              <p className="text-gray-500 mt-2 text-base">
                Xem nhanh thông tin giao dịch trong hệ thống.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 flex items-center justify-center transition shrink-0"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        <div className="p-7">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-7">
            <div className="flex items-center gap-4">
              <div className="w-18 h-18 rounded-[24px] bg-blue-600/15 border border-blue-500/20 flex items-center justify-center shadow-inner">
                <ClipboardList size={28} className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">
                  Đơn hàng #{order.id}
                </h2>
                <p className="text-gray-500 mt-1">
                  Ngày tạo:{' '}
                  <span className="text-white font-semibold">
                    {formatDate(order.created_at || order.createdAt)}
                  </span>
                </p>
              </div>
            </div>

            <span
              className={`inline-flex items-center h-fit px-4 py-2 rounded-xl font-black text-xs tracking-wider ${orderStatus.className}`}
            >
              {orderStatus.text}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard
              icon={<User size={18} />}
              label="Người mua"
              value={order.buyerName || order.full_name || order.buyer_name || '---'}
            />

            <InfoCard
              icon={<ShieldCheck size={18} />}
              label="Người bán"
              value={order.sellerName || order.seller_name || '---'}
            />

            <InfoCard
              icon={<Car size={18} />}
              label="Sản phẩm / Xe"
              value={order.carTitle || order.car_name || order.product_name || '---'}
            />

            <InfoCard
              icon={<BadgeDollarSign size={18} />}
              label="Tổng tiền"
              value={formatCurrency(order.total_amount || order.amount || order.price)}
            />

            <InfoCard
              icon={<CreditCard size={18} />}
              label="Phương thức thanh toán"
              value={order.paymentMethod || '---'}
            />

            <InfoCard
              icon={<CreditCard size={18} />}
              label="Trạng thái thanh toán"
              value={
                <span className={paymentStatus.className}>{paymentStatus.text}</span>
              }
            />
          </div>

          <div className="mt-4">
            <InfoCard
              icon={<CalendarDays size={18} />}
              label="Mã giao dịch"
              value={`#ORD-${order.id}`}
              fullWidth
            />
          </div>
        </div>

        <div className="px-7 py-5 border-t border-white/5 bg-white/[0.02]">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-2xl bg-transparent border border-white/10 hover:bg-white/5 text-gray-300 font-bold transition"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, label, value, fullWidth = false }) => (
  <div
    className={`rounded-[24px] border border-white/5 bg-white/[0.03] p-5 ${
      fullWidth ? 'w-full' : ''
    }`}
  >
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-white/5 text-blue-400 flex items-center justify-center shrink-0">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 font-black">
          {label}
        </p>
        <div className="mt-2 font-semibold text-white text-[15px] leading-7 break-words">
          {value}
        </div>
      </div>
    </div>
  </div>
);

export default AllOrders;