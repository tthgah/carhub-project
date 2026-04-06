import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import carService from '../../services/carService';
import cartService from '../../services/cartService';
import viewingRequestService from '../../services/viewingRequestService';
import Loader from '../../components/ui/Loader';
import CustomButton from '../../components/ui/CustomButton';
import {
  ShoppingCart,
  CalendarDays,
  X,
  ChevronLeft,
  ChevronRight,
  Shield,
  Clock,
  Zap,
  Activity,
  Maximize,
  CheckCircle,
  Car
} from 'lucide-react';

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [submittingRequest, setSubmittingRequest] = useState(false);

  const [requestForm, setRequestForm] = useState({
    full_name: '',
    phone_number: '',
    date: '',
    time: '',
    message: '',
  });

  const token = localStorage.getItem('token');
  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  }, []);

  const isBuyer = user?.role === 'buyer';
  const isSeller = user?.role === 'seller';

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const data = await carService.getCarById(id);
        setCar(data);
        const images = data?.images
          ? data.images.split(',').map((img) => img.trim()).filter(Boolean)
          : [];
        setSelectedImage(data?.hero_image || images[0] || '');
        setRequestForm((prev) => ({
          ...prev,
          full_name: user?.name || '',
          phone_number: user?.phone || '',
        }));
      } catch (err) {
        console.error('Lỗi lấy chi tiết xe:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id, user]);

  const handleAddToCart = () => {
    if (!token) {
      navigate('/login', { state: { from: `/car/${id}` } });
      return;
    }
    if (!isBuyer && !isSeller) {
      alert('Chức năng dành cho người mua xe');
      return;
    }
    const result = cartService.addToCart(car);
    alert(result.message);
    if (result.success) navigate('/cart');
  };

  const handleOpenViewingRequest = () => {
    if (!token) {
      navigate('/login', { state: { from: `/car/${id}` } });
      return;
    }
    setShowRequestModal(true);
  };

  const handleRequestChange = (e) => {
    const { name, value } = e.target;
    setRequestForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitViewingRequest = async (e) => {
    e.preventDefault();
    try {
      setSubmittingRequest(true);
      await viewingRequestService.createRequest({
        car_id: car.id,
        full_name: requestForm.full_name,
        phone_number: requestForm.phone_number,
        preferred_time: `${requestForm.date} ${requestForm.time}`,
        message: requestForm.message,
      });
      alert('Đã gửi yêu cầu xem xe thành công');
      setShowRequestModal(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi gửi yêu cầu');
    } finally {
      setSubmittingRequest(false);
    }
  };

  if (loading) return <Loader />;
  if (!car) return <div className="text-center py-20 text-2xl text-white">Không tìm thấy xe</div>;

  const imageList = car.images
    ? car.images.split(',').map((img) => img.trim()).filter(Boolean)
    : [];

  const heroBg = car.hero_image || selectedImage || imageList[0] || '';

  const handlePrevImage = (e) => {
    e.stopPropagation();
    const currentIndex = imageList.indexOf(selectedImage);
    const prevIndex = currentIndex <= 0 ? imageList.length - 1 : currentIndex - 1;
    setSelectedImage(imageList[prevIndex]);
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    const currentIndex = imageList.indexOf(selectedImage);
    const nextIndex = currentIndex >= imageList.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(imageList[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 opacity-30"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 blur-md opacity-35"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/85 via-[#050505]/55 to-[#050505]/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/20 via-transparent to-[#050505]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-end min-h-[560px]">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-[11px] font-black uppercase tracking-[0.28em] mb-6">
                Premium Auto
              </div>

              <p className="text-blue-500 font-black uppercase tracking-[0.45em] text-[11px] mb-5">
                {car.brand}
              </p>

              <h1 className="text-4xl md:text-6xl xl:text-7xl font-black uppercase tracking-[-0.04em] leading-[0.95] mb-8">
                {car.brand} {car.model_name}
              </h1>

              <div className="flex flex-wrap gap-3 mb-8">
                <HeroChip icon={<CalendarDays size={16} />} text={`Năm ${car.year}`} />
                <HeroChip icon={<Maximize size={16} />} text="ODO 0 KM" />
                <HeroChip icon={<CheckCircle size={16} />} text="Xe chính hãng" />
              </div>

              <div className="flex flex-wrap items-end gap-4">
                <div>
                  <p className="text-gray-500 text-[11px] font-black uppercase tracking-[0.28em] mb-2">
                    Giá bán
                  </p>
                  <p className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    {new Intl.NumberFormat('vi-VN').format(car.price)}đ
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative rounded-[36px] overflow-hidden border border-white/10 bg-white/[0.03] shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
                <img
                  src={heroBg}
                  alt={car.model_name}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10">
          <div className="space-y-12">
            <section className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500">
                  Hình ảnh thực tế
                </h3>
                <p className="text-xs text-gray-500 font-semibold">
                  {imageList.length} ảnh
                </p>
              </div>

              <div className="relative group rounded-[32px] overflow-hidden border border-white/10 bg-[#0b0b0b] aspect-[16/9] shadow-2xl">
                <img
                  src={selectedImage || heroBg}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  alt="car"
                />

                {imageList.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/55 hover:bg-blue-600 text-white flex items-center justify-center transition border border-white/10 z-10"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/55 hover:bg-blue-600 text-white flex items-center justify-center transition border border-white/10 z-10"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              {imageList.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {imageList.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`rounded-2xl overflow-hidden border transition-all aspect-video ${
                        selectedImage === img
                          ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="space-y-6">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500">
                Thông số kỹ thuật chi tiết
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
               <SpecCard icon={<Zap size={20}/>} label="Công suất" value={car.hp || "Đang cập nhật"} />
<SpecCard icon={<Clock size={20}/>} label="Tăng tốc" value={car.acceleration || "Đang cập nhật"} />
<SpecCard icon={<Activity size={20}/>} label="Tốc độ tối đa" value={car.max_speed || "Đang cập nhật"} />
<SpecCard icon={<Shield size={20}/>} label="Dẫn động" value={car.drive_train || "Đang cập nhật"} />
<SpecCard icon={<Maximize size={20}/>} label="Hộp số" value={car.transmission || "Đang cập nhật"} />
<SpecCard icon={<Car size={20}/>} label="Động cơ" value={car.engine || "Đang cập nhật"} />
              </div>
            </section>

            <section className="p-8 md:p-10 bg-[#111111] rounded-[32px] border border-white/10">
              <h3 className="text-lg md:text-xl font-black uppercase mb-6 text-white">
                Mô tả xe
              </h3>
              <p className="text-gray-300 leading-8 whitespace-pre-line text-base md:text-lg">
                {car.description || car.specs || 'Chưa có mô tả chi tiết cho mẫu xe này.'}
              </p>
            </section>
          </div>

          <aside className="relative">
  <div className="sticky top-28 space-y-5">
    <div className="p-8 bg-[#111111] rounded-[32px] border border-white/10 shadow-2xl space-y-6">
      <div className="space-y-4 text-sm text-gray-300">
        <p className="flex items-center gap-3 font-semibold">
          <Shield size={18} className="text-emerald-500" />
          Bảo hành 5 năm
        </p>
        <p className="flex items-center gap-3 font-semibold">
          <Clock size={18} className="text-emerald-500" />
          Hỗ trợ kỹ thuật 24/7
        </p>
        <p className="flex items-center gap-3 font-semibold">
          <CheckCircle size={18} className="text-emerald-500" />
          Cam kết chính hãng
        </p>
      </div>

      <div className="space-y-3 pt-4 border-t border-white/10">
        <button
          onClick={handleAddToCart}
          className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase text-xs tracking-[0.18em] transition-all active:scale-95 shadow-xl shadow-blue-600/25 flex items-center justify-center gap-3"
        >
          <ShoppingCart size={20} />
          Đặt cọc giữ xe ngay
        </button>

        <button
          onClick={handleOpenViewingRequest}
          className="w-full h-16 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-2xl font-black uppercase text-xs tracking-[0.18em] transition-all flex items-center justify-center"
        >
          Liên hệ xem xe
        </button>
      </div>
    </div>

    <div className="p-6 bg-blue-600/5 border border-blue-500/10 rounded-[26px] flex items-start gap-4">
      <Shield size={22} className="text-blue-500 shrink-0 mt-0.5" />
      <div>
        <p className="text-blue-400 font-black uppercase text-[11px] tracking-wider mb-1">
          An tâm giao dịch
        </p>
        <p className="text-gray-400 text-sm leading-6">
          Khoản đặt cọc sẽ được hệ thống giữ an toàn cho đến khi hoàn tất bàn giao xe.
        </p>
      </div>
    </div>
  </div>
</aside>
        </div>
      </div>

      {showRequestModal && (
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-xl bg-[#111111] border border-white/10 rounded-[32px] p-8 md:p-10 relative shadow-2xl">
            <button
              onClick={() => setShowRequestModal(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition"
            >
              <X size={26} />
            </button>

            <h2 className="text-3xl font-black mb-2 uppercase text-white tracking-tight">
              Hẹn lịch xem xe
            </h2>
            <p className="text-gray-400 mb-8 font-semibold text-xs uppercase tracking-[0.18em]">
              Yêu cầu của bạn sẽ được gửi đến đối tác bán hàng
            </p>

            <form onSubmit={handleSubmitViewingRequest} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-500 ml-1">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={requestForm.full_name}
                    onChange={handleRequestChange}
                    className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white font-semibold outline-none focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-500 ml-1">
                    Số điện thoại
                  </label>
                  <input
                    type="text"
                    name="phone_number"
                    value={requestForm.phone_number}
                    onChange={handleRequestChange}
                    className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white font-semibold outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-500 ml-1">
                  Thời gian dự kiến
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    name="date"
                    required
                    className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white font-semibold outline-none focus:border-blue-500 transition-all"
                    value={requestForm.date}
                    onChange={handleRequestChange}
                  />
                  <select
                    name="time"
                    required
                    className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white font-semibold outline-none focus:border-blue-500 transition-all cursor-pointer"
                    value={requestForm.time}
                    onChange={handleRequestChange}
                  >
                    <option value="08:00">08:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-500 ml-1">
                  Ghi chú thêm
                </label>
                <textarea
                  name="message"
                  rows="3"
                  value={requestForm.message}
                  onChange={handleRequestChange}
                  placeholder="Nhập lời nhắn..."
                  className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white font-medium outline-none focus:border-blue-500 transition-all resize-none"
                />
              </div>

              <CustomButton
                type="submit"
                className="w-full h-16 text-sm rounded-[22px] shadow-xl shadow-blue-600/20 mt-4 font-black uppercase tracking-[0.18em]"
                disabled={submittingRequest}
              >
                {submittingRequest ? 'Hệ thống đang xử lý...' : 'Gửi yêu cầu ngay'}
              </CustomButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const HeroChip = ({ icon, text }) => (
  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-xs font-bold uppercase tracking-wide">
    <span className="text-blue-500">{icon}</span>
    <span>{text}</span>
  </div>
);

const SpecCard = ({ icon, label, value }) => (
  <div className="p-6 bg-white/[0.03] border border-white/10 rounded-[24px] hover:bg-white/[0.05] transition-all group">
    <div className="mb-4 text-blue-500 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">
      {label}
    </p>
    <p className="text-lg font-bold text-white uppercase tracking-tight">
      {value}
    </p>
  </div>
);

export default CarDetail;