const crypto = require('crypto');
const axios = require('axios');

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

const MOMO_ENDPOINT =
  process.env.MOMO_ENDPOINT || 'https://test-payment.momo.vn/v2/gateway/api/create';

const MOMO_PARTNER_CODE = process.env.MOMO_PARTNER_CODE || 'MOMO';
const MOMO_ACCESS_KEY = process.env.MOMO_ACCESS_KEY || 'F8BBA842ECF85';
const MOMO_SECRET_KEY =
  process.env.MOMO_SECRET_KEY || 'K951B6PE1waDMi640xX08PD3vg6EkVlz';

const MOMO_REQUEST_TYPE = process.env.MOMO_REQUEST_TYPE || 'payWithMethod';
const MOMO_LANG = process.env.MOMO_LANG || 'vi';

const generateOrderCode = (orderId) => {
  return `${MOMO_PARTNER_CODE}${Date.now()}_${orderId}`;
};

const generateRequestId = (orderId) => {
  return `${MOMO_PARTNER_CODE}_${Date.now()}_${orderId}`;
};

const createMomoSignature = ({
  accessKey,
  amount,
  extraData,
  ipnUrl,
  orderId,
  orderInfo,
  partnerCode,
  redirectUrl,
  requestId,
  requestType,
}) => {
  const rawSignature =
    `accessKey=${accessKey}` +
    `&amount=${amount}` +
    `&extraData=${extraData}` +
    `&ipnUrl=${ipnUrl}` +
    `&orderId=${orderId}` +
    `&orderInfo=${orderInfo}` +
    `&partnerCode=${partnerCode}` +
    `&redirectUrl=${redirectUrl}` +
    `&requestId=${requestId}` +
    `&requestType=${requestType}`;

  const signature = crypto
    .createHmac('sha256', MOMO_SECRET_KEY)
    .update(rawSignature)
    .digest('hex');

  return { rawSignature, signature };
};

const createMomoPayment = async (amount, orderId, extra = {}) => {
  const safeAmount = Number(amount) || 0;

  if (!orderId) {
    throw new Error('Thiếu orderId để tạo thanh toán MoMo');
  }

  if (safeAmount <= 0) {
    throw new Error('Số tiền thanh toán không hợp lệ');
  }

  const momoOrderId = generateOrderCode(orderId);
  const requestId = generateRequestId(orderId);

  const redirectUrl = `${FRONTEND_URL}/payment-result?orderId=${orderId}&method=momo`;
  const ipnUrl = `${BACKEND_URL}/api/payment/momo/ipn`;

  const extraData = Buffer.from(
    JSON.stringify({
      internalOrderId: orderId,
      source: 'carhub',
      ...extra,
    })
  ).toString('base64');

  const orderInfo = `Thanh toán cọc đơn hàng #${orderId}`;
  const partnerCode = MOMO_PARTNER_CODE;
  const accessKey = MOMO_ACCESS_KEY;
  const requestType = MOMO_REQUEST_TYPE;

  const { rawSignature, signature } = createMomoSignature({
    accessKey,
    amount: String(safeAmount),
    extraData,
    ipnUrl,
    orderId: momoOrderId,
    orderInfo,
    partnerCode,
    redirectUrl,
    requestId,
    requestType,
  });

  const requestBodyObject = {
    partnerCode,
    partnerName: 'CarHub',
    storeId: 'CarHubStore',
    requestId,
    amount: String(safeAmount),
    orderId: momoOrderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    lang: MOMO_LANG,
    requestType,
    autoCapture: true,
    extraData,
<<<<<<< HEAD
orderGroupId: '',
=======
    orderGroupId: '',
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
    signature,
  };

  const requestBody = JSON.stringify(requestBodyObject);

  try {
    const result = await axios({
      method: 'POST',
      url: MOMO_ENDPOINT,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(requestBody),
      },
      data: requestBody,
    });

    const data = result.data || {};

    if (Number(data.resultCode) !== 0) {
      throw new Error(data.message || 'MoMo trả về lỗi khi tạo thanh toán');
    }

    return {
      success: true,
      resultCode: data.resultCode,
      message: data.message,
      payUrl: data.payUrl,
      deeplink: data.deeplink || data.deeplinkWebInApp || null,
      qrCodeUrl: data.qrCodeUrl || null,
      requestId: data.requestId || requestId,
      orderId: data.orderId || momoOrderId,
      transId: data.transId || null,
      rawSignature,
      signature,
    };
  } catch (error) {
    if (error.response?.data) {
      console.error('MoMo create payment error response:', error.response.data);
      throw new Error(error.response.data.message || 'Tạo thanh toán MoMo thất bại');
    }

    console.error('MoMo create payment error:', error.message);
    throw error;
  }
};

module.exports = {
  createMomoPayment,
<<<<<<< HEAD
};
=======
};
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
