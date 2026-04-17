import React, { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';
import {
  CalendarDays,
  ReceiptText,
  CreditCard,
  Car,
  ChevronRight,
  X,
  Phone,
  MapPin,
  User,
  Clock,
  CheckCircle2
} from 'lucide-react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(amount) || 0);
};

const getStatusConfig = (paymentStatus, orderStatus) => {
  const normalizedPaymentStatus = String(paymentStatus || '').toLowerCase();
  const normalizedOrderStatus = String(orderStatus || '').toLowerCase();

  // Người bán đã xác nhận
  if (
    normalizedOrderStatus === 'confirmed' ||
    normalizedOrderStatus === 'payment_confirmed'
  ) {
    return {
      label: 'Đã xác nhận',
      className: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
      icon: <CheckCircle2 size={15} />
    };
  }

  // Đã thanh toán thành công, đang chờ người bán xác nhận
  if (
    normalizedPaymentStatus === 'paid' ||
    normalizedOrderStatus === 'paid_waiting_seller_confirm'
  ) {
    return {
      label: 'Đã thanh toán - Chờ xác nhận',
      className: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
      icon: <Clock size={15} />
    };
  }

  // Thanh toán lỗi / đơn bị hủy
  if (
    normalizedOrderStatus === 'cancelled' ||
    normalizedPaymentStatus === 'failed'
  ) {
    return {
      label: 'Thanh toán thất bại',
      className: 'bg-rose-500/15 text-rose-400 border border-rose-500/20',
      icon: <X size={15} />
    };
  }

  // Mặc định
  return {
    label: 'Chờ thanh toán',
    className: 'bg-blue-500/15 text-blue-400 border border-blue-500/20',
    icon: <CreditCard size={15} />
  };
};

const getPaymentMethodLabel = (method) => {
  switch (method) {
    case 'zalopay':
      return 'ZaloPay';
    case 'momo':
      return 'MoMo';
    case 'cash':
      return 'Tiền mặt';
    default:
      return method || 'Không xác định';
  }
};

