import React, { useEffect, useMemo, useState } from 'react';
import Loader from '../../components/ui/Loader';
import viewingRequestService from '../../services/viewingRequestService';
import { Search, Clock3, Users } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

const ViewRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [searchParams] = useSearchParams();
  const statusFilter = searchParams.get('status') || 'all';

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await viewingRequestService.getSellerRequests();
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Lỗi lấy yêu cầu xem xe:', err);
      setError('Không thể tải danh sách yêu cầu xem xe.');
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const formatDateTime = (value) => {
    if (!value) return '---';
    return new Date(value).toLocaleString('vi-VN');
  };

  const normalizeRequestStatus = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'pending':
        return 'pending';
      case 'confirmed':
      case 'approved':
        return 'confirmed';
      case 'rejected':
      case 'cancelled':
        return 'rejected';
      default:
        return 'unknown';
    }
  };

  const getStatusLabel = (status) => {
    switch (normalizeRequestStatus(status)) {
      case 'pending':
        return {
          text: 'Chờ xử lý',
          className: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
        };

      case 'confirmed':
        return {
          text: 'Đã xác nhận',
          className: 'bg-green-500/10 text-green-400 border border-green-500/20',
        };

      case 'rejected':
        return {
          text: 'Đã từ chối',
          className: 'bg-red-500/10 text-red-400 border border-red-500/20',
        };

      default:
        return {
          text: status || 'Không rõ',
          className: 'bg-gray-500/10 text-gray-400 border border-gray-500/20',
        };
    }
  };

  const handleUpdateStatus = async (id, status) => {
    const confirmMessage =
      status === 'confirmed'
        ? 'Bạn có chắc muốn xác nhận lịch hẹn xem xe này?'
        : 'Bạn có chắc muốn từ chối lịch hẹn xem xe này?';

    const confirmed = window.confirm(confirmMessage);
    if (!confirmed) return;

    try {
      setUpdatingId(id);
      const res = await viewingRequestService.updateStatus(id, status);

      const updatedStatus = res?.request?.status || status;

      setRequests((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: updatedStatus } : item
        )
      );
    } catch (err) {
      console.error('Lỗi cập nhật trạng thái:', err.response?.data || err.message);
      alert('Không thể cập nhật trạng thái yêu cầu.');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const normalizedStatus = normalizeRequestStatus(request.status);

      const matchesStatus =
        statusFilter === 'all' ? true : normalizedStatus === statusFilter;

      const customerName = (request.full_name || '').toLowerCase();
      const phone = (request.phone_number || '').toLowerCase();
      const carName = `${request.brand || ''} ${request.model_name || ''}`.toLowerCase();
      const keyword = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !keyword ||
        customerName.includes(keyword) ||
        phone.includes(keyword) ||
        carName.includes(keyword);

      return matchesStatus && matchesSearch;
    });
  }, [requests, statusFilter, searchTerm]);

  const pageTitle =
    statusFilter === 'pending'
      ? 'Lịch hẹn chờ xử lý'
      : statusFilter === 'confirmed'
      ? 'Lịch hẹn đã xác nhận'
      : statusFilter === 'rejected'
      ? 'Lịch hẹn đã từ chối'
      : 'Yêu cầu xem xe';

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
            {pageTitle}
          </h1>

          <p className="text-gray-500 mt-2 font-medium">
            Tìm thấy{' '}
            <span className="text-blue-500 font-bold">{filteredRequests.length}</span>{' '}
            yêu cầu phù hợp.
          </p>
        </div>

        <div className="relative group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500"
            size={18}
          />
          <input
            type="text"
            placeholder="Tìm theo khách hàng, số điện thoại, xe..."
            className="bg-[#111111] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all w-80"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-4 rounded-2xl">
          {error}
        </div>
      )}

      <div className="bg-[#111111] border border-white/5 rounded-[32px] overflow-hidden shadow-2xl">
        {filteredRequests.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-gray-600">
              <Users size={40} />
            </div>
            <div>
              <p className="text-white font-bold text-xl">
                {searchTerm
                  ? `Không tìm thấy yêu cầu phù hợp với "${searchTerm}"`
                  : 'Hiện chưa có yêu cầu xem xe nào'}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Hãy thử thay đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1200px]">
              <thead className="bg-white/[0.02] border-b border-white/5">
                <tr>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Khách hàng
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Số điện thoại
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Xe quan tâm
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Thời gian muốn xem
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Lời nhắn
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Trạng thái
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    Ngày gửi
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-[0.2em] text-gray-500 text-right">
                    Hành động
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5 text-sm">
                {filteredRequests.map((request) => {
                  const status = getStatusLabel(request.status);

                  return (
                    <tr key={request.id} className="hover:bg-white/[0.02] transition">
                      <td className="p-5 text-white font-medium">
                        {request.full_name || '---'}
                      </td>

                      <td className="p-5 text-white">
                        {request.phone_number || '---'}
                      </td>

                      <td className="p-5 text-white">
                        {request.brand && request.model_name
                          ? `${request.brand} ${request.model_name}`
                          : `Xe #${request.car_id || '---'}`}
                      </td>

                      <td className="p-5 text-gray-300 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Clock3 size={14} className="text-amber-400" />
                          <span>{formatDateTime(request.preferred_time)}</span>
                        </div>
                      </td>

                      <td className="p-5 text-gray-300 max-w-[260px]">
                        <div className="truncate" title={request.message || ''}>
                          {request.message || '---'}
                        </div>
                      </td>

                      <td className="p-5">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${status.className}`}
                        >
                          {status.text}
                        </span>
                      </td>

                      <td className="p-5 text-gray-500 whitespace-nowrap">
                        {formatDateTime(request.created_at)}
                      </td>

                      <td className="p-5 text-right">
                        {normalizeRequestStatus(request.status) === 'pending' ? (
                          <div className="flex items-center justify-end gap-3">
                            <button
                              onClick={() => handleUpdateStatus(request.id, 'confirmed')}
                              disabled={updatingId === request.id}
                              className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {updatingId === request.id ? 'Đang xử lý...' : 'Xác nhận'}
                            </button>

                            <button
                              onClick={() => handleUpdateStatus(request.id, 'rejected')}
                              disabled={updatingId === request.id}
                              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {updatingId === request.id ? 'Đang xử lý...' : 'Từ chối'}
                            </button>
                          </div>
                        ) : (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-gray-400">
                            Đã xử lý
                          </span>
                        )}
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

export default ViewRequests;