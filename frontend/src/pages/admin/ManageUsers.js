import React, { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import {
  UserCog,
  ShieldCheck,
  Trash2,
  Search,
  Eye,
  X,
  Mail,
  User,
  BadgeCheck,
  Phone,
  MapPin,
} from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await API.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error('Lỗi lấy danh sách users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'buyer' ? 'seller' : 'buyer';

    const confirmed = window.confirm(
      `Bạn có chắc muốn đổi vai trò người dùng này thành "${newRole}" không?`
    );
    if (!confirmed) return;

    try {
      await API.put(`/users/${userId}/role`, { role: newRole });
      fetchUsers();

      setSelectedUser((prev) =>
        prev && prev.id === userId ? { ...prev, role: newRole } : prev
      );
    } catch (err) {
      console.error('Lỗi đổi vai trò:', err);
      alert(err.response?.data?.message || 'Không thể đổi vai trò');
    }
  };

  const deleteUser = async (userId, userName) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa thành viên "${userName}" không?`
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/users/${userId}`);
      fetchUsers();

      if (selectedUser?.id === userId) {
        setSelectedUser(null);
      }
    } catch (err) {
      console.error('Lỗi xóa user:', err);
      alert(err.response?.data?.message || 'Không thể xóa thành viên');
    }
  };

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return users;

    return users.filter((user) => {
      const name = (user.name || '').toLowerCase();
      const email = (user.email || '').toLowerCase();
      const role = (user.role || '').toLowerCase();
      const id = String(user.id || '');

      return (
        name.includes(keyword) ||
        email.includes(keyword) ||
        role.includes(keyword) ||
        id.includes(keyword)
      );
    });
  }, [users, search]);

  const getRoleClass = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-red-500/20 text-red-500';
      case 'seller':
        return 'bg-blue-500/20 text-blue-500';
      default:
        return 'bg-cyan-500/20 text-cyan-400';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-[#111111] rounded-3xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2 text-white">
              <UserCog className="text-blue-500" />
              Quản lý Thành viên
            </h2>
          </div>

          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Tìm theo tên, email, vai trò, ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 rounded-2xl pl-11 pr-4 py-3 outline-none focus:border-blue-500/40"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[900px]">
            <thead className="bg-gray-900/50 text-gray-500 text-xs uppercase tracking-widest">
              <tr>
                <th className="p-5">Thành viên</th>
                <th className="p-5">Email</th>
                <th className="p-5">Vai trò</th>
                <th className="p-5 text-right">Hành động</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-800 text-sm">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-white/5 transition">
                    <td className="p-5 font-medium text-white">
                      <div className="flex flex-col">
                        <span>{user.name}</span>
                        <span className="text-xs text-gray-500 mt-1">
                          ID: #{user.id}
                        </span>
                      </div>
                    </td>

                    <td className="p-5 text-gray-400">{user.email}</td>

                    <td className="p-5">
                      <span
                        className={`px-3 py-1 rounded-lg font-bold text-[10px] ${getRoleClass(
                          user.role
                        )}`}
                      >
                        {user.role.toUpperCase()}
                      </span>
                    </td>

                    <td className="p-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition"
                          title="Xem thông tin"
                        >
                          <Eye size={18} />
                        </button>

                        {user.role !== 'admin' && (
                          <button
                            onClick={() => toggleRole(user.id, user.role)}
                            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition"
                            title="Đổi vai trò buyer/seller"
                          >
                            <ShieldCheck size={18} />
                          </button>
                        )}

                        {user.role !== 'admin' && (
                          <button
                            onClick={() => deleteUser(user.id, user.name)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-500 transition"
                            title="Xóa thành viên"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-500">
                    Không tìm thấy người dùng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedUser && (
        <UserDetailModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onToggleRole={() => toggleRole(selectedUser.id, selectedUser.role)}
          onDelete={() => deleteUser(selectedUser.id, selectedUser.name)}
          getRoleClass={getRoleClass}
        />
      )}
    </div>
  );
};

const UserDetailModal = ({ user, onClose, onToggleRole, onDelete, getRoleClass }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl rounded-[32px] border border-white/10 bg-[#0f0f10] shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden">
        {/* Header */}
        <div className="px-7 py-6 border-b border-white/5 bg-[#0c1220]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-3xl font-black text-white tracking-tight">
                Thông tin người dùng
              </h3>
              <p className="text-gray-500 mt-2 text-base">
                Xem nhanh hồ sơ thành viên trong hệ thống.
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

        {/* Body */}
        <div className="p-7">
          {/* Top summary */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-7">
            <div className="flex items-center gap-4">
              <div className="w-18 h-18 rounded-[24px] bg-blue-600/15 border border-blue-500/20 flex items-center justify-center shadow-inner">
                <User size={28} className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">
                  {user.name || '---'}
                </h2>
                <p className="text-gray-500 mt-1">
                  Mã người dùng: <span className="text-white font-semibold">#{user.id}</span>
                </p>
              </div>
            </div>

            <span
              className={`inline-flex items-center h-fit px-4 py-2 rounded-xl font-black text-xs tracking-wider ${getRoleClass(
                user.role
              )}`}
            >
              {user.role?.toUpperCase()}
            </span>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard
              icon={<User size={18} />}
              label="Họ tên"
              value={user.name || '---'}
            />

            <InfoCard
              icon={<Mail size={18} />}
              label="Email"
              value={user.email || '---'}
            />

            <InfoCard
              icon={<Phone size={18} />}
              label="Số điện thoại"
              value={user.phone || 'Chưa cập nhật'}
            />

            <InfoCard
              icon={<BadgeCheck size={18} />}
              label="Vai trò"
              value={user.role?.toUpperCase() || '---'}
              isPlain
            />
          </div>

          {/* Address block */}
          <div className="mt-4">
            <InfoCard
              icon={<MapPin size={18} />}
              label="Địa chỉ"
              value={user.address || 'Chưa cập nhật'}
              fullWidth
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-7 py-5 border-t border-white/5 bg-white/[0.02]">
          <div className="flex flex-wrap gap-3">
            {user.role !== 'admin' && (
              <button
                onClick={onToggleRole}
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition"
              >
                Đổi vai trò
              </button>
            )}

            {user.role !== 'admin' && (
              <button
                onClick={onDelete}
                className="px-6 py-3 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold transition border border-red-500/10"
              >
                Xóa thành viên
              </button>
            )}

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

const InfoCard = ({ icon, label, value, fullWidth = false, isPlain = false }) => (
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

        <div
          className={`mt-2 font-semibold text-white ${
            isPlain ? 'text-lg' : 'text-[15px] leading-7 break-words'
          }`}
        >
          {value}
        </div>
      </div>
    </div>
  </div>
);

export default ManageUsers;