const OrderVehicleCard = ({ item }) => {
  const firstImage =
    item?.images?.split(',')?.[0]?.trim() ||
    'https://via.placeholder.com/400x250?text=Car';

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 hover:bg-white/[0.05] transition">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-40 h-28 rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shrink-0">
          <img
            src={firstImage}
            alt={`${item.brand || ''} ${item.model_name || ''}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                {item.brand} {item.model_name}
              </h3>
              <div className="mt-2 inline-flex items-center gap-2 text-sm text-slate-400">
                <Car size={15} />
                <span>Xe đã thêm vào đơn hàng</span>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-sm text-slate-400">Giá xe</p>
              <p className="text-lg font-bold text-blue-400">
                {formatCurrency(item.price)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrderDetailModal = ({ order, onClose }) => {
  if (!order) return null;

  const statusConfig = getStatusConfig(
    order.paymentStatus,
    order.status || order.order_status
  );
  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[32px] border border-white/10 bg-[#0b1120] text-white shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
        <div className="sticky top-0 z-10 bg-[#0b1120]/95 backdrop-blur-md border-b border-white/10 px-6 md:px-8 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Chi tiết đơn hàng #{order.id}</h2>
            <p className="text-slate-400 text-sm mt-1">
              Xem thông tin thanh toán và danh sách xe đã đặt cọc.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 md:px-8 py-6 space-y-8">
          <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_0.9fr] gap-6">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/15 px-4 py-2 text-sm text-blue-300">
                  <ReceiptText size={15} />
                  <span>Đơn hàng #{order.id}</span>
                </div>

                <div
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${statusConfig.className}`}
                >
                  {statusConfig.icon}
                  <span>{statusConfig.label}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <CalendarDays size={15} />
                    <span>Ngày đặt</span>
                  </div>
                  <p className="mt-2 font-bold text-lg">
                    {order.created_at
                      ? new Date(order.created_at).toLocaleDateString('vi-VN')
                      : '---'}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <ChevronRight size={15} />
                    <span>Phương thức</span>
                  </div>
                  <p className="mt-2 font-bold text-lg">
                    {getPaymentMethodLabel(order.paymentMethod)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <User size={15} />
                    <span>Người đặt</span>
                  </div>
                  <p className="mt-2 font-bold text-lg">{order.full_name || '---'}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Phone size={15} />
                    <span>Số điện thoại</span>
                  </div>
                  <p className="mt-2 font-bold text-lg">{order.phone_number || '---'}</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <MapPin size={15} />
                  <span>Địa chỉ nhận xe dự kiến</span>
                </div>
                <p className="mt-2 text-base text-white leading-7">
                  {order.address || '---'}
                </p>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-bold mb-5">Tóm tắt thanh toán</h3>

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm text-slate-400">Tổng giá trị đơn hàng</p>
                  <p className="mt-2 text-2xl font-bold text-white">
                    {formatCurrency(order.total_amount)}
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-500/15 bg-blue-500/10 p-4">
                  <p className="text-sm text-slate-300">Tiền cọc</p>
                  <p className="mt-2 text-2xl font-bold text-blue-400">
                    {formatCurrency(order.deposit_amount)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm text-slate-400">Số tiền còn lại</p>
                  <p className="mt-2 text-2xl font-bold text-white">
                    {formatCurrency(order.remaining_amount)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="text-xl font-bold">Danh sách xe trong đơn</h3>
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">
                {items.length} xe
              </div>
            </div>

            {items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] p-6 text-slate-400 text-sm">
                Không có dữ liệu xe trong đơn hàng này.
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <OrderVehicleCard key={item.id || item.car_id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/orders/my-orders');
        setOrders(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const sortedOrders = useMemo(() => {
    return [...orders].sort(
      (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
    );
  }, [orders]);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-10 md:py-14">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Đơn hàng của tôi
          </h1>
          <p className="text-slate-400 mt-3 text-base md:text-lg">
            Theo dõi các đơn hàng đã đặt cọc và trạng thái thanh toán của bạn.
          </p>
        </div>

        {sortedOrders.length === 0 ? (
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto">
              <ReceiptText size={28} />
            </div>
            <h2 className="mt-5 text-2xl font-bold">Bạn chưa có đơn hàng nào</h2>
            <p className="mt-2 text-slate-400">
              Hãy chọn chiếc xe yêu thích và tiến hành đặt cọc để đơn hàng xuất hiện tại đây.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {sortedOrders.map((order) => {
              const statusConfig = getStatusConfig(
                order.paymentStatus,
                order.status || order.order_status
              );

              const items = Array.isArray(order.items) ? order.items : [];
              const firstItem = items[0];
              const firstImage =
                firstItem?.images?.split(',')?.[0]?.trim() ||
                'https://via.placeholder.com/400x250?text=Car';

              return (
                <div
                  key={order.id}
                  className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-hidden"
                >
                  <div className="px-6 md:px-8 py-6 border-b border-white/10">
                    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/15 px-4 py-2 text-sm text-blue-300">
                            <ReceiptText size={15} />
                            <span>Đơn hàng #{order.id}</span>
                          </div>

                          <div
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${statusConfig.className}`}
                          >
                            {statusConfig.icon}
                            <span>{statusConfig.label}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                          <div className="inline-flex items-center gap-2">
                            <CalendarDays size={15} />
                            <span>
                              Ngày đặt:{' '}
                              {order.created_at
                                ? new Date(order.created_at).toLocaleDateString('vi-VN')
                                : '---'}
                            </span>
                          </div>

                          <div className="inline-flex items-center gap-2">
                            <ChevronRight size={15} />
                            <span>
                              Phương thức:{' '}
                              {getPaymentMethodLabel(order.paymentMethod)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 xl:min-w-[430px]">
                        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                          <p className="text-sm text-slate-400">Tổng giá trị</p>
                          <p className="mt-2 text-lg font-bold text-white">
                            {formatCurrency(order.total_amount)}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-blue-500/10 border border-blue-500/15 p-4">
                          <p className="text-sm text-slate-300">Tiền cọc</p>
                          <p className="mt-2 text-lg font-bold text-blue-400">
                            {formatCurrency(order.deposit_amount)}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                          <p className="text-sm text-slate-400">Còn lại</p>
                          <p className="mt-2 text-lg font-bold text-white">
                            {formatCurrency(order.remaining_amount)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 md:px-8 py-6">
                    <div className="flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between">
                      <div className="flex gap-4 items-center min-w-0">
                        <div className="w-32 h-20 rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shrink-0">
                          <img
                            src={firstImage}
                            alt={`${firstItem?.brand || ''} ${firstItem?.model_name || ''}`}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-lg md:text-xl font-bold truncate">
                            {firstItem
                              ? `${firstItem.brand} ${firstItem.model_name}`
                              : 'Đơn hàng xe'}
                          </h3>
                          <p className="text-slate-400 text-sm mt-1">
                            {items.length > 1
                              ? `Và thêm ${items.length - 1} xe khác trong đơn`
                              : 'Thông tin xe đã đặt cọc'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-2xl bg-blue-600 text-white font-semibold px-6 py-3 hover:bg-blue-700 transition"
                        >
                          Xem chi tiết
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selectedOrder && (
          <OrderDetailModal
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
          />
        )}
      </div>
    </div>
  );
};

export default MyOrders;