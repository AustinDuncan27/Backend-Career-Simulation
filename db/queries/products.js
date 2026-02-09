import db from "../client.js";

export async function getAllProducts() {
  const { rows } = await db.query(`SELECT * FROM products ORDER BY id;`);
  return rows;
}

export async function getProductById(id) {
  const {
    rows: [product],
  } = await db.query(`SELECT * FROM products WHERE id = $1;`, [id]);
  return product;
}