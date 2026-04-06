import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, Upload, Image as ImageIcon, Zap, Clock, Activity, Shield, Maximize, Car } from 'lucide-react';
import carService from '../../services/carService';

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    brand: '',
    model_name: '',
    year: '',
    price: '',
    specs: '',
    description: '',
    // Cập nhật thêm các trường thông số chi tiết
    hp: '',
    acceleration: '',
    max_speed: '',
    drive_train: '',
    transmission: '',
    engine: ''
  });

  const [keptImages, setKeptImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  // Cập nhật thêm state cho ảnh Hero
  const [heroImage, setHeroImage] = useState(null); 
  const [currentHeroImage, setCurrentHeroImage] = useState('');

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const car = await carService.getSellerCarById(id);

        setFormData({
          brand: car.brand || '',
          model_name: car.model_name || '',
          year: car.year || '',
          price: car.price || '',
          specs: car.specs || '',
          description: car.description || '',
          // Load dữ liệu cũ từ server
          hp: car.hp || '',
          acceleration: car.acceleration || '',
          max_speed: car.max_speed || '',
          drive_train: car.drive_train || '',
          transmission: car.transmission || '',
          engine: car.engine || ''
        });

        setCurrentHeroImage(car.hero_image || '');
        const oldImgs = car.images ? car.images.split(',') : [];
        setKeptImages(oldImgs);
      } catch (error) {
        console.error('Lỗi lấy bài đăng:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRemoveOldImage = (imgToRemove) => {
    setKeptImages((prev) => prev.filter((img) => img !== imgToRemove));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setNewImages((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  // Hàm xử lý chọn ảnh Hero mới
  const handleHeroChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setHeroImage(e.target.files[0]);
    }
  };

  const handleRemoveNewImage = (indexToRemove) => {
    setNewImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const submitData = new FormData();
      // Gửi tất cả các trường trong formData
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });

      submitData.append('keptImages', JSON.stringify(keptImages));
      
      // Gửi ảnh Hero nếu có thay đổi
      if (heroImage) {
        submitData.append('hero_image', heroImage);
      }

      newImages.forEach((img) => {
        submitData.append('images', img);
      });

      const res = await carService.updateSellerCar(id, submitData);
      setMessage(res.message || 'Cập nhật bài đăng thành công');

      setTimeout(() => {
        navigate('/seller/manage-cars');
      }, 1200);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Cập nhật thất bại');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-white">Đang tải bài đăng...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold text-white mb-8 uppercase tracking-tight">Chỉnh sửa bài đăng</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* CÁC TRƯỜNG CŨ CỦA BẠN */}
          <div>
            <label className="block text-gray-300 mb-2">Hãng xe</label>
            <input type="text" name="brand" value={formData.brand} onChange={handleChange} className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Dòng xe</label>
            <input type="text" name="model_name" value={formData.model_name} onChange={handleChange} className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Năm sản xuất</label>
            <input type="number" name="year" value={formData.year} onChange={handleChange} className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Giá bán (VND)</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
          </div>

          {/* CẬP NHẬT MỚI: CÁC TRƯỜNG THÔNG SỐ KỸ THUẬT CHI TIẾT */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-800">
            <div className="md:col-span-3"><h3 className="text-blue-500 font-bold uppercase text-sm">Thông số hiệu năng (Chỉnh sửa để hiển thị ở trang chi tiết)</h3></div>
            <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm"><Zap size={14}/> Công suất</label>
                <input type="text" name="hp" value={formData.hp} onChange={handleChange} placeholder="VD: 510 HP" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
            </div>
            <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm"><Clock size={14}/> Tăng tốc 0-100km/h</label>
                <input type="text" name="acceleration" value={formData.acceleration} onChange={handleChange} placeholder="VD: 3.9s" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
            </div>
            <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm"><Activity size={14}/> Tốc độ tối đa</label>
                <input type="text" name="max_speed" value={formData.max_speed} onChange={handleChange} placeholder="VD: 290 km/h" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
            </div>
            <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm"><Shield size={14}/> Hệ dẫn động</label>
                <input type="text" name="drive_train" value={formData.drive_train} onChange={handleChange} placeholder="VD: RWD hoặc AWD" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
            </div>
            <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm"><Maximize size={14}/> Hộp số</label>
                <input type="text" name="transmission" value={formData.transmission} onChange={handleChange} placeholder="VD: 8-Speed Steptronic" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
            </div>
            <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm"><Car size={14}/> Loại động cơ</label>
                <input type="text" name="engine" value={formData.engine} onChange={handleChange} placeholder="VD: 3.0L Twin-Turbo" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" />
            </div>
          </div>

          {/* CẬP NHẬT MỚI: PHẦN CHỌN ẢNH HERO (ẢNH NỀN MỜ) */}
          <div className="md:col-span-2 pt-6 border-t border-gray-800">
            <label className="block text-blue-500 font-bold mb-4 uppercase text-sm">Ảnh Hero (Ảnh sẽ hiển thị làm nền mờ ở trang chi tiết)</label>
            <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-64 h-36 rounded-2xl overflow-hidden border border-gray-700 bg-black relative">
                   <img src={heroImage ? URL.createObjectURL(heroImage) : currentHeroImage} className="w-full h-full object-cover opacity-60" alt="Current Hero" />
                   {!heroImage && !currentHeroImage && <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-600">Chưa có ảnh nền</div>}
                </div>
                <label className="flex-1 w-full h-36 border border-dashed border-gray-700 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition">
                    <Upload size={24} className="text-gray-500 mb-2" />
                    <span className="text-sm text-gray-400">Tải lên ảnh nền Hero mới</span>
                    <input type="file" className="hidden" onChange={handleHeroChange} accept="image/*" />
                </label>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-300 mb-2">Mô tả</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white" placeholder="Nhập mô tả xe..." />
          </div>

          {/* PHẦN QUẢN LÝ ẢNH CŨ CỦA BẠN (GIỮ NGUYÊN) */}
          <div className="md:col-span-2">
            <label className="block text-gray-300 mb-3">Ảnh hiện tại đang giữ</label>
            {keptImages.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {keptImages.map((img, index) => (
                  <div key={index} className="relative group">
                    <img src={img} alt={`old-${index}`} className="w-full h-36 object-cover rounded-xl border border-gray-700" />
                    <button type="button" onClick={() => handleRemoveOldImage(img)} className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"><X size={14} /></button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-gray-700 rounded-2xl p-6 text-center text-gray-500">Không còn ảnh cũ nào được giữ lại</div>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-300 mb-3">Thêm ảnh chi tiết mới</label>
            <label className="flex flex-col items-center justify-center gap-3 border border-dashed border-blue-600/40 rounded-2xl p-8 bg-black cursor-pointer hover:border-blue-500 transition">
              <Upload size={28} className="text-blue-400" />
              <span className="text-gray-300">Chọn thêm ảnh mới</span>
              <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>

          {newImages.length > 0 && (
            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-3">Ảnh mới sẽ thêm</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {newImages.map((file, index) => (
                  <div key={index} className="relative">
                    <img src={URL.createObjectURL(file)} alt={`new-${index}`} className="w-full h-36 object-cover rounded-xl border border-gray-700" />
                    <button type="button" onClick={() => handleRemoveNewImage(index)} className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"><X size={14} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {message && <div className="md:col-span-2 text-blue-400 font-medium">{message}</div>}

          <div className="md:col-span-2">
            <button type="submit" className="w-full h-14 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white text-lg font-bold transition">
              Lưu thay đổi bài đăng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCar;