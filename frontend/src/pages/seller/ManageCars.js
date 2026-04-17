import React, { useEffect, useState, useMemo } from 'react';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';
import { Edit3, Trash2, Car, ExternalLink, Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const ManageCars = () => {
    const [myCars, setMyCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');

    const [searchParams] = useSearchParams();
    const statusFilter = searchParams.get('status') || 'all';

    useEffect(() => {
        const fetchMyCars = async () => {
            try {
                setLoading(true);
                const res = await API.get('/cars/seller/my-cars');
                setMyCars(Array.isArray(res.data) ? res.data : []);
            } catch (err) {
                console.error('Lỗi lấy danh sách xe:', err);
                setMyCars([]);
            } finally {
                setLoading(false);
            }
        };
        fetchMyCars();
    }, []);

    const normalizeCarStatus = (status) => {
        switch ((status || '').toLowerCase()) {
            case 'approved':
            case 'active':
            case 'confirmed':
                return 'active';

            case 'pending':
                return 'pending';

            case 'rejected':
            case 'hidden':
            case 'inactive':
                return 'rejected';

            default:
                return 'unknown';
        }
    };

    const filteredCars = useMemo(() => {
        return myCars.filter((car) => {
            const normalizedStatus = normalizeCarStatus(car.status);

            const matchesStatus =
                statusFilter === 'all'
                    ? true
                    : normalizedStatus === statusFilter;

            const carName = `${car.brand || ''} ${car.model_name || ''}`.toLowerCase();
            const matchesSearch = carName.includes(searchTerm.toLowerCase());

            return matchesStatus && matchesSearch;
        });
    }, [myCars, statusFilter, searchTerm]);

    const handleDeleteCar = async (carId) => {
        const confirmed = window.confirm('Bạn có chắc muốn xoá bài đăng này?');
        if (!confirmed) return;

        try {
            setDeletingId(carId);

            await API.delete(`/cars/seller/${carId}`);

            setMyCars((prev) => prev.filter((car) => car.id !== carId));
            alert('Xoá bài đăng thành công');
        } catch (err) {
            console.error('Lỗi xoá bài đăng:', err);
            alert(err.response?.data?.message || 'Không thể xoá bài đăng');
        } finally {
            setDeletingId(null);
        }
    };

    const pageTitle =
        statusFilter === 'active'
            ? 'Xe đang niêm yết'
            : statusFilter === 'pending'
            ? 'Đang chờ phê duyệt'
            : statusFilter === 'rejected'
            ? 'Bài đăng bị từ chối'
            : 'Tổng kho xe của tôi';

    if (loading) return <Loader />;

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
                        {pageTitle}
                    </h1>

                    <p className="text-gray-500 mt-2 font-medium">
                        Tìm thấy <span className="text-blue-500 font-bold">{filteredCars.length}</span> mẫu xe phù hợp.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Tìm kiếm mẫu xe..."
                            className="bg-[#111111] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <Link
                        to="/seller/post-car"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-500/20 transition-all active:scale-95 flex items-center gap-2"
                    >
                        + Đăng xe mới
                    </Link>
                </div>
            </div>

            <div className="bg-[#111111] rounded-[32px] border border-white/5 overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-white/[0.02] border-b border-white/5">
                        <tr>
                            <th className="p-6 text-xs font-black uppercase tracking-[0.2em] text-gray-500">Thông tin chi tiết xe</th>
                            <th className="p-6 text-xs font-black uppercase tracking-[0.2em] text-gray-500 text-center">Giá niêm yết</th>
                            <th className="p-6 text-xs font-black uppercase tracking-[0.2em] text-gray-500 text-center">Trạng thái</th>
                            <th className="p-6 text-xs font-black uppercase tracking-[0.2em] text-gray-500 text-right">Thao tác</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-white/5">
                        {filteredCars.map((car) => (
                            <tr key={car.id} className="group hover:bg-white/[0.02] transition-colors">
                                <td className="p-6">
                                    <div className="flex items-center gap-5">
                                        <div className="relative shrink-0">
                                            <img
                                                src={car.images?.split(',')[0]}
                                                alt={car.model_name}
                                                className="w-24 h-16 object-cover rounded-xl border border-white/10 group-hover:border-blue-500/50 transition-all"
                                            />
                                            <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                                        </div>

                                        <div>
                                            <p className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                                                {car.brand} {car.model_name}
                                            </p>

                                            <div className="flex items-center gap-3 mt-1 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                <span>ID: #{car.id}</span>
                                                <span className="w-1 h-1 rounded-full bg-gray-700"></span>

                                                <Link
                                                    to={`/car/${car.id}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1 text-blue-500 hover:text-blue-400 cursor-pointer transition-colors font-bold group/link"
                                                >
                                                    XEM THỰC TẾ
                                                    <ExternalLink
                                                        size={12}
                                                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                                                    />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                <td className="p-6 text-center">
                                    <p className="text-lg font-black text-white">
                                        {new Intl.NumberFormat('vi-VN').format(car.price)}đ
                                    </p>
                                </td>

                                <td className="p-6 text-center">
                                    <span
                                        className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                            car.status === 'approved'
                                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                                : car.status === 'pending'
                                                ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                                : 'bg-red-500/10 text-red-500 border border-red-500/20'
                                        }`}
                                    >
                                        {car.status === 'approved'
                                            ? 'Đang mở bán'
                                            : car.status === 'pending'
                                            ? 'Chờ kiểm duyệt'
                                            : 'Đã từ chối'}
                                    </span>
                                </td>

                                <td className="p-6">
                                    <div className="flex items-center justify-end gap-3">
                                        <Link
                                            to={`/seller/edit-car/${car.id}`}
                                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-lg active:scale-90"
                                        >
                                            <Edit3 size={18} />
                                        </Link>

                                        <button
                                            onClick={() => handleDeleteCar(car.id)}
                                            disabled={deletingId === car.id}
                                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 hover:bg-red-500/20 hover:text-red-500 transition-all shadow-lg active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredCars.length === 0 && (
                    <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-gray-600">
                            <Car size={40} />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">
                                {searchTerm ? `Không tìm thấy xe "${searchTerm}"` : 'Không có dữ liệu'}
                            </p>
                            <p className="text-gray-500 text-sm mt-1">
                                Hãy thử thay đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageCars;