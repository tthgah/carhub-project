import React, { useState } from 'react';
import carService from '../../services/carService';
import { Upload, X, Zap, Clock, Activity, Shield, Maximize, Car } from 'lucide-react';

const PostCar = () => {
  const [formData, setFormData] = useState({
    brand: '',
    model_name: '',
    year: '',
    price: '',
    specs: '',
    description: '',
    hp: '',
    acceleration: '',
    max_speed: '',
    drive_train: '',
    transmission: '',
    engine: ''
  });

  const [images, setImages] = useState([]);
  const [heroImage, setHeroImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setImages((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const handleHeroChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setHeroImage(e.target.files[0]);
    }
  };

  const removeImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (heroImage) {
        data.append('hero_image', heroImage);
      }

      images.forEach((image) => {
        data.append('images', image);
      });

      await carService.postCar(data);
      setMessage('Đăng tin thành công! Tin của bạn đang chờ Admin duyệt.');

      setTimeout(() => {
        window.location.href = '/seller/manage-cars';
      }, 1200);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Lỗi khi đăng tin');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold text-white mb-8 uppercase tracking-tight">
          Đăng tin bán xe
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-300 mb-2">Hãng xe</label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="VD: Mercedes-Benz"
              className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Dòng xe</label>
            <input
              type="text"
              name="model_name"
              value={formData.model_name}
              onChange={handleChange}
              placeholder="VD: C200 Avantgarde"
              className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Năm sản xuất</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="2024"
              className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Giá bán (VND)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="1500000000"
              className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              required
            />
            <p className="text-xs text-gray-500 mt-2">
              {formData.price
                ? `${new Intl.NumberFormat('vi-VN').format(formData.price)} đ`
                : ''}
            </p>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-800">
            <div className="md:col-span-3">
              <h3 className="text-blue-500 font-bold uppercase text-sm">
                Thông số hiệu năng (Hiển thị ở trang chi tiết)
              </h3>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm">
                <Zap size={14} /> Công suất
              </label>
              <input
                type="text"
                name="hp"
                value={formData.hp}
                onChange={handleChange}
                placeholder="VD: 510 HP"
                className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm">
                <Clock size={14} /> Tăng tốc 0-100km/h
              </label>
              <input
                type="text"
                name="acceleration"
                value={formData.acceleration}
                onChange={handleChange}
                placeholder="VD: 3.9s"
                className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm">
                <Activity size={14} /> Tốc độ tối đa
              </label>
              <input
                type="text"
                name="max_speed"
                value={formData.max_speed}
                onChange={handleChange}
                placeholder="VD: 290 km/h"
                className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm">
                <Shield size={14} /> Hệ dẫn động
              </label>
              <input
                type="text"
                name="drive_train"
                value={formData.drive_train}
                onChange={handleChange}
                placeholder="VD: RWD hoặc AWD"
                className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm">
                <Maximize size={14} /> Hộp số
              </label>
              <input
                type="text"
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                placeholder="VD: 8-Speed Steptronic"
                className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm">
                <Car size={14} /> Loại động cơ
              </label>
              <input
                type="text"
                name="engine"
                value={formData.engine}
                onChange={handleChange}
                placeholder="VD: 3.0L Twin-Turbo"
                className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-6 border-t border-gray-800">
            <label className="block text-blue-500 font-bold mb-4 uppercase text-sm">
              Ảnh Hero (Ảnh sẽ hiển thị làm nền mờ ở trang chi tiết)
            </label>

            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-64 h-36 rounded-2xl overflow-hidden border border-gray-700 bg-black relative">
                {heroImage ? (
                  <img
                    src={URL.createObjectURL(heroImage)}
                    className="w-full h-full object-cover opacity-80"
                    alt="Hero preview"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-600">
                    Chưa có ảnh nền
                  </div>
                )}
              </div>

              <div className="flex-1 w-full">
                <label className="flex w-full h-36 border border-dashed border-gray-700 rounded-2xl flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition">
                  <Upload size={24} className="text-gray-500 mb-2" />
                  <span className="text-sm text-gray-400">Tải lên ảnh nền Hero</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleHeroChange}
                    accept="image/*"
                  />
                </label>

                {heroImage && (
                  <button
                    type="button"
                    onClick={() => setHeroImage(null)}
                    className="mt-3 px-4 py-2 rounded-xl bg-white/5 text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition"
                  >
                    Hủy ảnh Hero
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-300 mb-2">Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
              placeholder="Nhập mô tả xe..."
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-300 mb-3">Thêm ảnh chi tiết mới</label>
            <label className="flex flex-col items-center justify-center gap-3 border border-dashed border-blue-600/40 rounded-2xl p-8 bg-black cursor-pointer hover:border-blue-500 transition">
              <Upload size={28} className="text-blue-400" />
              <span className="text-gray-300">Chọn thêm ảnh mới</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {images.length > 0 && (
            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-3">Ảnh mới sẽ thêm</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((file, index) => (
                  <div key={index} className="relative">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`preview-${index}`}
                      className="w-full h-36 object-cover rounded-xl border border-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {message && (
            <div className="md:col-span-2 text-blue-400 font-medium">
              {message}
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white text-lg font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Đang xử lý...' : 'Xác nhận đăng tin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostCar;