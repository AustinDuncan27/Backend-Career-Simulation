import db from '../client.js';

export const createProductInOrder = async ({orderId, productId, quantity}) => {
  const sql = `
    INSERT INTO orders_products (order_id, product_id, quantity)
    VALUES ($1, $2, $3)
    RETURNING *
  `;

  const { rows: [productInOrder] } = await db.query(sql, [orderId, productId, quantity]);
  console.log("ORDER PRODUCT: ", productInOrder);
  return productInOrder;
}