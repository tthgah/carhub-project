import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

import carService from '../../services/carService';
import CarCard from '../../components/ui/CarCard';

const heroSlides = [
  {
    id: 1,
    type: 'video',
    video: '/media/hero/hero-video.mp4',
    alt: 'Hero video',
  },
];

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const swiperRef = useRef(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await carService.getCars();
        setCars(data.slice(0, 6));
      } catch (err) {
        console.error('Lỗi lấy dữ liệu xe:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  return (
    <div className="bg-[#050505] min-h-screen text-white font-['Inter']">
      <section className="relative h-[95vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop
            speed={1200}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="h-full w-full hero-swiper"
          >
            {heroSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative h-full w-full overflow-hidden">
                  {slide.type === 'video' ? (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover scale-[1.02]"
                    >
                      <source src={slide.video} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="h-full w-full object-cover"
                    />
                  )}

                  <div className="absolute inset-0 bg-black/35" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-[#050505]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>


<div className="relative z-10 text-center px-6 max-w-5xl group">
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9 }}
    className="opacity-45 scale-[0.985] blur-[1px] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:blur-0"
  >
    <span className="inline-block px-4 py-1.5 mb-5 text-[11px] md:text-xs font-semibold tracking-[0.35em] uppercase bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-300/80 backdrop-blur-md transition-all duration-500 group-hover:bg-blue-600/20 group-hover:text-blue-200 group-hover:border-blue-400/40">
      Kỷ nguyên mới của tốc độ
    </span>

    <h1 className="text-4xl md:text-6xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-5 text-white/75 transition-all duration-500 group-hover:text-white">
      KHÁM PHÁ <br />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-300 to-white italic transition-all duration-500 group-hover:from-blue-400 group-hover:via-blue-200 group-hover:to-white">
        SIÊU PHẨM
      </span>
    </h1>

    <div className="w-24 md:w-32 h-[3px] bg-blue-500/70 mx-auto mb-6 rounded-full transition-all duration-500 group-hover:w-32 md:group-hover:w-40 group-hover:bg-blue-400" />

    <p className="text-gray-300/70 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed transition-all duration-500 group-hover:text-gray-100">
      Trải nghiệm nền tảng giao dịch siêu xe hạng sang
      <br className="hidden md:block" />
      với tiêu chuẩn thẩm mỹ và công nghệ hàng đầu Việt Nam.
    </p>
  </motion.div>
</div>

        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
          onClick={() =>
            document.getElementById('inventory-section')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400">Cuộn xuống</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-10 bg-gradient-to-b from-blue-500 to-transparent"
          />
          <ChevronDown size={14} className="text-blue-400" />
        </div>
      </section>

      <section id="inventory-section" className="py-24 container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2 uppercase tracking-tighter">
              Bộ sưu tập nổi bật
            </h2>
            <div className="h-1 w-20 bg-blue-600" />
          </div>

          <Link
            to="/inventory"
            className="text-blue-400 hover:text-blue-300 text-sm font-bold transition"
          >
            XEM TẤT CẢ XE →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-white/5 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {cars.length > 0 ? (
              cars.map((car, index) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CarCard car={car} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 border border-white/10 rounded-3xl">
                <p className="text-gray-500 italic text-lg">
                  Kho xe đang được cập nhật. Vui lòng quay lại sau!
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;