import db from '../client.js';

export const createProduct = async ({ title, description, price }) => {
  const sql = `
    INSERT INTO products (title, description, price)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
}