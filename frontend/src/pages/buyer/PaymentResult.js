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

const DEFAULT_DEPOSIT = 50000000;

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
  const [paymentData, setPaymentData] = useState(null);

  const orderId = params.get('orderId');
  const method = params.get('method') || 'momo';
  const resultCode = params.get('resultCode');

  useEffect(() => {
    const handlePaymentResult = async () => {
      try {
        if (!orderId) {
          setMessage('Thiếu mã đơn hàng để kiểm tra kết quả thanh toán.');
          setResultStatus('failed');
          return;
        }

<<<<<<< HEAD
        const isGatewaySuccess = Number(resultCode) === 0;

        const res = await API.get(`/payment/status/${orderId}`);
        const data = res.data;
        setPaymentData(data);

        const paymentStatus = String(data?.paymentStatus || '').toLowerCase();
        const orderStatus = String(
          data?.orderStatus || data?.order_status || ''
        ).toLowerCase();

        if (paymentStatus === 'failed') {
          setMessage(
            'Thanh toán không thành công hoặc đã bị hủy. Bạn có thể thử lại.'
          );
=======
        const res = await API.get(`/payment/status/${orderId}`);
        const data = res.data;

        setPaymentData(data);

        const paymentStatus = data?.paymentStatus;
        const orderStatus = data?.orderStatus;

        if (
          paymentStatus === 'paid' &&
          orderStatus === 'paid_waiting_seller_confirm'
        ) {
          cartService.clearCart?.();
          setMessage(
            'Thanh toán cọc thành công. Đơn hàng của bạn hiện đang chờ người bán xác nhận.'
          );
          setResultStatus('success');
        } else if (paymentStatus === 'paid' && orderStatus === 'payment_confirmed') {
          cartService.clearCart?.();
          setMessage(
            'Thanh toán cọc đã hoàn tất và người bán đã xác nhận đơn hàng của bạn.'
          );
          setResultStatus('confirmed');
        } else if (paymentStatus === 'failed') {
          setMessage(
            'Thanh toán không thành công hoặc đã bị hủy. Bạn có thể thử lại.'
          );
          setResultStatus('failed');
        } else if (paymentStatus === 'unpaid' || orderStatus === 'pending_payment') {
          if (Number(resultCode) === 0) {
            setMessage(
              'Giao dịch đã được gửi đi, hệ thống đang chờ MoMo cập nhật kết quả thanh toán.'
            );
            setResultStatus('pending');
          } else {
            setMessage(
              'Đơn hàng đã được tạo nhưng chưa ghi nhận thanh toán. Vui lòng kiểm tra lại giao dịch.'
            );
            setResultStatus('created');
          }
        } else {
          setMessage('Không xác định được trạng thái thanh toán của đơn hàng.');
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
          setResultStatus('failed');
          return;
        }

        if (
          orderStatus === 'payment_confirmed' ||
          orderStatus === 'confirmed'
        ) {
          cartService.clearCart?.();
          setMessage(
            'Thanh toán thành công và người bán đã xác nhận đơn hàng của bạn.'
          );
          setResultStatus('confirmed');
          return;
        }

        if (
          paymentStatus === 'paid' ||
          orderStatus === 'paid_waiting_seller_confirm' ||
          isGatewaySuccess
        ) {
          cartService.clearCart?.();
          setMessage('THANH TOÁN THÀNH CÔNG - CHỜ NGƯỜI BÁN XÁC NHẬN');
          setResultStatus('success');
          return;
        }

        if (
          paymentStatus === 'unpaid' ||
          orderStatus === 'pending_payment'
        ) {
          setMessage(
            'Đơn hàng đã được tạo nhưng chưa ghi nhận thanh toán. Vui lòng kiểm tra lại giao dịch.'
          );
          setResultStatus('created');
          return;
        }

        setMessage('Không xác định được trạng thái thanh toán của đơn hàng.');
        setResultStatus('failed');
      } catch (error) {
        console.error('PaymentResult error:', error);
        setMessage(
          error?.response?.data?.message ||
            'Có lỗi xảy ra khi kiểm tra kết quả thanh toán'
        );
        setResultStatus('failed');
      } finally {
        setLoading(false);
      }
    };

    handlePaymentResult();
  }, [orderId, resultCode]);
<<<<<<< HEAD

  useEffect(() => {
    if (
      (resultStatus !== 'success' && resultStatus !== 'pending') ||
      !orderId
    ) {
      return;
    }

    const interval = setInterval(async () => {
      try {
        const res = await API.get(`/payment/status/${orderId}`);
        const data = res.data;

        setPaymentData(data);

        const paymentStatus = String(data?.paymentStatus || '').toLowerCase();
        const orderStatus = String(
          data?.orderStatus || data?.order_status || ''
        ).toLowerCase();

        if (paymentStatus === 'failed') {
          setMessage(
            'Thanh toán không thành công hoặc đã bị hủy. Bạn có thể thử lại.'
          );
          setResultStatus('failed');
          return;
        }

        if (
          orderStatus === 'payment_confirmed' ||
          orderStatus === 'confirmed'
        ) {
          cartService.clearCart?.();
          setMessage(
            'Thanh toán thành công và người bán đã xác nhận đơn hàng của bạn.'
          );
          setResultStatus('confirmed');
          return;
        }

        if (
          paymentStatus === 'paid' ||
          orderStatus === 'paid_waiting_seller_confirm'
        ) {
          cartService.clearCart?.();
          setMessage('THANH TOÁN THÀNH CÔNG - CHỜ NGƯỜI BÁN XÁC NHẬN');
          setResultStatus('success');
        }
      } catch (error) {
        console.error('Auto refresh payment status error:', error);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [resultStatus, orderId]);
=======
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c

  const resultMeta = useMemo(() => {
    if (resultStatus === 'success' || resultStatus === 'confirmed') {
      return {
        title:
          resultStatus === 'confirmed'
            ? 'Đã xác nhận thanh toán'
            : 'Thanh toán thành công',
        icon: CheckCircle2,
        iconWrap: 'bg-emerald-500/15 text-emerald-400',
        titleColor: 'text-emerald-400',
        bg:
          'bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.15),_transparent_30%),linear-gradient(180deg,_rgba(2,6,23,1),_rgba(15,23,42,1))]',
      };
    }

    if (resultStatus === 'created' || resultStatus === 'pending') {
      return {
        title:
          resultStatus === 'pending'
<<<<<<< HEAD
            ? 'Đang xử lý thanh toán'
=======
            ? 'Đang chờ cập nhật thanh toán'
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
            : 'Đơn hàng đã được tạo',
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
    return 'MoMo';
  }, [method]);

  const paymentStepLabel = useMemo(() => {
    if (resultStatus === 'confirmed') {
      return 'Người bán đã xác nhận thanh toán';
    }

    if (resultStatus === 'success') {
<<<<<<< HEAD
      return 'Thanh toán thành công - chờ người bán xác nhận';
    }

    if (resultStatus === 'pending') {
      return 'Đang xử lý thanh toán';
=======
      return 'Thanh toán cọc thành công qua MoMo';
    }

    if (resultStatus === 'pending') {
      return 'Đang chờ hệ thống cập nhật thanh toán';
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
    }

    if (resultStatus === 'created') {
      return 'Đơn hàng đã được tạo, chưa ghi nhận thanh toán';
    }

    return 'Thanh toán MoMo chưa hoàn tất';
  }, [resultStatus]);

  const paymentStepDesc = useMemo(() => {
    if (resultStatus === 'confirmed') {
      return 'Đơn hàng của bạn đã được người bán xác nhận sau khi nhận thanh toán cọc.';
    }

    if (resultStatus === 'success') {
<<<<<<< HEAD
      return 'Hệ thống đã ghi nhận giao dịch thành công. Đơn hàng hiện đang chờ người bán xác nhận.';
    }

    if (resultStatus === 'pending') {
      return 'Hệ thống đang xử lý trạng thái thanh toán của đơn hàng.';
=======
      return 'Hệ thống đã ghi nhận thanh toán và đang chờ người bán xác nhận đơn hàng.';
    }

    if (resultStatus === 'pending') {
      return 'MoMo có thể đang xử lý hoặc hệ thống chưa nhận được IPN. Vui lòng chờ thêm trong giây lát.';
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
    }

    if (resultStatus === 'created') {
      return 'Đơn hàng đã tồn tại trong hệ thống nhưng chưa ghi nhận thanh toán thành công.';
    }

    return 'Bạn có thể quay lại trang thanh toán để thử lại giao dịch.';
  }, [resultStatus]);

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
<<<<<<< HEAD
                    {formatCurrency(
                      paymentData?.depositAmount ||
                        paymentData?.deposit_amount ||
                        DEFAULT_DEPOSIT
                    )}
=======
                    {formatCurrency(paymentData?.depositAmount || DEFAULT_DEPOSIT)}
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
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
                        resultStatus === 'success' || resultStatus === 'confirmed'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : resultStatus === 'created' || resultStatus === 'pending'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {resultStatus === 'success' || resultStatus === 'confirmed' ? (
                        <CheckCircle2 size={18} />
                      ) : resultStatus === 'created' || resultStatus === 'pending' ? (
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
                        {resultStatus === 'confirmed'
                          ? 'Bạn có thể theo dõi đơn hàng và chờ hướng dẫn bàn giao xe từ người bán.'
                          : 'Người bán sẽ kiểm tra giao dịch và xác nhận đơn hàng của bạn trong bước tiếp theo.'}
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