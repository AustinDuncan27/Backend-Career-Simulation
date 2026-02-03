import db from '../client.js';

export const createOrder = async ({ date, note, userId }) => {
  const sql = `
    INSERT INTO orders (date, note, user_id)
    VALUES ($1, $2, $3)
    RETURNING *
  `;

  const { rows: [order] } = await db.query(sql, [date, note, userId]);
  console.log("ORDER: ", order);
  return order;
}