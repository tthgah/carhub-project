const crypto = require('crypto');

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const MOMO_PARTNER_CODE = process.env.MOMO_PARTNER_CODE || 'MOMO_DEMO';
const MOMO_ACCESS_KEY = process.env.MOMO_ACCESS_KEY || 'ACCESS_KEY_DEMO';

const generateOrderCode = (orderId) => {
  const ts = Date.now().toString().slice(-8);
  return `OD${ts}${String(orderId).padStart(4, '0')}`;
};

const generateRequestId = (orderId) => {
  return `REQ_${Date.now()}_${orderId}`;
};

const generateTransId = (orderId) => {
  return `MMTXN_${Date.now()}_${orderId}`;
};

const createFakeSignature = (payload) => {
  const raw = [
    payload.partnerCode,
    payload.orderId,
    payload.requestId,
    payload.amount,
    payload.orderInfo,
  ].join('|');

  return crypto.createHash('sha256').update(raw).digest('hex');
};

const buildFakeQrCodeUrl = ({ orderId, amount }) => {
  const qrText = `FAKE_MOMO|ORDER:${orderId}|AMOUNT:${amount}|MERCHANT:CARHUB`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    qrText
  )}`;
};

const createMomoPayment = async (amount, orderId, extra = {}) => {
  const safeAmount = Number(amount) || 0;
  const orderCode = generateOrderCode(orderId);
  const requestId = generateRequestId(orderId);
  const transId = generateTransId(orderId);

  const payload = {
    partnerCode: MOMO_PARTNER_CODE,
    accessKey: MOMO_ACCESS_KEY,
    requestId,
    orderId: orderCode,
    amount: safeAmount,
    orderInfo: `Thanh toán cọc đơn hàng #${orderId}`,
    redirectUrl: `${FRONTEND_URL}/payment-result?orderId=${orderId}&status=success&method=momo&amount=${safeAmount}`,
    ipnUrl: `${FRONTEND_URL}/payment-result?orderId=${orderId}&status=success&method=momo&amount=${safeAmount}`,
    requestType: 'captureWallet',
    extraData: Buffer.from(
      JSON.stringify({
        orderId,
        amount: safeAmount,
        source: 'carhub-demo',
        ...extra,
      })
    ).toString('base64'),
    lang: 'vi',
    autoCapture: true,
  };

  const signature = createFakeSignature(payload);

  return {
    success: true,
    message: 'Fake MoMo payment created successfully',
    resultCode: 0,
    payType: 'qr',
    requestType: payload.requestType,

    partnerCode: payload.partnerCode,
    accessKey: payload.accessKey,
    requestId: payload.requestId,
    orderId: payload.orderId,
    transId,
    amount: payload.amount,
    orderInfo: payload.orderInfo,
    extraData: payload.extraData,
    signature,

    deeplink: '',
    qrCodeUrl: buildFakeQrCodeUrl({ orderId, amount: safeAmount }),
    payUrl: `${FRONTEND_URL}/fake-momo-gateway?orderId=${orderId}&amount=${safeAmount}&requestId=${requestId}&fakeOrderCode=${orderCode}`,
  };
};

const verifyFakeMomoCallback = (payload = {}) => {
  if (!payload.signature) return false;

  const expected = createFakeSignature({
    partnerCode: payload.partnerCode,
    orderId: payload.orderId,
    requestId: payload.requestId,
    amount: payload.amount,
    orderInfo: payload.orderInfo,
  });

  return expected === payload.signature;
};

const buildFakeMomoCallbackPayload = ({ orderId, amount, status = 'success' }) => {
  const safeAmount = Number(amount) || 0;
  const orderCode = generateOrderCode(orderId);
  const requestId = generateRequestId(orderId);

  const payload = {
    partnerCode: MOMO_PARTNER_CODE,
    orderId: orderCode,
    requestId,
    amount: safeAmount,
    orderInfo: `Thanh toán cọc đơn hàng #${orderId}`,
    resultCode: status === 'success' ? 0 : 1006,
    message:
      status === 'success'
        ? 'Giao dịch thành công.'
        : 'Giao dịch thất bại.',
    transId: generateTransId(orderId),
    responseTime: Date.now(),
  };

  return {
    ...payload,
    signature: createFakeSignature(payload),
  };
};

module.exports = {
  createMomoPayment,
  verifyFakeMomoCallback,
  buildFakeMomoCallbackPayload,
};