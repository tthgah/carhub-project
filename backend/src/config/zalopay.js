const crypto = require("crypto");
const axios = require("axios");

const createZaloPayPayment = async (amount, orderId) => {
  const app_id = 2553;
  const key1 = "9ph319ecByr7u7j9sf6ik9O29ceY98sD";
  const endpoint = "https://sb-openapi.zalopay.vn/v2/create";

  const app_user = "user123";
  const app_time = Date.now();

  // ép ngày theo GMT+7
  const vn = new Date(app_time + 7 * 60 * 60 * 1000);
  const yy = String(vn.getUTCFullYear()).slice(-2);
  const mm = String(vn.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(vn.getUTCDate()).padStart(2, "0");
  const app_trans_id = `${yy}${mm}${dd}_${orderId}`;

  const item = "[]";
  const embed_data = "{}";
  const description = `Demo - Thanh toan don hang #${app_trans_id}`;

  const data = `${app_id}|${app_trans_id}|${app_user}|${Number(amount)}|${app_time}|${embed_data}|${item}`;
  const mac = crypto.createHmac("sha256", key1).update(data, "utf8").digest("hex");

  const order = {
    app_id,
    app_user,
    app_trans_id,
    app_time,
    amount: Number(amount),
    item,
    embed_data,
    description,
    bank_code: "",
    mac,
  };

  const body = new URLSearchParams(order).toString();
  console.log("data =", data);
  console.log("body =", body);
  console.log("mac  =", mac);

  const res = await axios.post(endpoint, body, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    timeout: 10000,
  });

  console.log("ZaloPay =", res.data);
  return res.data;
};

module.exports = { createZaloPayPayment };