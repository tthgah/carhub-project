const db = require('../config/db');

const Order = {
  // ================= CREATE ORDER =================
  create: async (orderData) => {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const {
        buyer_id,
        items,
        total_amount,
        deposit_amount,
        remaining_amount,
        full_name,
        phone_number,
        address,
        paymentMethod,
        paymentType,
        order_status,
      } = orderData;

      const firstCarId = items?.[0]?.car_id || null;

      const orderSql = `
        INSERT INTO Orders (
          buyer_id,
          car_id,
          total_amount,
          deposit_amount,
          remaining_amount,
          full_name,
          phone_number,
          address,
          paymentMethod,
          paymentType,
          paymentStatus,
          order_status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'unpaid', ?)
      `;

      const [orderResult] = await connection.query(orderSql, [
        buyer_id,
        firstCarId,
        total_amount,
        deposit_amount,
        remaining_amount,
        full_name,
        phone_number,
        address,
        paymentMethod,
        paymentType || 'deposit_fixed_50m_per_order',
        order_status || 'pending_payment',
      ]);

      const orderId = orderResult.insertId;

      const itemSql = `
        INSERT INTO order_items (order_id, car_id, price)
        VALUES (?, ?, ?)
      `;

      for (const item of items) {
        await connection.query(itemSql, [
          orderId,
          item.car_id,
          item.price,
        ]);
      }

      await connection.commit();
      return orderId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  // ================= PAYMENT =================
  updatePaymentStatus: async (orderId, transactionId, status) => {
    const sql = `
      UPDATE Orders
      SET
        transactionId = ?,
        paymentStatus = ?,
        paymentDate = NOW(),
        order_status = CASE
          WHEN ? = 'paid' THEN 'paid_waiting_seller_confirm'
          WHEN ? = 'failed' THEN 'pending_payment'
          ELSE order_status
        END
      WHERE id = ?
    `;

    return db.query(sql, [transactionId, status, status, status, orderId]);
  },

  // ================= APPROVE / UPDATE STATUS =================
  updateStatus: async (orderId, status) => {
    const sql = `
      UPDATE Orders
      SET order_status = ?
      WHERE id = ?
    `;
    const [result] = await db.query(sql, [status, orderId]);
    return result;
  },

  // ================= GET ONE ORDER =================
  getById: async (orderId) => {
    const [orderRows] = await db.query(
      `SELECT * FROM Orders WHERE id = ? LIMIT 1`,
      [orderId]
    );

    if (!orderRows.length) return null;

    const [items] = await db.query(
      `
      SELECT oi.*, c.brand, c.model_name, c.images
      FROM order_items oi
      JOIN Cars c ON oi.car_id = c.id
      WHERE oi.order_id = ?
      ORDER BY oi.id DESC
      `,
      [orderId]
    );

    return {
      ...orderRows[0],
      items,
    };
  },

  // ================= BUYER ORDERS =================
  getByBuyerId: async (buyerId) => {
    const [orders] = await db.query(
      `
      SELECT *
      FROM Orders
      WHERE buyer_id = ?
      ORDER BY created_at DESC
      `,
      [buyerId]
    );

    const results = [];

    for (const order of orders) {
      const [items] = await db.query(
        `
        SELECT oi.*, c.brand, c.model_name, c.images
        FROM order_items oi
        JOIN Cars c ON oi.car_id = c.id
        WHERE oi.order_id = ?
        ORDER BY oi.id DESC
        `,
        [order.id]
      );

      results.push({
        ...order,
        items,
      });
    }

    return results;
  },

  // ================= SELLER ORDERS =================
  getBySellerId: async (sellerId) => {
    const [orders] = await db.query(
      `
      SELECT DISTINCT 
        o.*,
        u.name AS buyer_name,
        u.email AS buyer_email,
        u.phone AS buyer_phone
      FROM Orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN Cars c ON oi.car_id = c.id
      JOIN Users u ON o.buyer_id = u.id
      WHERE c.seller_id = ?
      ORDER BY o.created_at DESC
      `,
      [sellerId]
    );

    const results = [];

    for (const order of orders) {
      const [items] = await db.query(
        `
        SELECT 
          oi.*,
          c.brand,
          c.model_name,
          c.images,
          c.price,
          c.seller_id
        FROM order_items oi
        JOIN Cars c ON oi.car_id = c.id
        WHERE oi.order_id = ?
        ORDER BY oi.id DESC
        `,
        [order.id]
      );

      const sellerItems = items.filter(
        (item) => Number(item.seller_id) === Number(sellerId)
      );

      if (sellerItems.length > 0) {
        results.push({
          ...order,
          items: sellerItems,
        });
      }
    }

    return results;
  },

  // ================= ADMIN - GET ALL ORDERS =================
  getAll: async () => {
    const [rows] = await db.query(`
      SELECT
        o.id,
        o.total_amount,
        o.deposit_amount,
        o.remaining_amount,
        o.paymentStatus,
        o.paymentMethod,
        o.paymentType,
        o.order_status,
        o.created_at,
        o.full_name,
        o.phone_number,
        o.address,

        buyer.name AS buyerName,
        buyer.email AS buyerEmail,
        buyer.phone AS buyerPhone,

        seller.name AS sellerName,
        seller.email AS sellerEmail,

        c.id AS car_id,
        c.brand,
        c.model_name,
        CONCAT(c.brand, ' ', c.model_name) AS carTitle
      FROM Orders o
      LEFT JOIN Users buyer ON o.buyer_id = buyer.id
      LEFT JOIN Cars c ON o.car_id = c.id
      LEFT JOIN Users seller ON c.seller_id = seller.id
      ORDER BY o.created_at DESC
    `);

    return rows;
  },

  // ================= STATS =================
  getRevenueStats: async () => {
    const [rows] = await db.query(`
      SELECT 
        COUNT(id) AS totalOrders,
        COALESCE(SUM(total_amount), 0) AS totalRevenue
      FROM Orders
      WHERE paymentStatus = 'paid'
    `);

    return rows[0];
  },

  getSellerStats: async (sellerId) => {
    const [rows] = await db.query(
      `
      SELECT
        COUNT(
          DISTINCT CASE
            WHEN o.paymentStatus = 'paid'
             AND o.order_status = 'paid_waiting_seller_confirm'
            THEN o.id
            ELSE NULL
          END
        ) AS newOrders,
        COALESCE(SUM(
          CASE
            WHEN o.paymentStatus = 'paid' THEN o.total_amount
            ELSE 0
          END
        ), 0) AS totalRevenue
      FROM Orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN Cars c ON oi.car_id = c.id
      WHERE c.seller_id = ?
      `,
      [sellerId]
    );

    return rows[0];
  },
};

module.exports = Order;