import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';
import {
  User,
  Phone,
  MapPin,
  CheckCircle2,
  Package,
  Search,
  Clock,
  ShieldCheck
} from 'lucide-react';

const OrderRequests = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await API.get('/orders/seller/all');
            setOrders(res.data || []);
        } catch (err) {
            console.error('Lỗi lấy đơn hàng:', err.response?.data || err.message);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

   const handleApprove = async (orderId) => {
    if (!window.confirm('Xác nhận bạn đã nhận được tiền cọc cho đơn hàng này?')) return;

    try {
        const res = await API.put(`/orders/${orderId}/status`, { status: 'confirmed' });

        console.log('approve response =', res.data);

        setOrders((prev) =>
            prev.map((order) =>
                order.id === orderId
                    ? { ...order, order_status: 'confirmed' }
                    : order
            )
        );

        alert('Phê duyệt giao dịch thành công!');
        fetchOrders();
    } catch (err) {
        console.error('Lỗi phê duyệt:', err.response?.data || err.message);
        alert(err.response?.data?.message || 'Không thể phê duyệt đơn hàng. Vui lòng thử lại.');
    }
};

    const getMainItem = (order) => order.items?.[0] || {};

    const filteredOrders = orders.filter(order => {
        const item = getMainItem(order);
        return (
            `${item.brand || ''} ${item.model_name || ''}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (order.full_name || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    if (loading) return <Loader />;

    return (
        <div className="space-y-10 animate-fade-in text-white max-w-6xl mx-auto pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter uppercase">
                        Yêu cầu giao dịch
                    </h1>
                    <p className="text-gray-500 mt-2 font-medium">
                        Phê duyệt đơn hàng và xác nhận dòng tiền từ người mua.
                    </p>
                </div>

                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Tìm tên khách, tên xe..."
                        className="bg-[#111111] border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm text-white outline-none focus:border-blue-500/50 transition-all w-80 shadow-2xl"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {filteredOrders.length === 0 ? (
                    <div className="p-32 text-center bg-[#111111] rounded-[40px] border border-white/5 shadow-2xl">
                        <Package size={60} className="mx-auto text-gray-800 mb-6" />
                        <h2 className="text-2xl font-bold text-gray-400">Chưa có yêu cầu mua hàng nào</h2>
                        <p className="text-gray-600 mt-2 text-sm">Các đơn hàng mới sẽ xuất hiện tại đây sau khi khách hàng thanh toán cọc.</p>
                    </div>
                ) : (
                    filteredOrders.map(order => {
                        const item = getMainItem(order);
                        const image = item.images?.split(',')[0] || 'https://via.placeholder.com/400x300';
                        const isApproved = order.order_status === 'confirmed';

                        return (
                            <div
                                key={order.id}
                                className="bg-[#111111] border border-white/5 rounded-[40px] p-8 hover:border-blue-500/20 transition-all shadow-2xl group relative overflow-hidden"
                            >
                                <div className="flex flex-col lg:flex-row gap-10 items-start">

                                    <div className="relative shrink-0 w-full lg:w-64">
                                        <div className="aspect-[4/3] rounded-[32px] overflow-hidden border border-white/10 shadow-inner bg-black">
                                            <img
                                                src={image}
                                                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                                alt="car"
                                            />
                                        </div>
                                        <div className="absolute top-4 left-4 px-4 py-2 bg-blue-600 text-[11px] font-black uppercase tracking-widest rounded-2xl shadow-xl">
                                            #{order.id}
                                        </div>
                                    </div>

                                    <div className="flex-1 space-y-6">
                                        <div>
                                            <div className="flex items-center gap-2 text-amber-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                                                <Clock size={12} />
                                                {isApproved ? 'Giao dịch thành công' : 'Chờ phê duyệt thanh toán'}
                                            </div>
                                            <h3 className="text-3xl font-black text-white uppercase tracking-tight">
                                                {item.brand} {item.model_name}
                                            </h3>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                                                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                                                    <User size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Người mua</p>
                                                    <p className="text-sm font-bold text-gray-200">{order.full_name}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                                    <Phone size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Số điện thoại</p>
                                                    <p className="text-sm font-bold text-gray-200">{order.phone_number}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 md:col-span-2">
                                                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                                                    <MapPin size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Địa chỉ bàn giao</p>
                                                    <p className="text-sm font-bold text-gray-200">{order.address || 'Chưa có địa chỉ'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full lg:w-72 space-y-6 flex flex-col justify-between self-stretch border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-10">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Thanh toán</span>
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                                                    order.paymentStatus === 'paid'
                                                        ? 'bg-emerald-500/10 text-emerald-500'
                                                        : 'bg-amber-500/10 text-amber-500'
                                                }`}>
                                                    {order.paymentStatus === 'paid' ? 'Đã trả cọc' : 'Chờ trả cọc'}
                                                </span>
                                            </div>

                                            <div className="bg-blue-600/10 border border-blue-500/20 p-5 rounded-3xl text-center">
                                                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em] mb-2 text-center">Tiền cọc giữ xe</p>
                                                <p className="text-3xl font-black text-white tracking-tighter">
                                                    {new Intl.NumberFormat('vi-VN').format(order.deposit_amount || 0)}đ
                                                </p>
                                            </div>
                                        </div>

                                        {isApproved ? (
                                            <div className="w-full h-16 bg-white/[0.05] border border-white/10 text-gray-500 rounded-[20px] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 cursor-default">
                                                <ShieldCheck size={16} className="text-emerald-500" />
                                                Đã phê duyệt đơn
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => handleApprove(order.id)}
                                                className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-[20px] font-black uppercase text-[11px] tracking-[0.2em] flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(37,99,235,0.25)] active:scale-[0.98] transition-all"
                                            >
                                                <CheckCircle2 size={18} />
                                                Xác nhận phê duyệt
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default OrderRequests;