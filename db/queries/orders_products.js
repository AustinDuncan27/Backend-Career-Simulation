import db from "../client.js";
export async function getUserOrdersByProduct({ userId, productId }) {
  const { rows } = await db.query(
    `
    SELECT DISTINCT o.*
    FROM orders o
    JOIN orders_products op ON op.order_id = o.id
    WHERE o.user_id = $1 AND op.product_id = $2
    ORDER BY o.id;
    `,
    [userId, productId]
  );
  return rows;
}

export async function addProductToOrder({ orderId, productId, quantity }) {
  const {
    rows: [row],
  } = await db.query(
    `
    INSERT INTO orders_products (order_id, product_id, quantity)
    VALUES ($1, $2, $3)
    RETURNING *;
    `,
    [orderId, productId, quantity]
  );
  return row;
}

export async function getProductsByOrderId(orderId) {
  const { rows } = await db.query(
    `
    SELECT p.*, op.quantity
    FROM orders_products op
    JOIN products p ON p.id = op.product_id
    WHERE op.order_id = $1
    ORDER BY p.id;
    `,
    [orderId]
  );
  return rows;
}