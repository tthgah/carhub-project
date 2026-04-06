import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  QrCode,
  Smartphone,
  ShieldCheck,
  Clock3,
  Copy,
  CheckCircle2,
} from 'lucide-react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(amount) || 0);
};

const pad = (num) => String(num).padStart(2, '0');

const FakeMomoGateway = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const orderId = params.get('orderId');
  const amount = Number(params.get('amount') || 0);

  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [processing, setProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  const fakeOrderCode = useMemo(() => {
    return `MM${String(orderId || '0').padStart(8, '0')}`;
  }, [orderId]);

  useEffect(() => {
    if (!orderId) {
      navigate('/cart');
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [orderId, navigate]);

  useEffect(() => {
    if (secondsLeft === 0 && !processing) {
      navigate(
        `/payment-result?orderId=${orderId}&status=failed&method=momo&amount=${amount}`
      );
    }
  }, [secondsLeft, processing, navigate, orderId, amount]);

  const timeParts = useMemo(() => {
    const hours = Math.floor(secondsLeft / 3600);
    const minutes = Math.floor((secondsLeft % 3600) / 60);
    const seconds = secondsLeft % 60;
    return { hours, minutes, seconds };
  }, [secondsLeft]);

  const handleSuccess = () => {
    setProcessing(true);
    setTimeout(() => {
      navigate(
        `/payment-result?orderId=${orderId}&status=success&method=momo&amount=${amount}`
      );
    }, 1500);
  };

  const handleFailed = () => {
    setProcessing(true);
    setTimeout(() => {
      navigate(
        `/payment-result?orderId=${orderId}&status=failed&method=momo&amount=${amount}`
      );
    }, 1200);
  };

  const handleBack = () => {
    navigate('/checkout');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fakeOrderCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error('Copy error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f2f5]">
      <div className="border-b border-pink-100 bg-white/90 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#ae2070] flex items-center justify-center text-white font-black text-lg shadow-[0_10px_30px_rgba(174,32,112,0.25)]">
              mo
            </div>
            <div>
              <p className="text-[#ae2070] text-2xl font-bold">MoMo</p>
              <p className="text-sm text-slate-500">Cổng thanh toán demo</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-slate-500">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span>Bảo mật SSL</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <Clock3 size={16} className="text-pink-500" />
              <span>Thanh toán nhanh chóng</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10 grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-[28px] border border-pink-100 p-7 shadow-[0_20px_60px_rgba(174,32,112,0.08)]">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Thông tin đơn hàng</h2>

              <div className="inline-flex items-center gap-2 bg-pink-50 text-[#ae2070] px-3 py-2 rounded-full text-sm font-medium">
                <CheckCircle2 size={15} />
                <span>Đang chờ thanh toán</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-sm text-slate-500 mb-2">Nhà cung cấp</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#ae2070] flex items-center justify-center text-white font-bold">
                    mo
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">CarHub</p>
                    <p className="text-sm text-slate-500">Gateway mô phỏng MoMo</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-sm text-slate-500 mb-2">Mã giao dịch</p>
                <div className="flex items-center gap-3">
                  <p className="text-xl font-bold text-slate-900">{fakeOrderCode}</p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-xl border border-pink-100 bg-pink-50 px-3 py-2 text-sm text-[#ae2070] font-medium hover:bg-pink-100 transition"
                  >
                    <Copy size={15} />
                    <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-sm text-slate-500 mb-2">Mô tả giao dịch</p>
                <p className="text-base font-semibold text-slate-800">
                  Thanh toán tiền cọc giữ xe
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-sm text-slate-500 mb-2">Số tiền thanh toán</p>
                <p className="text-3xl font-bold text-[#ae2070]">
                  {formatCurrency(amount)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#fdeaf3] to-[#fff6fa] rounded-[28px] border border-pink-100 p-6 shadow-[0_10px_30px_rgba(174,32,112,0.05)]">
            <p className="text-slate-600 text-sm mb-4">Phiên thanh toán sẽ hết hạn sau</p>

            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-pink-100 p-5 text-center">
                <p className="text-3xl font-bold text-[#ae2070]">{pad(timeParts.hours)}</p>
                <p className="text-xs text-slate-500 mt-1">Giờ</p>
              </div>

              <div className="rounded-2xl bg-white border border-pink-100 p-5 text-center">
                <p className="text-3xl font-bold text-[#ae2070]">{pad(timeParts.minutes)}</p>
                <p className="text-xs text-slate-500 mt-1">Phút</p>
              </div>

              <div className="rounded-2xl bg-white border border-pink-100 p-5 text-center">
                <p className="text-3xl font-bold text-[#ae2070]">{pad(timeParts.seconds)}</p>
                <p className="text-xs text-slate-500 mt-1">Giây</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleBack}
            className="text-[#ae2070] font-semibold hover:underline"
          >
            Quay lại trang thanh toán
          </button>
        </div>

        <div className="relative bg-white rounded-[32px] border border-pink-100 shadow-[0_30px_80px_rgba(174,32,112,0.12)] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-pink-500/10 blur-3xl" />
            <div className="absolute left-10 bottom-10 w-48 h-48 rounded-full bg-fuchsia-400/10 blur-3xl" />
          </div>

          <div className="relative z-10 bg-gradient-to-r from-[#d61b7f] via-[#c71585] to-[#ae2070] px-8 py-8 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm font-medium">
                  <QrCode size={16} />
                  <span>MoMo QR</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mt-4">
                  Quét mã để thanh toán
                </h1>

                <p className="text-white/90 mt-2 text-base">
                  Sử dụng ứng dụng MoMo hoặc app ngân hàng hỗ trợ QR để hoàn tất giao dịch.
                </p>
              </div>

              <div className="bg-white/15 rounded-2xl px-5 py-4 min-w-[180px]">
                <p className="text-sm text-white/80">Mã đơn hàng</p>
                <p className="text-xl font-bold mt-1">{fakeOrderCode}</p>
                <p className="text-sm text-white/80 mt-3">Số tiền</p>
                <p className="text-2xl font-bold">{formatCurrency(amount)}</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-8 py-10">
            <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-10 items-center">
              <div className="flex justify-center">
                <div className="bg-[#fff7fb] border-2 border-dashed border-pink-200 rounded-[28px] p-6 shadow-sm">
                  <div className="bg-white rounded-[24px] p-5 shadow-md animate-pulse">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=FAKE_MOMO_ORDER_${orderId}_AMOUNT_${amount}`}
                      alt="Fake MoMo QR"
                      className="w-[300px] h-[300px]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-pink-50 text-[#ae2070] flex items-center justify-center shrink-0">
                      <Smartphone size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">
                        Thanh toán bằng ứng dụng
                      </h3>
                      <p className="text-slate-500 mt-1 leading-6">
                        Mở ứng dụng MoMo hoặc ứng dụng ngân hàng, chọn quét QR để thanh toán.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-pink-50 text-[#ae2070] flex items-center justify-center shrink-0">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">
                        An toàn và tin cậy
                      </h3>
                      <p className="text-slate-500 mt-1 leading-6">
                        Đây là giao diện mô phỏng cổng thanh toán MoMo dành cho mục đích demo đồ án.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-3xl bg-[#fff8fc] border border-pink-100 p-6">
                  <p className="text-sm text-slate-500 mb-4">Ứng dụng hỗ trợ</p>
                  <div className="flex flex-wrap gap-3">
                    {['MoMo', 'Mobile Banking', 'VietQR', 'ATM Card'].map((item) => (
                      <span
                        key={item}
                        className="px-4 py-2 rounded-full bg-white border border-pink-100 text-slate-700 text-sm font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleSuccess}
                    disabled={processing}
                    className="flex-1 rounded-2xl bg-[#ae2070] text-white font-bold px-6 py-4 hover:bg-[#94195f] transition disabled:opacity-60"
                  >
                    Thanh toán thành công
                  </button>

                  <button
                    onClick={handleFailed}
                    disabled={processing}
                    className="flex-1 rounded-2xl bg-slate-100 text-slate-700 font-bold px-6 py-4 hover:bg-slate-200 transition disabled:opacity-60"
                  >
                    Thanh toán thất bại
                  </button>
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  Hệ thống sẽ tự động chuyển trạng thái đơn hàng sau khi bạn chọn kết quả thanh toán.
                </p>
              </div>
            </div>
          </div>

          {processing && (
            <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-pink-200 border-t-[#ae2070] rounded-full animate-spin mx-auto" />
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  Đang xử lý giao dịch...
                </h3>
                <p className="text-slate-500 mt-2">
                  Vui lòng chờ trong giây lát để cập nhật trạng thái đơn hàng.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FakeMomoGateway;