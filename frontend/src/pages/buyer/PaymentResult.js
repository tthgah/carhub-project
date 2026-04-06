import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import API from '../../services/api';
import cartService from '../../services/cartService';
import {
  CheckCircle2,
  XCircle,
  FileCheck2,
  ArrowRight,
  ReceiptText,
  Wallet,
  CircleDashed,
} from 'lucide-react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(amount) || 0);
};

const PaymentResult = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [resultStatus, setResultStatus] = useState('pending');

  const orderId = params.get('orderId');
  const status = params.get('status');
  const amount = params.get('amount');
  const method = params.get('method');

  useEffect(() => {
    const handlePaymentResult = async () => {
      try {
        if (!orderId || !status) {
          setMessage('Thiếu thông tin thanh toán');
          setResultStatus('failed');
          setLoading(false);
          return;
        }

        if (status === 'success' || status === 'failed') {
          await API.post('/payment/fake-result', {
            orderId,
            status,
          });

          if (status === 'success') {
            cartService.clearCart?.();
            setMessage('Thanh toán cọc thành công. Đơn hàng của bạn đã được xác nhận.');
            setResultStatus('success');
          } else {
            setMessage('Thanh toán không thành công. Bạn có thể thử lại hoặc chọn phương thức khác.');
            setResultStatus('failed');
          }
        } else if (status === 'created') {
          setMessage('Đơn hàng đã được tạo thành công.');
          setResultStatus('created');
        } else {
          setMessage('Trạng thái thanh toán không hợp lệ.');
          setResultStatus('failed');
        }
      } catch (error) {
        console.error(error);
        setMessage(
          error?.response?.data?.message ||
            'Có lỗi xảy ra khi xử lý kết quả thanh toán'
        );
        setResultStatus('failed');
      } finally {
        setLoading(false);
      }
    };

    handlePaymentResult();
  }, [orderId, status]);

  const resultMeta = useMemo(() => {
    if (resultStatus === 'success') {
      return {
        title: 'Thanh toán thành công',
        icon: CheckCircle2,
        iconWrap: 'bg-emerald-500/15 text-emerald-400',
        titleColor: 'text-emerald-400',
        bg:
          'bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.15),_transparent_30%),linear-gradient(180deg,_rgba(2,6,23,1),_rgba(15,23,42,1))]',
      };
    }

    if (resultStatus === 'created') {
      return {
        title: 'Đơn hàng đã được tạo',
        icon: FileCheck2,
        iconWrap: 'bg-amber-500/15 text-amber-400',
        titleColor: 'text-amber-400',
        bg:
          'bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.12),_transparent_30%),linear-gradient(180deg,_rgba(2,6,23,1),_rgba(15,23,42,1))]',
      };
    }

    return {
      title: 'Thanh toán thất bại',
      icon: XCircle,
      iconWrap: 'bg-rose-500/15 text-rose-400',
      titleColor: 'text-rose-400',
      bg:
        'bg-[radial-gradient(circle_at_top,_rgba(244,63,94,0.12),_transparent_30%),linear-gradient(180deg,_rgba(2,6,23,1),_rgba(15,23,42,1))]',
    };
  }, [resultStatus]);

  const paymentMethodLabel = useMemo(() => {
    if (method === 'momo') return 'MoMo';
    if (method === 'zalopay') return 'ZaloPay';
    if (resultStatus === 'created') return 'Đơn hàng đã tạo';
    return 'ZaloPay';
  }, [method, resultStatus]);

  const paymentStepLabel = useMemo(() => {
    if (resultStatus === 'success') {
      if (method === 'momo') return 'Thanh toán cọc thành công qua MoMo';
      if (method === 'zalopay') return 'Thanh toán cọc thành công qua ZaloPay';
      return 'Thanh toán cọc thành công';
    }

    if (resultStatus === 'created') {
      return 'Đơn hàng đang chờ xử lý';
    }

    if (method === 'momo') return 'Thanh toán MoMo chưa hoàn tất';
    if (method === 'zalopay') return 'Thanh toán ZaloPay chưa hoàn tất';
    return 'Thanh toán chưa hoàn tất';
  }, [resultStatus, method]);

  const paymentStepDesc = useMemo(() => {
    if (resultStatus === 'success') {
      return 'Hệ thống đã cập nhật trạng thái thanh toán cho đơn hàng của bạn.';
    }

    if (resultStatus === 'created') {
      return 'Đơn hàng của bạn đã được ghi nhận và đang chờ xác nhận từ hệ thống.';
    }

    if (method === 'momo') {
      return 'Bạn có thể thử lại với cổng thanh toán MoMo demo hoặc chọn phương thức khác.';
    }

    if (method === 'zalopay') {
      return 'Bạn có thể thử lại với cổng thanh toán ZaloPay demo hoặc chọn phương thức khác.';
    }

    return 'Bạn có thể thử lại với cổng thanh toán demo hoặc chọn phương thức khác.';
  }, [resultStatus, method]);

  const ResultIcon = resultMeta.icon;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200/20 border-t-blue-500 rounded-full animate-spin mx-auto" />
          <h2 className="mt-5 text-2xl font-bold">Đang xử lý kết quả thanh toán...</h2>
          <p className="text-slate-400 mt-2">
            Vui lòng chờ trong giây lát để hệ thống cập nhật trạng thái đơn hàng.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${resultMeta.bg} text-white`}>
      <div className="max-w-5xl mx-auto px-4 lg:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-sm shadow-[0_30px_80px_rgba(0,0,0,0.35)] overflow-hidden">
            <div className="px-6 md:px-10 pt-10 md:pt-12 pb-8 text-center">
              <div
                className={`w-24 h-24 rounded-[30px] mx-auto flex items-center justify-center ${resultMeta.iconWrap}`}
              >
                <ResultIcon size={44} />
              </div>

              <h1 className={`mt-6 text-3xl md:text-4xl font-bold ${resultMeta.titleColor}`}>
                {resultMeta.title}
              </h1>

              <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-7">
                {message}
              </p>
            </div>

            <div className="px-6 md:px-10 pb-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center gap-3 text-slate-400 text-sm">
                    <ReceiptText size={16} />
                    <span>Mã đơn hàng</span>
                  </div>
                  <p className="mt-3 text-xl font-bold">#{orderId || '---'}</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center gap-3 text-slate-400 text-sm">
                    <Wallet size={16} />
                    <span>Số tiền cọc</span>
                  </div>
                  <p className="mt-3 text-xl font-bold">
                    {amount ? formatCurrency(amount) : '50.000.000 ₫'}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center gap-3 text-slate-400 text-sm">
                    <CircleDashed size={16} />
                    <span>Phương thức</span>
                  </div>
                  <p className="mt-3 text-xl font-bold">{paymentMethodLabel}</p>
                </div>
              </div>

              <div className="mt-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-7">
                <h3 className="text-xl font-bold mb-6">Tiến trình đơn hàng</h3>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <p className="font-semibold">Đơn hàng đã được tạo</p>
                      <p className="text-slate-400 text-sm mt-1">
                        Thông tin đặt cọc của bạn đã được ghi nhận trong hệ thống.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                        resultStatus === 'success'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : resultStatus === 'created'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {resultStatus === 'success' ? (
                        <CheckCircle2 size={18} />
                      ) : resultStatus === 'created' ? (
                        <FileCheck2 size={18} />
                      ) : (
                        <XCircle size={18} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold">{paymentStepLabel}</p>
                      <p className="text-slate-400 text-sm mt-1">{paymentStepDesc}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                      <ArrowRight size={18} />
                    </div>
                    <div>
                      <p className="font-semibold">Bước tiếp theo</p>
                      <p className="text-slate-400 text-sm mt-1">
                        Nhân viên sẽ liên hệ xác nhận đơn và hướng dẫn hoàn tất thủ tục nhận xe.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/my-orders')}
                  className="flex-1 rounded-2xl bg-blue-600 text-white font-bold px-6 py-4 hover:bg-blue-700 transition"
                >
                  Xem đơn hàng của tôi
                </button>

                {resultStatus === 'failed' ? (
                  <button
                    onClick={() => navigate('/checkout')}
                    className="flex-1 rounded-2xl bg-white/10 text-white font-bold px-6 py-4 hover:bg-white/15 transition border border-white/10"
                  >
                    Thử lại thanh toán
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/')}
                    className="flex-1 rounded-2xl bg-white/10 text-white font-bold px-6 py-4 hover:bg-white/15 transition border border-white/10"
                  >
                    Tiếp tục khám phá xe
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentResult;